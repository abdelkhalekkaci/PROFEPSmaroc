import bidiFactory from 'bidi-js';

const bidi = bidiFactory();

const AR_OPENTYPE_FEATURES = ['rtla', 'liga', 'rlig', 'ccmp', 'calt', 'kern', 'mark', 'mkmk'];
const PAIRED_MIRROR_CHARS = new Set(['(', ')', '[', ']', '{', '}', '«', '»', '<', '>']);
const ATOMIC_SPACE_SENTINEL = '\u001F';

export interface RtlFontRun {
  text: string;
  font: string;
  width: number;
  isArabicRun: boolean;
}

export interface RtlVisualLine {
  runs: RtlFontRun[];
  totalWidth: number;
}

export interface RtlTextOptions {
  arFont: string;
  fallbackFont: string;
  fontSize: number;
  width: number;
  align?: 'right' | 'center' | 'left';
  color?: string;
  lineGap?: number;
}

const glyphSupportCache = new Map<string, Set<number>>();

function fontSupportsCodePoint(doc: PDFKit.PDFDocument, fontName: string, cp: number): boolean {
  let cache = glyphSupportCache.get(fontName);
  if (!cache) {
    cache = new Set<number>();
    glyphSupportCache.set(fontName, cache);
  }
  if (cache.has(cp)) return true;
  if (cache.has(-cp - 1)) return false;

  doc.font(fontName);
  const fkFont = (doc as unknown as { _font?: { font?: { hasGlyphForCodePoint?: (c: number) => boolean } } })._font?.font;
  const supported = fkFont?.hasGlyphForCodePoint ? fkFont.hasGlyphForCodePoint(cp) : true;
  cache.add(supported ? cp : -cp - 1);
  return supported;
}

function isArabicLetterOrMark(cp: number): boolean {
  return (
    (cp >= 0x0600 && cp <= 0x06ff) ||
    (cp >= 0x0750 && cp <= 0x077f) ||
    (cp >= 0x08a0 && cp <= 0x08ff)
  );
}

function isBidiControlChar(cp: number): boolean {
  return (cp >= 0x2066 && cp <= 0x2069) || cp === 0x200e || cp === 0x200f;
}

