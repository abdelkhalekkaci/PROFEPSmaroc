import { convertArabic } from 'arabic-reshaper';
import bidiFactory from 'bidi-js';

const bidi = bidiFactory();

export interface RtlFontRun {
  text: string;
  font: string;
  width: number;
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
  const cacheKey = cp;
  if (cache.has(cacheKey)) return true;
  if (cache.has(-cacheKey - 1)) return false;

  doc.font(fontName);
  const fkFont = (doc as unknown as { _font?: { font?: { hasGlyphForCodePoint?: (c: number) => boolean } } })._font?.font;
  const supported = fkFont?.hasGlyphForCodePoint ? fkFont.hasGlyphForCodePoint(cp) : true;
  cache.add(supported ? cacheKey : -cacheKey - 1);
  return supported;
}

function isArabicPresentationOrLetter(cp: number): boolean {
  return (
    (cp >= 0x0600 && cp <= 0x06ff) ||
    (cp >= 0x0750 && cp <= 0x077f) ||
    (cp >= 0x08a0 && cp <= 0x08ff) ||
    (cp >= 0xfb50 && cp <= 0xfdff) ||
    (cp >= 0xfe70 && cp <= 0xfeff)
  );
}

/**
 * Shapes logical Arabic UTF-8 text into Presentation Forms and converts a single
 * visual line from logical order into left-to-right canvas drawing order (UAX #9).
 */
export function shapeAndBidiLine(logicalLine: string): string {
  if (!logicalLine) return '';
  // Isolate compound LTR tokens with quotes/slashes/hyphens (e.g. 20"/10", 30"-30", S01 / S02, HB-01, 20 × 20)
  const isolated = logicalLine.replace(
    /(\d+["']\s*[\/\-]\s*\d+["']|\d+\s*[\/×]\s*\d+|[A-Za-z]{1,4}\d{0,2}\s*[-–\/]\s*[A-Za-z0-9]{1,4})/g,
    '\u2066$1\u2069'
  );
  const shaped = convertArabic(isolated);
  const levels = bidi.getEmbeddingLevels(shaped, 'rtl');
  return bidi.getReorderedString(shaped, levels).replace(/[\u2066-\u2069\u200E\u200F]/g, '');
}

/**
 * Splits a visually-ordered line into contiguous font runs (NotoSansArabic for Arabic/digits/shared punctuation,
 * DejaVuSans fallback for Latin acronyms like HB-01, math symbols × ° ± ≤ ≥, parentheses, %, /).
 */
export function buildVisualLineRuns(
  doc: PDFKit.PDFDocument,
  logicalLine: string,
  arFont: string,
  fallbackFont: string,
  fontSize: number
): RtlVisualLine {
  const visual = shapeAndBidiLine(logicalLine);
  if (!visual) {
    return { runs: [], totalWidth: 0 };
  }

  const rawRuns: Array<{ font: string; text: string }> = [];
  for (const ch of visual) {
    const cp = ch.codePointAt(0) ?? 0x20;
    let targetFont = arFont;
    if (ch === ' ') {
      // Keep spaces with the active run font to avoid jarring spacing jumps
      targetFont = rawRuns.length > 0 ? rawRuns[rawRuns.length - 1].font : arFont;
    } else if (!isArabicPresentationOrLetter(cp) && !fontSupportsCodePoint(doc, arFont, cp)) {
      targetFont = fallbackFont;
    } else if (!fontSupportsCodePoint(doc, arFont, cp)) {
      targetFont = fallbackFont;
    }

    const last = rawRuns[rawRuns.length - 1];
    if (last && last.font === targetFont) {
      last.text += ch;
    } else {
      rawRuns.push({ font: targetFont, text: ch });
    }
  }

  let totalWidth = 0;
  const runs: RtlFontRun[] = rawRuns.map((r) => {
    const w = doc.font(r.font).fontSize(fontSize).widthOfString(r.text);
    totalWidth += w;
    return { text: r.text, font: r.font, width: w };
  });

  return { runs, totalWidth };
}

/**
 * Word-wraps a logical Arabic paragraph cleanly by measuring actual reshaped glyph widths.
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

    const words = trimmed.split(/\s+/);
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
  const lines = wrapRtlLines(doc, text, opts.width, opts.arFont, opts.fallbackFont, opts.fontSize);
  const lineHeight = getRtlLineHeight(doc, opts.arFont, opts.fontSize, opts.lineGap ?? 1.6);
  const height = lines.length === 0 ? 0 : lines.length * lineHeight - (opts.lineGap ?? 1.6);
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
  const { lines, lineHeight } = measureRtlTextHeight(doc, text, opts);
  const align = opts.align ?? 'right';
  const color = opts.color ?? '#0E1633';

  // Exact ascender delta between NotoNaskhArabic (1069) and DejaVuSans (928)
  const fallbackYOffset = opts.fontSize * 0.12;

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
      doc
        .font(run.font)
        .fontSize(opts.fontSize)
        .fillColor(color)
        .text(run.text, curX, drawY, { lineBreak: false });
      curX += run.width;
    }
  });

  return y + (lines.length === 0 ? 0 : lines.length * lineHeight - (opts.lineGap ?? 1.8));
}