function isolateCompoundLtrTokens(text: string): string {
  return text.replace(
    /(\d+["']\s*[\/\-]\s*\d+["']|\d+\s*[\/×]\s*\d+|\d+(?:[.,]\d+)?\s*[°%]|[A-Za-z]{1,4}\d{0,2}\s*[-–\/]\s*[A-Za-z0-9]{1,4})/g,
    '\u2066$1\u2069'
  );
}

/**
 * Normalizes/reorders a single logical RTL line into visual left-to-right runs without
 * pre-reversing Arabic runs: PDFKit/fontkit handles OpenType Arabic shaping (GSUB/GPOS)
 * and RTL glyph ordering natively when passed logical UTF-8 Arabic segments with OpenType features.
 */
export function shapeAndBidiLine(logicalLine: string): string {
  if (!logicalLine) return '';
  const isolated = isolateCompoundLtrTokens(logicalLine);
  const embedRes = bidi.getEmbeddingLevels(isolated, 'rtl');
  return bidi.getReorderedString(isolated, embedRes).replace(/[\u2066-\u2069\u200E\u200F]/g, '');
}

/**
 * Splits a logical line into visual left-to-right font runs (NotoNaskhArabic for Arabic & digits,
 * DejaVu fallback for Latin acronyms like HB-01, math symbols × ° ± ≤ ≥, paired brackets, %, /).
 */
export function buildVisualLineRuns(
  doc: PDFKit.PDFDocument,
  logicalLine: string,
  arFont: string,
  fallbackFont: string,
  fontSize: number
): RtlVisualLine {
  if (!logicalLine) {
    return { runs: [], totalWidth: 0 };
  }

  const isolated = isolateCompoundLtrTokens(logicalLine);
  const embedRes = bidi.getEmbeddingLevels(isolated, 'rtl');
  const mirroredMap = bidi.getMirroredCharactersMap(isolated, embedRes.levels);
  const visualOrder = bidi.getReorderedIndices(isolated, embedRes);

  interface VisualCharItem {
    ch: string;
    font: string;
    isRtl: boolean;
  }

  const items: VisualCharItem[] = [];
  for (const idx of visualOrder) {
    const rawCh = isolated[idx];
    const cp = rawCh.codePointAt(0) ?? 0x20;
    if (isBidiControlChar(cp)) continue;

    const mirroredCh = mirroredMap.get(idx) ?? rawCh;
    const isRtl = (embedRes.levels[idx] & 1) === 1;

    let targetFont = arFont;
    if (rawCh === ' ') {
      targetFont = items.length > 0 ? items[items.length - 1].font : arFont;
    } else if (PAIRED_MIRROR_CHARS.has(rawCh)) {
      // Paired brackets always go to fallbackFont with UAX #9 mirrored glyph to avoid double-mirroring
      targetFont = fallbackFont;
    } else if (!isArabicLetterOrMark(cp) && !fontSupportsCodePoint(doc, arFont, cp)) {
      targetFont = fallbackFont;
    } else if (!fontSupportsCodePoint(doc, arFont, cp)) {
      targetFont = fallbackFont;
    }

    items.push({
      ch: targetFont === fallbackFont ? mirroredCh : rawCh,
      font: targetFont,
      isRtl,
    });
  }

  if (items.length === 0) {
    return { runs: [], totalWidth: 0 };
  }

  const runs: RtlFontRun[] = [];
  let totalWidth = 0;
  let i = 0;

  while (i < items.length) {
    const startFont = items[i].font;
    const startRtl = items[i].isRtl;
    let j = i + 1;
    while (j < items.length && items[j].font === startFont && items[j].isRtl === startRtl) {
      j++;
    }

    const slice = items.slice(i, j);
    const isArabicRun = startFont === arFont && startRtl;
    // Restore logical UTF-8 order for RTL Arabic runs so fontkit shapes & reorders each run exactly once
    const text = isArabicRun
      ? slice
          .reverse()
          .map((item) => item.ch)
          .join('')
      : slice.map((item) => item.ch).join('');

    const widthOpts =
      startFont === arFont
        ? ({ features: AR_OPENTYPE_FEATURES } as unknown as PDFKit.Mixins.TextOptions)
        : undefined;
    const w = doc.font(startFont).fontSize(fontSize).widthOfString(text, widthOpts);
    totalWidth += w;
    runs.push({ text, font: startFont, width: w, isArabicRun: startFont === arFont });

    i = j;
  }

  return { runs, totalWidth };
}

function splitPreservingAtomicTokens(paragraph: string): string[] {
  const protectedText = paragraph.replace(
    /(\d+["']\s*[\/\-]\s*\d+["']|\d+\s*[\/×]\s*\d+|\d+(?:[.,]\d+)?\s*[°%]|[A-Za-z]{1,4}\d{0,2}\s*[-–\/]\s*[A-Za-z0-9]{1,4})/g,
    (m) => m.replace(/\s+/g, ATOMIC_SPACE_SENTINEL)
  );
  return protectedText.split(/\s+/).map((tok) => tok.split(ATOMIC_SPACE_SENTINEL).join(' '));
}

/**
 * Word-wraps a logical Arabic paragraph cleanly by measuring actual OpenType-shaped run widths.
 */
export function wrapRtlLines(
  doc: PDFKit.PDFDocument,
  text: string,
  maxWidth: number,
  arFont: string,
  fallbackFont: string,
  fontSize: number
): RtlVisualLine[] {
  const paragraphs = text.split(/\r?\n/);
  const result: RtlVisualLine[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      result.push({ runs: [], totalWidth: 0 });
      continue;
    }

    const words = splitPreservingAtomicTokens(trimmed);
    let currentLine = '';

    for (const word of words) {
      const candidate = currentLine ? `${currentLine} ${word}` : word;
      const candVisual = buildVisualLineRuns(doc, candidate, arFont, fallbackFont, fontSize);
      if (candVisual.totalWidth <= maxWidth || !currentLine) {
        currentLine = candidate;
      } else {
        result.push(buildVisualLineRuns(doc, currentLine, arFont, fallbackFont, fontSize));
        currentLine = word;
      }
    }

    if (currentLine) {
      result.push(buildVisualLineRuns(doc, currentLine, arFont, fallbackFont, fontSize));
    }
  }

  return result;
}

export function getRtlLineHeight(doc: PDFKit.PDFDocument, arFont: string, fontSize: number, lineGap = 1.6): number {
  doc.font(arFont).fontSize(fontSize);
  const natural = doc.currentLineHeight(true);
  // NotoNaskhArabic has tall vertical metrics (1069 / -634); clamp for crisp editorial spacing
  return Math.max(fontSize * 1.48, Math.min(natural, fontSize * 1.64)) + lineGap;
}

export function measureRtlTextHeight(
  doc: PDFKit.PDFDocument,
  text: string,
  opts: RtlTextOptions
): { height: number; lines: RtlVisualLine[]; lineHeight: number } {
  const lineGap = opts.lineGap ?? 1.6;
  const lines = wrapRtlLines(doc, text, opts.width, opts.arFont, opts.fallbackFont, opts.fontSize);
  const lineHeight = getRtlLineHeight(doc, opts.arFont, opts.fontSize, lineGap);
  const height = lines.length === 0 ? 0 : lines.length * lineHeight - lineGap;
  return { height, lines, lineHeight };
}

/**
 * Draws an RTL Arabic text block word-wrapped cleanly inside [x, y, width] with mixed-script fallback.
 * Returns the bottom Y coordinate after the block.
 */
export function drawRtlTextBlock(
  doc: PDFKit.PDFDocument,
  text: string,
  x: number,
  y: number,
  opts: RtlTextOptions
): number {
  const lineGap = opts.lineGap ?? 1.6;
  const { lines, lineHeight } = measureRtlTextHeight(doc, text, { ...opts, lineGap });
  const align = opts.align ?? 'right';
  const color = opts.color ?? '#0E1633';

  // Exact ascender delta between NotoNaskhArabic (1069) and DejaVuSans (928)
  const fallbackYOffset = opts.fontSize * 0.11;

  lines.forEach((line, idx) => {
    if (line.runs.length === 0) return;
    const ly = y + idx * lineHeight;
    let curX = x;
    if (align === 'right') {
      curX = x + opts.width - line.totalWidth;
    } else if (align === 'center') {
      curX = x + (opts.width - line.totalWidth) / 2;
    }

    for (const run of line.runs) {
      const drawY = run.font === opts.fallbackFont ? ly + fallbackYOffset : ly;
      const textOpts: PDFKit.Mixins.TextOptions = { lineBreak: false };
      if (run.isArabicRun) {
        (textOpts as Record<string, unknown>).features = AR_OPENTYPE_FEATURES;
      }
      doc
        .font(run.font)
        .fontSize(opts.fontSize)
        .fillColor(color)
        .text(run.text, curX, drawY, textOpts);
      curX += run.width;
    }
  });

  return y + (lines.length === 0 ? 0 : lines.length * lineHeight - lineGap);
}
