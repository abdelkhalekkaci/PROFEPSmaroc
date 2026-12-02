import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../data/ebook';
import {
  CourtType,
  DiagramActor,
  DiagramArrow,
  DiagramSpec,
  EbookChapter,
  SituationSheet,
} from '../data/ebook/types';

export type PdfScope = 'sample' | 'sheet' | 'chapter' | 'book';

export interface PdfExportOptions {
  scope: PdfScope;
  chapterId?: CourtType;
  sheetNum?: number;
  frontPage?: 'cover' | 'method' | 'toc';
  chapterPage?: 'overview' | 'grid';
}

const A4_W = 595.28;
const A4_H = 841.89;
const MARGIN_X = 28;
const MARGIN_TOP = 26;
const CONTENT_W = A4_W - MARGIN_X * 2; // 539.28 pt
const FOOTER_Y = A4_H - 28; // 813.89 pt

const CALCULATOR_URL = 'https://profeps.ma/calculateur-note-eps-maroc.html';

const PROFEPS_TOOLS_QR = [
  {
    title: 'Calculateur de Note & Grilles Complètes',
    desc: 'Générez et imprimez les grilles d’observation complètes pour toute la classe selon votre niveau scolaire.',
    url: 'https://profeps.ma/calculateur-note-eps-maroc.html',
  },
  {
    title: 'Calculateur VMA & Allures',
    desc: 'Calculez instantanément les temps de passage aux 100 m / 200 m et les groupes d’allure par % VMA.',
    url: 'https://profeps.ma/calculateur-vma.html',
  },
  {
    title: 'Générateur Intermittent HIIT & COD',
    desc: 'Planifiez vos séances 30"-30", 15"-15", Tabata et circuits PPG prêts pour le plateau sportif.',
    url: 'https://profeps.ma/generateur-intermittent-hiit-cod.html',
  },
  {
    title: 'Portail des APS & Cycles EPS',
    desc: 'Retrouvez les fiches ressources, vidéos et synthèses réglementaires des 15 disciplines.',
    url: 'https://profeps.ma/hub-aps-sports-eps-maroc.html',
  },
];

const COLORS = {
  ink: '#0E1633',
  muted: '#475569',
  subtle: '#64748B',
  cobalt: '#3347D6',
  amber: '#B45309',
  gold: '#FFB300',
  emerald: '#047857',
  emeraldBright: '#059669',
  red: '#B91C1C',
  redBright: '#DC2626',
  border: '#CBD5E1',
  borderLight: '#E4E2DA',
  bgCream: '#FBFAF7',
  bgBlueSoft: '#F8FAFF',
  bgAmberSoft: '#FFFDF5',
  bgAmberTint: '#FFFBEB',
  bgGreenSoft: '#F0FDF4',
  bgRedSoft: '#FFF5F5',
  bgSlateSoft: '#F8FAFC',
  white: '#FFFFFF',
};

interface FontSet {
  regular: string;
  bold: string;
  mono: string;
  monoBold: string;
}

function resolveFonts(doc: PDFKit.PDFDocument): FontSet {
  const dejavuDir = '/usr/share/fonts/truetype/dejavu';
  const regularPath = path.join(dejavuDir, 'DejaVuSans.ttf');
  const boldPath = path.join(dejavuDir, 'DejaVuSans-Bold.ttf');
  const monoPath = path.join(dejavuDir, 'DejaVuSansMono.ttf');
  const monoBoldPath = path.join(dejavuDir, 'DejaVuSansMono-Bold.ttf');

  const fonts: FontSet = {
    regular: 'Helvetica',
    bold: 'Helvetica-Bold',
    mono: 'Courier',
    monoBold: 'Courier-Bold',
  };

  if (fs.existsSync(regularPath)) {
    doc.registerFont('DejaVu', regularPath);
    fonts.regular = 'DejaVu';
  }
  if (fs.existsSync(boldPath)) {
    doc.registerFont('DejaVu-Bold', boldPath);
    fonts.bold = 'DejaVu-Bold';
  }
  if (fs.existsSync(monoPath)) {
    doc.registerFont('DejaVuMono', monoPath);
    fonts.mono = 'DejaVuMono';
  }
  if (fs.existsSync(monoBoldPath)) {
    doc.registerFont('DejaVuMono-Bold', monoBoldPath);
    fonts.monoBold = 'DejaVuMono-Bold';
  }
  return fonts;
}

const qrCache = new Map<string, Buffer>();

async function getQrPngBuffer(url: string): Promise<Buffer> {
  const existing = qrCache.get(url);
  if (existing) return existing;
  const buf = await QRCode.toBuffer(url, {
    type: 'png',
    width: 140,
    margin: 1,
    color: { dark: '#0E1633', light: '#FFFFFF' },
  });
  qrCache.set(url, buf);
  return buf;
}

function drawFooter(doc: PDFKit.PDFDocument, fonts: FontSet, rightLabel: string) {
  doc
    .save()
    .moveTo(MARGIN_X, FOOTER_Y - 5)
    .lineTo(A4_W - MARGIN_X, FOOTER_Y - 5)
    .lineWidth(0.6)
    .strokeColor(COLORS.borderLight)
    .stroke();

  doc
    .font(fonts.bold)
    .fontSize(7.3)
    .fillColor(COLORS.ink)
    .text('Le Grand Guide EPS · Fondé sur les OP 2007/2009 · ProfEPS.ma', MARGIN_X, FOOTER_Y, {
      width: CONTENT_W * 0.56,
      lineBreak: false,
    });

  doc
    .font(fonts.mono)
    .fontSize(7.3)
    .fillColor(COLORS.muted)
    .text(rightLabel, MARGIN_X + CONTENT_W * 0.56, FOOTER_Y, {
      width: CONTENT_W * 0.44,
      align: 'right',
      lineBreak: false,
    });
  doc.restore();
}

function drawArrowhead(
  doc: PDFKit.PDFDocument,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  size = 5.5
) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const p1x = x2 - size * Math.cos(angle - Math.PI / 6);
  const p1y = y2 - size * Math.sin(angle - Math.PI / 6);
  const p2x = x2 - size * Math.cos(angle + Math.PI / 6);
  const p2y = y2 - size * Math.sin(angle + Math.PI / 6);
  doc
    .save()
    .moveTo(x2, y2)
    .lineTo(p1x, p1y)
    .lineTo(p2x, p2y)
    .closePath()
    .fillColor(color)
    .fill()
    .restore();
}

type PdfDocWithArc = PDFKit.PDFDocument & {
  arc(
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number,
    anticlockwise?: boolean
  ): PdfDocWithArc;
};

function drawCourtBackgroundPDF(
  rawDoc: PDFKit.PDFDocument,
  fonts: FontSet,
  court: CourtType,
  sx: (x: number) => number,
  sy: (y: number) => number,
  sw: (w: number) => number,
  sh: (h: number) => number
) {
  const doc = rawDoc as PdfDocWithArc;
  doc.save();
  switch (court) {
    case 'handball': {
      doc.roundedRect(sx(20), sy(14), sw(360), sh(172), 2).fillAndStroke('#F4F7FF', COLORS.cobalt);
      doc.lineWidth(1).strokeColor(COLORS.cobalt);
      doc.moveTo(sx(200), sy(14)).lineTo(sx(200), sy(186)).stroke();
      doc.save().dash(3, { space: 3 }).circle(sx(200), sy(100), sw(16)).stroke().restore();
      // Left 6m fill & arc
      doc.save().lineWidth(1).strokeColor(COLORS.cobalt);
      doc.moveTo(sx(20), sy(56)).arc(sx(20), sy(100), sw(44), -Math.PI / 2, Math.PI / 2, false).closePath().fillAndStroke('#EEF1FF', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor(COLORS.cobalt).moveTo(sx(20), sy(36)).arc(sx(20), sy(100), sw(64), -Math.PI / 2, Math.PI / 2, false).stroke().restore();
      doc.rect(sx(12), sy(84), sw(8), sh(32)).fillAndStroke(COLORS.ink, COLORS.ink);
      // Right 6m fill & arc
      doc.moveTo(sx(380), sy(144)).arc(sx(380), sy(100), sw(44), Math.PI / 2, -Math.PI / 2, false).closePath().fillAndStroke('#EEF1FF', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor(COLORS.cobalt).moveTo(sx(380), sy(164)).arc(sx(380), sy(100), sw(64), Math.PI / 2, -Math.PI / 2, false).stroke().restore();
      doc.rect(sx(380), sy(84), sw(8), sh(32)).fillAndStroke(COLORS.ink, COLORS.ink);
      doc.restore();
      break;
    }
    case 'basketball': {
      doc.lineWidth(1).roundedRect(sx(20), sy(14), sw(360), sh(172), 2).fillAndStroke('#FFFBF2', COLORS.cobalt);
      doc.moveTo(sx(200), sy(14)).lineTo(sx(200), sy(186)).stroke();
      doc.circle(sx(200), sy(100), sw(22)).stroke();
      doc.rect(sx(20), sy(72), sw(56), sh(56)).fillAndStroke('#FFF3D6', COLORS.cobalt);
      doc.save().dash(3, { space: 3 }).circle(sx(76), sy(100), sw(20)).stroke().restore();
      doc.moveTo(sx(20), sy(32)).lineTo(sx(54), sy(32)).arc(sx(54), sy(100), sw(68), -Math.PI / 2, Math.PI / 2, false).lineTo(sx(20), sy(168)).stroke();
      doc.lineWidth(1.6).circle(sx(30), sy(100), sw(5)).stroke('#D97706');
      doc.lineWidth(1).strokeColor(COLORS.cobalt);
      doc.rect(sx(324), sy(72), sw(56), sh(56)).fillAndStroke('#FFF3D6', COLORS.cobalt);
      doc.save().dash(3, { space: 3 }).circle(sx(324), sy(100), sw(20)).stroke().restore();
      doc.moveTo(sx(380), sy(32)).lineTo(sx(346), sy(32)).arc(sx(346), sy(100), sw(68), -Math.PI / 2, Math.PI / 2, true).lineTo(sx(380), sy(168)).stroke();
      doc.lineWidth(1.6).circle(sx(370), sy(100), sw(5)).stroke('#D97706');
      break;
    }
    case 'volleyball': {
      doc.lineWidth(1).rect(sx(30), sy(18), sw(340), sh(164)).fillAndStroke('#F4F8FF', COLORS.cobalt);
      doc.save().fillOpacity(0.6).rect(sx(145), sy(18), sw(110), sh(164)).fill('#FFF8E1').restore();
      doc.save().dash(3, { space: 2.5 }).strokeColor(COLORS.cobalt);
      doc.moveTo(sx(145), sy(18)).lineTo(sx(145), sy(182)).stroke();
      doc.moveTo(sx(255), sy(18)).lineTo(sx(255), sy(182)).stroke();
      doc.restore();
      doc.lineWidth(2.6).strokeColor(COLORS.ink).moveTo(sx(200), sy(10)).lineTo(sx(200), sy(190)).stroke();
      doc.save().lineWidth(1.2).dash(3, { space: 3 }).strokeColor(COLORS.gold).moveTo(sx(200), sy(10)).lineTo(sx(200), sy(190)).stroke().restore();
      break;
    }
    case 'football': {
      doc.lineWidth(1).roundedRect(sx(20), sy(14), sw(360), sh(172), 2).fillAndStroke('#F0FDF4', COLORS.emerald);
      doc.moveTo(sx(200), sy(14)).lineTo(sx(200), sy(186)).stroke();
      doc.circle(sx(200), sy(100), sw(26)).stroke();
      doc.circle(sx(200), sy(100), sw(2)).fill(COLORS.emerald);
      doc.rect(sx(20), sy(48), sw(54), sh(104)).stroke();
      doc.rect(sx(20), sy(74), sw(20), sh(52)).stroke();
      doc.rect(sx(326), sy(48), sw(54), sh(104)).stroke();
      doc.rect(sx(360), sy(74), sw(20), sh(52)).stroke();
      doc.rect(sx(12), sy(84), sw(8), sh(32)).fillAndStroke(COLORS.ink, COLORS.ink);
      doc.rect(sx(380), sy(84), sw(8), sh(32)).fillAndStroke(COLORS.ink, COLORS.ink);
      break;
    }
    case 'rugby': {
      doc.lineWidth(1).rect(sx(20), sy(16), sw(360), sh(168)).fillAndStroke('#ECFDF5', '#065F46');
      doc.rect(sx(20), sy(16), sw(36), sh(168)).fillAndStroke('#D1FAE5', '#065F46');
      doc.rect(sx(344), sy(16), sw(36), sh(168)).fillAndStroke('#D1FAE5', '#065F46');
      doc.lineWidth(1.5).moveTo(sx(56), sy(16)).lineTo(sx(56), sy(184)).stroke();
      doc.moveTo(sx(344), sy(16)).lineTo(sx(344), sy(184)).stroke();
      doc.lineWidth(1).moveTo(sx(200), sy(16)).lineTo(sx(200), sy(184)).stroke();
      doc.save().dash(3, { space: 3 });
      doc.moveTo(sx(120), sy(16)).lineTo(sx(120), sy(184)).stroke();
      doc.moveTo(sx(280), sy(16)).lineTo(sx(280), sy(184)).stroke();
      doc.restore();
      break;
    }
    case 'badminton': {
      doc.lineWidth(1).rect(sx(32), sy(18), sw(336), sh(164)).fillAndStroke('#ECFEFF', '#0E7490');
      doc.moveTo(sx(32), sy(34)).lineTo(sx(368), sy(34)).stroke();
      doc.moveTo(sx(32), sy(166)).lineTo(sx(368), sy(166)).stroke();
      doc.moveTo(sx(56), sy(18)).lineTo(sx(56), sy(182)).stroke();
      doc.moveTo(sx(344), sy(18)).lineTo(sx(344), sy(182)).stroke();
      doc.moveTo(sx(148), sy(18)).lineTo(sx(148), sy(182)).stroke();
      doc.moveTo(sx(252), sy(18)).lineTo(sx(252), sy(182)).stroke();
      doc.moveTo(sx(32), sy(100)).lineTo(sx(148), sy(100)).stroke();
      doc.moveTo(sx(252), sy(100)).lineTo(sx(368), sy(100)).stroke();
      doc.save().lineWidth(2.2).dash(3, { space: 2.5 }).strokeColor(COLORS.ink).moveTo(sx(200), sy(12)).lineTo(sx(200), sy(188)).stroke().restore();
      break;
    }
    case 'gymnastique': {
      doc.lineWidth(1).roundedRect(sx(95), sy(14), sw(210), sh(172), 3).fillAndStroke('#F8FAFC', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor('#94A3B8').rect(sx(108), sy(24), sw(184), sh(152)).stroke().restore();
      doc.save().dash(3, { space: 3 }).strokeColor('#CBD5E1').moveTo(sx(108), sy(176)).lineTo(sx(292), sy(24)).stroke().restore();
      doc.strokeColor('#E2E8F0').moveTo(sx(108), sy(100)).lineTo(sx(292), sy(100)).stroke();
      doc.save().dash(2.5, { space: 2.5 }).strokeColor('#CBD5E1').roundedRect(sx(87), sy(6), sw(226), sh(188), 4).stroke().restore();
      break;
    }
    case 'vitesse':
    case 'relais': {
      doc.lineWidth(1).roundedRect(sx(20), sy(22), sw(360), sh(156), 3).fillAndStroke('#FFF7ED', COLORS.amber);
      for (const ly of [48, 74, 100, 126, 152]) {
        doc.moveTo(sx(20), sy(ly)).lineTo(sx(380), sy(ly)).stroke();
      }
      doc.lineWidth(1.8).strokeColor(COLORS.ink).moveTo(sx(48), sy(22)).lineTo(sx(48), sy(178)).stroke();
      doc.save().lineWidth(1.8).dash(3, { space: 2.5 }).strokeColor(COLORS.redBright).moveTo(sx(354), sy(22)).lineTo(sx(354), sy(178)).stroke().restore();
      if (court === 'relais') {
        doc.save().fillOpacity(0.18).rect(sx(170), sy(22), sw(90), sh(156)).fill(COLORS.gold).restore();
        doc.save().dash(3, { space: 2.5 }).strokeColor('#D97706').rect(sx(170), sy(22), sw(90), sh(156)).stroke().restore();
        doc.font(fonts.bold).fontSize(6.5).fillColor('#92400E').text('ZONE TRANSMISSION 20m', sx(170), sy(10), {
          width: sw(90),
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'duree': {
      doc.lineWidth(1).roundedRect(sx(24), sy(16), sw(352), sh(168), sw(70)).fillAndStroke('#FFF7ED', COLORS.amber);
      doc.roundedRect(sx(44), sy(36), sw(312), sh(128), sw(52)).fillAndStroke('#ECFDF5', COLORS.emeraldBright);
      doc.save().dash(4, { space: 3 }).strokeColor('#F59E0B').roundedRect(sx(34), sy(26), sw(332), sh(148), sw(61)).stroke().restore();
      doc.lineWidth(1.5).strokeColor(COLORS.ink).moveTo(sx(200), sy(16)).lineTo(sx(200), sy(36)).stroke();
      doc.moveTo(sx(200), sy(164)).lineTo(sx(200), sy(184)).stroke();
      break;
    }
    case 'longueur': {
      doc.lineWidth(1).rect(sx(18), sy(68), sw(214), sh(64)).fillAndStroke('#FFF7ED', COLORS.amber);
      doc.save().dash(3, { space: 3 }).strokeOpacity(0.6);
      doc.moveTo(sx(18), sy(84)).lineTo(sx(232), sy(84)).stroke();
      doc.moveTo(sx(18), sy(116)).lineTo(sx(232), sy(116)).stroke();
      doc.restore();
      doc.lineWidth(1.4).rect(sx(232), sy(68), sw(12), sh(64)).fillAndStroke(COLORS.white, COLORS.ink);
      doc.rect(sx(244), sy(68), sw(4), sh(64)).fill(COLORS.redBright);
      doc.lineWidth(1.3).roundedRect(sx(256), sy(42), sw(126), sh(116), 3).fillAndStroke('#FEF3C7', '#D97706');
      doc.font(fonts.bold).fontSize(6.5).fillColor('#92400E').text('FOSSE DE RÉCEPTION', sx(256), sy(30), {
        width: sw(126),
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'hauteur': {
      doc.lineWidth(1).roundedRect(sx(18), sy(14), sw(364), sh(172), 3).fillAndStroke('#F8FAFC', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor('#94A3B8').moveTo(sx(60), sy(170)).quadraticCurveTo(sx(190), sy(160), sx(226), sy(95)).stroke().restore();
      doc.lineWidth(2).strokeColor(COLORS.redBright).moveTo(sx(242), sy(48)).lineTo(sx(242), sy(152)).stroke();
      doc.circle(sx(242), sy(48), sw(3.5)).fill(COLORS.ink);
      doc.circle(sx(242), sy(152), sw(3.5)).fill(COLORS.ink);
      doc.lineWidth(1.4).roundedRect(sx(250), sy(34), sw(110), sh(132), 4).fillAndStroke('#DBEAFE', '#2563EB');
      doc.font(fonts.bold).fontSize(7).fillColor('#1E40AF').text('TAPIS SAUT', sx(250), sy(96), {
        width: sw(110),
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'poids': {
      doc.lineWidth(1).roundedRect(sx(18), sy(14), sw(364), sh(172), 3).fillAndStroke('#F8FAFC', COLORS.cobalt);
      doc.lineWidth(1.4).circle(sx(74), sy(100), sw(32)).fillAndStroke('#E2E8F0', COLORS.ink);
      doc.lineWidth(2.5).strokeColor(COLORS.redBright).moveTo(sx(102), sy(82)).arc(sx(74), sy(100), sw(32), -0.6, 0.6, false).stroke();
      doc.save().fillOpacity(0.55).polygon([sx(74), sy(100)], [sx(374), sy(20)], [sx(374), sy(180)]).fillAndStroke('#FEF3C7', '#D97706').restore();
      doc.save().lineWidth(1).dash(3, { space: 2.5 }).strokeColor('#D97706');
      doc.moveTo(sx(180), sy(68)).lineTo(sx(180), sy(132)).stroke();
      doc.moveTo(sx(260), sy(48)).lineTo(sx(260), sy(152)).stroke();
      doc.moveTo(sx(340), sy(28)).lineTo(sx(340), sy(172)).stroke();
      doc.restore();
      break;
    }
    case 'ppg':
    case 'jeux':
    default: {
      const bg = court === 'ppg' ? '#F5F7FF' : '#F0FDF4';
      doc.lineWidth(1).roundedRect(sx(20), sy(14), sw(360), sh(172), 4).fillAndStroke(bg, COLORS.cobalt);
      doc.save().strokeOpacity(0.55).dash(4, { space: 3 }).roundedRect(sx(34), sy(26), sw(332), sh(148), 3).stroke().restore();
      doc.save().strokeOpacity(0.4).dash(3, { space: 3 });
      doc.moveTo(sx(200), sy(14)).lineTo(sx(200), sy(186)).stroke();
      doc.moveTo(sx(20), sy(100)).lineTo(sx(380), sy(100)).stroke();
      doc.restore();
      break;
    }
  }
  doc.restore();
}

function drawArrowPDF(
  doc: PDFKit.PDFDocument,
  arrow: DiagramArrow,
  sx: (x: number) => number,
  sy: (y: number) => number
) {
  const x1 = sx(arrow.x1);
  const y1 = sy(arrow.y1);
  const x2 = sx(arrow.x2);
  const y2 = sy(arrow.y2);

  doc.save();
  if (arrow.type === 'dribble') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const steps = Math.max(4, Math.floor(len / 12));
    doc.lineWidth(1.5).strokeColor(COLORS.cobalt).moveTo(x1, y1);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const prevT = (i - 0.5) / steps;
      const amp = i % 2 === 0 ? 3.5 : -3.5;
      const cx = x1 + dx * prevT + nx * amp;
      const cy = y1 + dy * prevT + ny * amp;
      const px = x1 + dx * t;
      const py = y1 + dy * t;
      doc.quadraticCurveTo(cx, cy, px, py);
    }
    doc.stroke();
    drawArrowhead(doc, x1, y1, x2, y2, COLORS.cobalt, 5.5);
  } else if (arrow.type === 'pass') {
    doc.lineWidth(1.6).dash(4, { space: 2.5 }).strokeColor('#D97706').moveTo(x1, y1).lineTo(x2, y2).stroke();
    doc.undash();
    drawArrowhead(doc, x1, y1, x2, y2, '#D97706', 5.5);
  } else if (arrow.type === 'shot') {
    doc.lineWidth(1.8).dash(5, { space: 2 }).strokeColor(COLORS.redBright).moveTo(x1, y1).lineTo(x2, y2).stroke();
    doc.undash();
    drawArrowhead(doc, x1, y1, x2, y2, COLORS.redBright, 6);
  } else {
    doc.lineWidth(1.5).strokeColor(COLORS.ink).moveTo(x1, y1).lineTo(x2, y2).stroke();
    drawArrowhead(doc, x1, y1, x2, y2, COLORS.ink, 5.5);
  }
  doc.restore();
}

function drawActorPDF(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  actor: DiagramActor,
  sx: (x: number) => number,
  sy: (y: number) => number,
  scale: number
) {
  const cx = sx(actor.x);
  const cy = sy(actor.y);
  const r = 8.5 * scale;
  doc.save();
  switch (actor.role) {
    case 'attacker': {
      doc.lineWidth(1.1).circle(cx, cy, r).fillAndStroke(COLORS.cobalt, COLORS.white);
      doc.font(fonts.bold).fontSize(7.2 * scale).fillColor(COLORS.white).text(actor.label || 'A', cx - r, cy - 3.6 * scale, {
        width: r * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'defender': {
      doc.lineWidth(1.1).polygon([cx, cy - 9.5 * scale], [cx + 8.5 * scale, cy + 6.5 * scale], [cx - 8.5 * scale, cy + 6.5 * scale]).fillAndStroke(COLORS.redBright, COLORS.white);
      doc.font(fonts.bold).fontSize(6.5 * scale).fillColor(COLORS.white).text(actor.label || 'D', cx - r, cy - 1 * scale, {
        width: r * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'passer': {
      const s = 7.5 * scale;
      doc.lineWidth(1).roundedRect(cx - s, cy - s, s * 2, s * 2, 2).fillAndStroke(COLORS.gold, COLORS.ink);
      doc.font(fonts.bold).fontSize(6.8 * scale).fillColor(COLORS.ink).text(actor.label || 'P', cx - s, cy - 3.5 * scale, {
        width: s * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'gk': {
      doc.lineWidth(1.3).circle(cx, cy, r).fillAndStroke(COLORS.ink, COLORS.gold);
      doc.font(fonts.bold).fontSize(6.8 * scale).fillColor(COLORS.gold).text(actor.label || 'G', cx - r, cy - 3.4 * scale, {
        width: r * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'coach': {
      const d = 8.5 * scale;
      doc.lineWidth(1).polygon([cx, cy - d], [cx + d, cy], [cx, cy + d], [cx - d, cy]).fillAndStroke(COLORS.emeraldBright, COLORS.white);
      doc.font(fonts.bold).fontSize(6.5 * scale).fillColor(COLORS.white).text(actor.label || 'C', cx - d, cy - 3.2 * scale, {
        width: d * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'cone': {
      doc.lineWidth(0.8).polygon([cx, cy - 5.5 * scale], [cx + 5.5 * scale, cy + 4.5 * scale], [cx - 5.5 * scale, cy + 4.5 * scale]).fillAndStroke('#F59E0B', '#92400E');
      if (actor.label) {
        doc.font(fonts.bold).fontSize(6 * scale).fillColor('#78350F').text(actor.label, cx - 20, cy + 6 * scale, {
          width: 40,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'hurdle': {
      doc.lineWidth(0.7).rect(cx - 2 * scale, cy - 11 * scale, 4 * scale, 22 * scale).fillAndStroke(COLORS.redBright, '#7F1D1D');
      if (actor.label) {
        doc.font(fonts.bold).fontSize(6 * scale).fillColor('#7F1D1D').text(actor.label, cx - 22, cy + 12 * scale, {
          width: 44,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'target': {
      doc.lineWidth(1.4).circle(cx, cy, 7.5 * scale).stroke(COLORS.redBright);
      doc.circle(cx, cy, 3 * scale).fill(COLORS.redBright);
      if (actor.label) {
        doc.font(fonts.bold).fontSize(6 * scale).fillColor('#991B1B').text(actor.label, cx - 22, cy + 9 * scale, {
          width: 44,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'mat': {
      doc.lineWidth(1).roundedRect(cx - 14 * scale, cy - 8 * scale, 28 * scale, 16 * scale, 2).fillAndStroke('#C7D2FE', COLORS.cobalt);
      if (actor.label) {
        doc.font(fonts.bold).fontSize(5.3 * scale).fillColor('#1E3A8A').text(actor.label, cx - 14 * scale, cy - 2.8 * scale, {
          width: 28 * scale,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'ball': {
      doc.lineWidth(1).circle(cx, cy, 4.2 * scale).fillAndStroke(COLORS.gold, COLORS.ink);
      break;
    }
  }
  doc.restore();
}

function drawTacticalDiagramPDF(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  spec: DiagramSpec,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const captionStripH = 19;
  const pad = 6;
  doc.save().lineWidth(0.8).roundedRect(x, y, w, h, 4).fillAndStroke(COLORS.white, COLORS.borderLight).restore();

  const innerW = w - pad * 2;
  const innerH = Math.max(80, h - captionStripH - pad * 2);
  // Fit 2:1 aspect ratio cleanly inside innerW x innerH
  const courtW = Math.min(innerW, innerH * 2);
  const courtH = courtW / 2;
  const ox = x + (w - courtW) / 2;
  const oy = y + pad + (innerH - courtH) / 2;
  const sx = (vx: number) => ox + (vx / 400) * courtW;
  const sy = (vy: number) => oy + (vy / 200) * courtH;
  const sw = (vw: number) => (vw / 400) * courtW;
  const sh = (vh: number) => (vh / 200) * courtH;
  const actorScale = Math.min(1.0, Math.max(0.72, courtW / 380));

  drawCourtBackgroundPDF(doc, fonts, spec.court, sx, sy, sw, sh);

  const zonePalette: Record<string, { fill: string; stroke: string }> = {
    blue: { fill: '#DBEAFE', stroke: COLORS.cobalt },
    amber: { fill: '#FEF3C7', stroke: '#D97706' },
    rose: { fill: '#FFE4E6', stroke: '#E11D48' },
    emerald: { fill: '#D1FAE5', stroke: COLORS.emeraldBright },
  };

  for (const z of spec.zones || []) {
    const pal = zonePalette[z.tone || 'amber'];
    doc.save();
    doc.fillOpacity(0.42).roundedRect(sx(z.x), sy(z.y), sw(z.w), sh(z.h), 2).fill(pal.fill);
    doc.fillOpacity(1).lineWidth(0.9).dash(3, { space: 2.5 }).strokeColor(pal.stroke).roundedRect(sx(z.x), sy(z.y), sw(z.w), sh(z.h), 2).stroke();
    doc.undash();
    if (z.label) {
      doc.font(fonts.bold).fontSize(6.5).fillColor(COLORS.ink).text(z.label, sx(z.x), sy(z.y) + 3, {
        width: sw(z.w),
        align: 'center',
        lineBreak: false,
      });
    }
    doc.restore();
  }

  for (const arrow of spec.arrows) {
    drawArrowPDF(doc, arrow, sx, sy);
  }
  for (const actor of spec.actors) {
    drawActorPDF(doc, fonts, actor, sx, sy, actorScale);
  }

  // Bottom caption & legend strip
  const capY = y + h - captionStripH;
  doc.save().moveTo(x + pad, capY).lineTo(x + w - pad, capY).lineWidth(0.5).strokeColor(COLORS.borderLight).restore();
  doc.font(fonts.bold).fontSize(6.1).fillColor(COLORS.ink).text(spec.caption, x + pad, capY + 5.5, {
    width: w * 0.48 - pad,
    height: 11,
    ellipsis: true,
    lineBreak: false,
  });
  doc.font(fonts.mono).fontSize(5.6).fillColor(COLORS.muted).text(
    '● Attaq. · ▲ Déf. · ■ Passeur · △ Plot · ──▶ Course · - -▶ Passe/Tir · ~~~▶ Dribble',
    x + w * 0.49,
    capY + 6,
    { width: w * 0.51 - pad, align: 'right', lineBreak: false }
  );
}

function drawCoverPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  doc.rect(0, 0, A4_W, A4_H).fill(COLORS.ink);
  doc.lineWidth(1).roundedRect(MARGIN_X, MARGIN_TOP, CONTENT_W, A4_H - MARGIN_TOP * 2, 6).stroke('#24304F');

  doc.font(fonts.monoBold).fontSize(8.5).fillColor(COLORS.gold).text(
    'PROFEPS.MA · ÉDITION NUMÉRIQUE INTÉGRALE',
    MARGIN_X + 18,
    MARGIN_TOP + 18
  );
  doc.font(fonts.monoBold).fontSize(8.5).fillColor(COLORS.gold).text(
    'FONDÉ SUR LES OP 2007/2009',
    MARGIN_X + 18,
    MARGIN_TOP + 18,
    { width: CONTENT_W - 36, align: 'right' }
  );

  const coverImgPath = path.resolve(process.cwd(), 'src/assets/images/ebook_cover_atlas_1796230607378.jpg');
  if (fs.existsSync(coverImgPath)) {
    const imgW = 290;
    const imgH = 385;
    const imgX = (A4_W - imgW) / 2;
    const imgY = 92;
    doc.roundedRect(imgX - 3, imgY - 3, imgW + 6, imgH + 6, 8).lineWidth(2).stroke(COLORS.cobalt);
    doc.image(coverImgPath, imgX, imgY, { fit: [imgW, imgH], align: 'center', valign: 'center' });
  }

  doc.font(fonts.monoBold).fontSize(9.5).fillColor('#8FA0FF').text(
    `15 DISCIPLINES SPORTIVES · ${TOTAL_SITUATIONS_COUNT} FICHES A4 PRÊTES À IMPRIMER`,
    MARGIN_X + 24,
    508,
    { width: CONTENT_W - 48, align: 'center' }
  );

  doc.font(fonts.bold).fontSize(26).fillColor(COLORS.white).text(
    `Le Grand Guide EPS :\n${TOTAL_SITUATIONS_COUNT} Situations d’Apprentissage`,
    MARGIN_X + 24,
    532,
    { width: CONTENT_W - 48, align: 'center', lineGap: 4 }
  );

  doc.font(fonts.regular).fontSize(10.5).fillColor('#CBD5E1').text(
    'Situations pédagogiques expliquées, différentiées et schématisées en vue de dessus, accompagnées de plans de cycles en 12 séances et de grilles d’observation universelles.',
    MARGIN_X + 46,
    616,
    { width: CONTENT_W - 92, align: 'center', lineGap: 3 }
  );

  const statsY = 720;
  doc.moveTo(MARGIN_X + 24, statsY).lineTo(A4_W - MARGIN_X - 24, statsY).lineWidth(0.8).stroke('#24304F');
  const colW = (CONTENT_W - 48) / 3;
  const stats = [
    { val: '15', lbl: 'DISCIPLINES APS' },
    { val: '300', lbl: 'FICHES SCHÉMATISÉES' },
    { val: '15', lbl: 'GRILLES UNIVERSELLES' },
  ];
  stats.forEach((st, idx) => {
    const sx = MARGIN_X + 24 + idx * colW;
    doc.font(fonts.monoBold).fontSize(20).fillColor(COLORS.gold).text(st.val, sx, statsY + 14, { width: colW, align: 'center' });
    doc.font(fonts.regular).fontSize(8).fillColor('#94A3B8').text(st.lbl, sx, statsY + 42, { width: colW, align: 'center' });
  });
}

async function drawMethodologyPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('PRÉAMBULE MÉTHODOLOGIQUE & DROITS D’USAGE', MARGIN_X, y);
  y += 12;
  doc.font(fonts.bold).fontSize(18).fillColor(COLORS.ink).text('Mode d’Emploi & Légende Unifiée des Schémas', MARGIN_X, y);
  y += 26;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 14;

  // 2 top boxes
  const halfW = (CONTENT_W - 12) / 2;
  const boxH = 98;
  doc.roundedRect(MARGIN_X, y, halfW, boxH, 4).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8.2).fillColor(COLORS.cobalt).text('CADRE PÉDAGOGIQUE (OP 2007 / 2009)', MARGIN_X + 10, y + 9);
  doc.font(fonts.regular).fontSize(8.5).fillColor('#1E293B').text(
    'Cet ouvrage est conçu pour accompagner l’enseignant d’EPS, le stagiaire CRMEF et l’équipe pédagogique tout au long de l’année. Chaque APS est structurée en 4 thèmes techniques progressifs × 5 situations afin de laisser l’enseignant libre d’adapter chaque fiche à n’importe quel niveau scolaire.',
    MARGIN_X + 10,
    y + 23,
    { width: halfW - 20, lineGap: 2 }
  );

  doc.roundedRect(MARGIN_X + halfW + 12, y, halfW, boxH, 4).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8.2).fillColor(COLORS.emerald).text('LICENCE D’UTILISATION ÉTABLISSEMENT & ÉQUIPE', MARGIN_X + halfW + 22, y + 9);
  doc.font(fonts.regular).fontSize(8.5).fillColor('#1E293B').text(
    'Votre accès autorise l’impression sur papier A4, la plastification pour le terrain et le partage pédagogique au sein de votre établissement scolaire ou équipe d’EPS. La revente commerciale ou redistribution publique hors établissement demeure interdite.',
    MARGIN_X + halfW + 22,
    y + 23,
    { width: halfW - 20, lineGap: 2 }
  );
  y += boxH + 12;

  // Architecture block
  const archH = 92;
  doc.roundedRect(MARGIN_X, y, CONTENT_W, archH, 4).fillAndStroke(COLORS.white, COLORS.border);
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.ink).text('ARCHITECTURE D’UNE FICHE SITUATION (1 FICHE = 1 PAGE A4)', MARGIN_X + 10, y + 9);
  const archItems = [
    ['1. Objectif & But :', 'Intention pédagogique du professeur et défi concret formulé pour l’élève.'],
    ['2. Déroulement & Conditions :', 'Espace exact, dimensions, matériel, aménagement et composition des groupes intégrés.'],
    ['3. Consignes & Variables :', 'Repères d’action côte à côte avec les leviers pour simplifier ou complexifier.'],
    ['4. Critères & Différenciation :', 'Comment réussir, preuves observables et 3 niveaux de maîtrise + remédiations.'],
  ];
  archItems.forEach(([head, body], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const ix = MARGIN_X + 10 + col * (halfW + 6);
    const iy = y + 25 + row * 31;
    doc.font(fonts.bold).fontSize(8).fillColor(COLORS.ink).text(head, ix, iy);
    doc.font(fonts.regular).fontSize(7.8).fillColor('#1E293B').text(body, ix, iy + 10, { width: halfW - 14 });
  });
  y += archH + 12;

  // Unified Legend box
  const legH = 134;
  doc.lineWidth(1.5).roundedRect(MARGIN_X, y, CONTENT_W, legH, 5).fillAndStroke(COLORS.bgBlueSoft, COLORS.ink);
  doc.font(fonts.bold).fontSize(9).fillColor(COLORS.ink).text('LÉGENDE UNIFIÉE DES SCHÉMAS TACTIQUES (VUE DE DESSUS)', MARGIN_X + 12, y + 10);
  const legendEntries: { role: DiagramActor['role'] | 'arrows'; label: string; glyph: string }[] = [
    { role: 'attacker', label: 'Attaquant / Coureur', glyph: 'A' },
    { role: 'defender', label: 'Défenseur / Chasseur', glyph: 'D' },
    { role: 'passer', label: 'Passeur / Joker / Appui', glyph: 'P' },
    { role: 'gk', label: 'Gardien de but', glyph: 'G' },
    { role: 'coach', label: 'Coach / Juge / Parade', glyph: 'C' },
    { role: 'arrows', label: 'Course · Passe/Tir · Dribble', glyph: '──▶ / - -▶ / ~~~▶' },
  ];
  const cellW = (CONTENT_W - 36) / 3;
  for (let i = 0; i < legendEntries.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const lx = MARGIN_X + 12 + col * (cellW + 6);
    const ly = y + 30 + row * 46;
    doc.lineWidth(0.7).roundedRect(lx, ly, cellW, 38, 3).fillAndStroke(COLORS.white, COLORS.borderLight);
    if (legendEntries[i].role === 'arrows') {
      doc.font(fonts.monoBold).fontSize(7.5).fillColor(COLORS.ink).text(legendEntries[i].glyph, lx + 8, ly + 8);
      doc.font(fonts.regular).fontSize(7.8).fillColor(COLORS.ink).text(legendEntries[i].label, lx + 8, ly + 21);
    } else {
      drawActorPDF(
        doc,
        fonts,
        { x: 0, y: 0, role: legendEntries[i].role as DiagramActor['role'], label: legendEntries[i].glyph },
        () => lx + 18,
        () => ly + 19,
        0.95
      );
      doc.font(fonts.bold).fontSize(8).fillColor(COLORS.ink).text(legendEntries[i].label, lx + 34, ly + 14, { width: cellW - 40 });
    }
  }
  y += legH + 14;

  // QR ecosystem section
  const qrBoxH = Math.min(176, FOOTER_Y - 18 - y);
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, CONTENT_W, qrBoxH, 4).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('ÉCOSYSTÈME NUMÉRIQUE PROFEPS.MA (QR CODES DIRECTS)', MARGIN_X + 12, y + 10);

  for (let i = 0; i < PROFEPS_TOOLS_QR.length; i++) {
    const tool = PROFEPS_TOOLS_QR[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const tx = MARGIN_X + 12 + col * (halfW + 4);
    const ty = y + 28 + row * 68;
    doc.roundedRect(tx, ty, halfW - 6, 58, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    const qrBuf = await getQrPngBuffer(tool.url);
    doc.image(qrBuf, tx + 6, ty + 7, { width: 44, height: 44 });
    doc.font(fonts.bold).fontSize(8).fillColor(COLORS.ink).text(tool.title, tx + 56, ty + 7, { width: halfW - 68 });
    doc.font(fonts.regular).fontSize(7.2).fillColor(COLORS.muted).text(tool.desc, tx + 56, ty + 20, { width: halfW - 68 });
  }

  drawFooter(doc, fonts, 'Mode d’Emploi & Légende');
}

function drawTocPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('INDEX INTÉGRAL DE L’OUVRAGE', MARGIN_X, y);
  y += 12;
  doc.font(fonts.bold).fontSize(18).fillColor(COLORS.ink).text(`Sommaire des 15 Chapitres (${TOTAL_SITUATIONS_COUNT} Fiches)`, MARGIN_X, y);
  doc.font(fonts.monoBold).fontSize(8.5).fillColor(COLORS.muted).text('20 Situations par APS', MARGIN_X, y + 7, {
    width: CONTENT_W,
    align: 'right',
  });
  y += 26;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 12;

  const rowH = 44;
  const headerH = 22;
  const colN = 32;
  const colDisp = 135;
  const colFiches = 82;
  const colThemes = CONTENT_W - colN - colDisp - colFiches;

  doc.rect(MARGIN_X, y, CONTENT_W, headerH).fill(COLORS.ink);
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.white);
  doc.text('N°', MARGIN_X + 8, y + 7);
  doc.text('Discipline (APS)', MARGIN_X + colN + 6, y + 7);
  doc.text('4 Thèmes Techniques (5 Fiches / Thème)', MARGIN_X + colN + colDisp + 6, y + 7);
  doc.text('Fiches', MARGIN_X + CONTENT_W - colFiches, y + 7, { width: colFiches - 8, align: 'right' });
  y += headerH;

  EBOOK_CHAPTERS.forEach((chap, idx) => {
    const bg = idx % 2 === 0 ? COLORS.white : COLORS.bgCream;
    doc.rect(MARGIN_X, y, CONTENT_W, rowH).fillAndStroke(bg, COLORS.borderLight);

    doc.font(fonts.monoBold).fontSize(9).fillColor(COLORS.cobalt).text(String(chap.order).padStart(2, '0'), MARGIN_X + 8, y + 16);
    doc.font(fonts.bold).fontSize(8.6).fillColor(COLORS.ink).text(chap.name, MARGIN_X + colN + 6, y + 10, { width: colDisp - 10 });
    doc.font(fonts.regular).fontSize(7.2).fillColor(COLORS.muted).text(chap.category, MARGIN_X + colN + 6, y + 23, { width: colDisp - 10 });

    doc.font(fonts.regular).fontSize(7.4).fillColor('#1E293B').text(chap.themes.join(' · '), MARGIN_X + colN + colDisp + 6, y + 10, {
      width: colThemes - 12,
      lineGap: 1.5,
    });
    doc.font(fonts.monoBold).fontSize(7.8).fillColor(COLORS.ink).text(`${chap.shortCode}-01 → 20`, MARGIN_X + CONTENT_W - colFiches, y + 16, {
      width: colFiches - 8,
      align: 'right',
    });
    y += rowH;
  });

  drawFooter(doc, fonts, 'Sommaire · 15 APS / 300 Fiches');
}

async function drawChapterOverviewPage(doc: PDFKit.PDFDocument, fonts: FontSet, chapter: EbookChapter) {
  const chapFmt = String(chapter.order).padStart(2, '0');
  const qrBuf = await getQrPngBuffer(chapter.qrUrl);

  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text(`CHAPITRE ${chapFmt} · ${chapter.category.toUpperCase()}`, MARGIN_X, y);
  doc.font(fonts.bold).fontSize(20).fillColor(COLORS.ink).text(chapter.name, MARGIN_X, y + 11, { width: CONTENT_W - 150 });
  doc.font(fonts.regular).fontSize(9).fillColor(COLORS.muted).text(
    '20 Situations d’apprentissage expliquées & schématisées · 4 Thèmes techniques',
    MARGIN_X,
    y + 36,
    { width: CONTENT_W - 150 }
  );

  doc.image(qrBuf, A4_W - MARGIN_X - 42, y, { width: 42, height: 42 });
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.ink).text(`Code ${chapter.shortCode}`, A4_W - MARGIN_X - 165, y + 6, {
    width: 116,
    align: 'right',
  });
  doc.font(fonts.regular).fontSize(7.2).fillColor(COLORS.muted).text(chapter.qrLabel, A4_W - MARGIN_X - 165, y + 18, {
    width: 116,
    align: 'right',
  });

  y += 54;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 10;

  // 4 Themes Summary
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.cobalt).text('STRUCTURE DES 20 FICHES PAR THÈMES TECHNIQUES', MARGIN_X, y);
  y += 12;
  const themeW = (CONTENT_W - 18) / 4;
  const themeH = 44;
  chapter.themes.forEach((t, idx) => {
    const tx = MARGIN_X + idx * (themeW + 6);
    doc.roundedRect(tx, y, themeW, themeH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    doc.font(fonts.monoBold).fontSize(7.4).fillColor(COLORS.cobalt).text(
      `Fiches ${String(idx * 5 + 1).padStart(2, '0')}–${String((idx + 1) * 5).padStart(2, '0')}`,
      tx + 7,
      y + 6
    );
    doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.ink).text(t, tx + 7, y + 17, { width: themeW - 14 });
  });
  y += themeH + 12;

  // Rules & Dimensions | Warmups
  const halfW = (CONTENT_W - 10) / 2;
  const rulesTextH = chapter.overview.rules.reduce(
    (sum, r) => sum + doc.font(fonts.regular).fontSize(7.6).heightOfString(`• ${r}`, { width: halfW - 18 }) + 4,
    0
  );
  const dimH = doc.font(fonts.bold).fontSize(7.6).heightOfString(chapter.overview.dimensions, { width: halfW - 24 }) + 10;
  const warmH = chapter.overview.warmups.reduce(
    (sum, w, i) => sum + doc.font(fonts.regular).fontSize(7.6).heightOfString(`0${i + 1}. ${w}`, { width: halfW - 18 }) + 5,
    0
  );
  const midH = Math.max(26 + dimH + rulesTextH + 8, 26 + warmH + 8, 130);

  doc.roundedRect(MARGIN_X, y, halfW, midH, 4).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.ink).text('RÈGLEMENT ESSENTIEL & DIMENSIONS', MARGIN_X + 8, y + 8);
  doc.roundedRect(MARGIN_X + 8, y + 21, halfW - 16, dimH, 3).fillAndStroke(COLORS.bgBlueSoft, COLORS.border);
  doc.font(fonts.bold).fontSize(7.5).fillColor(COLORS.cobalt).text(chapter.overview.dimensions, MARGIN_X + 13, y + 26, { width: halfW - 26 });
  let ry = y + 21 + dimH + 6;
  for (const r of chapter.overview.rules) {
    doc.font(fonts.regular).fontSize(7.6).fillColor('#1E293B').text(`• ${r}`, MARGIN_X + 8, ry, { width: halfW - 16 });
    ry += doc.heightOfString(`• ${r}`, { width: halfW - 16 }) + 4;
  }

  doc.roundedRect(MARGIN_X + halfW + 10, y, halfW, midH, 4).fillAndStroke(COLORS.bgAmberSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.amber).text('ROUTINES D’ÉCHAUFFEMENT SPÉCIFIQUE', MARGIN_X + halfW + 18, y + 8);
  let wy = y + 22;
  chapter.overview.warmups.forEach((w, idx) => {
    const str = `0${idx + 1}. ${w}`;
    doc.font(fonts.regular).fontSize(7.6).fillColor(COLORS.ink).text(str, MARGIN_X + halfW + 18, wy, { width: halfW - 16 });
    wy += doc.heightOfString(str, { width: halfW - 16 }) + 5;
  });
  y += midH + 12;

  // 12-Session Cycle Plan Table
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.ink).text('PROPOSITION DE CYCLE D’APPRENTISSAGE (12 SÉANCES)', MARGIN_X, y);
  y += 12;

  const availH = FOOTER_Y - 16 - y;
  const headerH = 20;
  const rowH = Math.min(28, Math.floor((availH - headerH) / 12));

  doc.rect(MARGIN_X, y, CONTENT_W, headerH).fill(COLORS.ink);
  doc.font(fonts.monoBold).fontSize(7.8).fillColor(COLORS.white).text('Séance', MARGIN_X + 8, y + 6);
  doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.white).text('Objectif & Dominante Pédagogique', MARGIN_X + 58, y + 6);
  y += headerH;

  chapter.overview.cyclePlan.forEach((row, idx) => {
    const bg = idx % 2 === 0 ? COLORS.white : COLORS.bgCream;
    doc.rect(MARGIN_X, y, CONTENT_W, rowH).fillAndStroke(bg, COLORS.borderLight);
    doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.cobalt).text(`S${String(row.session).padStart(2, '0')}`, MARGIN_X + 8, y + (rowH - 9) / 2);
    doc.font(fonts.regular).fontSize(7.8).fillColor(COLORS.ink).text(row.focus, MARGIN_X + 58, y + 5, {
      width: CONTENT_W - 66,
    });
    y += rowH;
  });

  drawFooter(doc, fonts, `Chapitre ${chapFmt} · Référentiel & Cycle`);
}

async function drawChapterGridAndSafetyPage(doc: PDFKit.PDFDocument, fonts: FontSet, chapter: EbookChapter) {
  const chapFmt = String(chapter.order).padStart(2, '0');
  const calcQrBuf = await getQrPngBuffer(CALCULATOR_URL);

  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text(`CHAPITRE ${chapFmt} · ${chapter.name.toUpperCase()}`, MARGIN_X, y);
  const gridTitle = 'Sécurité, Inclusion & Grille d’Évaluation Universelle';
  doc.font(fonts.bold).fontSize(16.5).fillColor(COLORS.ink).text(gridTitle, MARGIN_X, y + 11, {
    width: CONTENT_W - 118,
  });
  const gridTitleH = doc.font(fonts.bold).fontSize(16.5).heightOfString(gridTitle, { width: CONTENT_W - 118 });
  doc.roundedRect(A4_W - MARGIN_X - 108, y + 4, 108, 22, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.ink).text(`${chapter.shortCode} · Tous Niveaux`, A4_W - MARGIN_X - 108, y + 11, {
    width: 108,
    align: 'center',
  });

  y += Math.max(11 + gridTitleH + 6, 38);
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 12;

  // Safety rules box
  const safetyHeights = chapter.securityAndInclusion.safetyRules.map((rule) =>
    doc.font(fonts.regular).fontSize(8).heightOfString(`! ${rule}`, { width: CONTENT_W - 22 })
  );
  const safetyH = 28 + safetyHeights.reduce((a, b) => a + b + 4, 0);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, safetyH, 4).fillAndStroke(COLORS.bgRedSoft, '#FECACA');
  doc.font(fonts.bold).fontSize(8.2).fillColor('#991B1B').text('RÈGLES IMPÉRATIVES DE SÉCURITÉ & PRÉVENTION', MARGIN_X + 10, y + 8);
  let sy = y + 22;
  chapter.securityAndInclusion.safetyRules.forEach((rule, idx) => {
    doc.font(fonts.regular).fontSize(8).fillColor(COLORS.ink).text(`!  ${rule}`, MARGIN_X + 10, sy, { width: CONTENT_W - 20 });
    sy += safetyHeights[idx] + 4;
  });
  y += safetyH + 12;

  // 3 Inclusion cards
  const thirdW = (CONTENT_W - 12) / 3;
  const incItems = [
    { title: 'MIXITÉ & ENGAGEMENT', text: chapter.securityAndInclusion.inclusionGirls },
    { title: 'ÉLÈVES DISPENSÉS (RÔLES)', text: chapter.securityAndInclusion.exemptedStudents },
    { title: 'CLASSES CHARGÉES', text: chapter.securityAndInclusion.largeClasses },
  ];
  const incMaxTextH = Math.max(
    ...incItems.map((it) => doc.font(fonts.regular).fontSize(7.8).heightOfString(it.text, { width: thirdW - 16 }))
  );
  const incH = 26 + incMaxTextH + 8;
  incItems.forEach((it, idx) => {
    const ix = MARGIN_X + idx * (thirdW + 6);
    doc.roundedRect(ix, y, thirdW, incH, 4).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.cobalt).text(it.title, ix + 8, y + 8, { width: thirdW - 16 });
    doc.font(fonts.regular).fontSize(7.8).fillColor('#1E293B').text(it.text, ix + 8, y + 22, { width: thirdW - 16 });
  });
  y += incH + 14;

  // Universal 1-Row Evaluation Grid Box
  const gridBoxH = FOOTER_Y - 18 - y;
  doc.lineWidth(1.5).roundedRect(MARGIN_X, y, CONTENT_W, gridBoxH, 5).fillAndStroke(COLORS.white, COLORS.ink);
  doc.font(fonts.bold).fontSize(8.8).fillColor(COLORS.ink).text(
    `GRILLE D’OBSERVATION ET D’ÉVALUATION — ${chapter.name.toUpperCase()} (MODÈLE 1 LIGNE UNIVERSEL)`,
    MARGIN_X + 12,
    y + 10,
    { width: CONTENT_W - 24 }
  );
  doc.font(fonts.regular).fontSize(7.6).fillColor(COLORS.muted).text(
    'Conforme à tous les niveaux scolaires (sans barème chiffré imposé — pondération adaptable selon votre niveau).',
    MARGIN_X + 12,
    y + 23,
    { width: CONTENT_W - 24 }
  );

  // Table dimensions inside grid box
  const tblX = MARGIN_X + 10;
  const tblY = y + 40;
  const tblW = CONTENT_W - 20; // 519.28 pt
  const colWidths = [20, 74, 46, 67, 67, 67, 67, 41, 38, 32.28]; // sum = 519.28
  const headH = 34;
  const bodyH = 48;

  const headers = [
    'N°',
    'Nom & Prénom',
    `${chapter.evaluationGrid.perfLabel}\n(___ pt)`,
    ...chapter.evaluationGrid.criteria.map((c) => c.name),
    `${chapter.evaluationGrid.procLabel}\n(___ pt)`,
    'Comport.\n(___ pt)',
    'Total\n/20',
  ];

  let cx = tblX;
  headers.forEach((hText, idx) => {
    const cw = colWidths[idx];
    doc.rect(cx, tblY, cw, headH).fillAndStroke(COLORS.ink, '#334155');
    doc.font(fonts.bold).fontSize(6.5).fillColor(COLORS.white).text(hText, cx + 2, tblY + 6, {
      width: cw - 4,
      align: idx === 1 ? 'left' : 'center',
    });
    cx += cw;
  });

  // Single model row (N° 1)
  cx = tblX;
  const rowY = tblY + headH;
  for (let idx = 0; idx < colWidths.length; idx++) {
    const cw = colWidths[idx];
    doc.lineWidth(0.6).rect(cx, rowY, cw, bodyH).fillAndStroke(COLORS.white, COLORS.border);
    if (idx === 0) {
      doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.ink).text('1', cx, rowY + 19, { width: cw, align: 'center' });
    } else if (idx === 1) {
      doc.font(fonts.regular).fontSize(7).fillColor(COLORS.subtle).text('........................', cx + 4, rowY + 20, { width: cw - 8 });
    } else if (idx === 2 || idx === 7 || idx === 8) {
      doc.font(fonts.mono).fontSize(7.5).fillColor(COLORS.subtle).text('____', cx, rowY + 20, { width: cw, align: 'center' });
    } else if (idx === 9) {
      doc.font(fonts.monoBold).fontSize(7).fillColor(COLORS.ink).text('___/20', cx, rowY + 20, { width: cw, align: 'center' });
    } else {
      const crit = chapter.evaluationGrid.criteria[idx - 3];
      doc.rect(cx + 3, rowY + 7, 5.5, 5.5).lineWidth(0.6).stroke(COLORS.ink);
      doc.font(fonts.bold).fontSize(5.7).fillColor(COLORS.emerald).text(`✓ ${crit.positive}`, cx + 10, rowY + 6, {
        width: cw - 12,
      });
      doc.rect(cx + 3, rowY + 27, 5.5, 5.5).lineWidth(0.6).stroke(COLORS.ink);
      doc.font(fonts.regular).fontSize(5.7).fillColor(COLORS.red).text(`✗ ${crit.negative}`, cx + 10, rowY + 26, {
        width: cw - 12,
      });
    }
    cx += cw;
  }

  // Direct link + QR box below table
  const linkY = rowY + bodyH + 14;
  const linkH = Math.min(72, y + gridBoxH - linkY - 10);
  doc.lineWidth(0.8).roundedRect(tblX, linkY, tblW, linkH, 4).fillAndStroke(COLORS.bgBlueSoft, COLORS.border);
  doc.font(fonts.bold).fontSize(8.2).fillColor(COLORS.ink).text(
    'Consulter ou imprimer la grille complète pour toute votre classe :',
    tblX + 10,
    linkY + 8,
    { width: tblW - 110 }
  );
  doc.font(fonts.regular).fontSize(7.6).fillColor(COLORS.muted).text(
    'Accédez au calculateur officiel sur ProfEPS.ma pour générer automatiquement la grille à 40 élèves adaptée au barème exact de votre niveau scolaire.',
    tblX + 10,
    linkY + 21,
    { width: tblW - 115 }
  );
  doc.font(fonts.bold).fontSize(7.6).fillColor(COLORS.cobalt).text(
    'Ouvrir le Calculateur de Note & Grilles Complètes (profeps.ma/calculateur-note-eps-maroc.html)',
    tblX + 10,
    linkY + 46,
    {
      width: tblW - 115,
      underline: true,
      link: CALCULATOR_URL,
    }
  );
  doc.image(calcQrBuf, tblX + tblW - 54, linkY + 9, { width: 44, height: 44 });
  doc.font(fonts.monoBold).fontSize(6.5).fillColor(COLORS.ink).text('SCANNER', tblX + tblW - 104, linkY + 18, {
    width: 45,
    align: 'right',
  });
  doc.font(fonts.regular).fontSize(6.3).fillColor(COLORS.muted).text('Grille complète', tblX + tblW - 104, linkY + 28, {
    width: 45,
    align: 'right',
  });

  drawFooter(doc, fonts, `Chapitre ${chapFmt} · Sécurité & Grille Universelle`);
}

async function drawSituationSheetPage(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  chapter: EbookChapter,
  situation: SituationSheet
) {
  const numFmt = String(situation.number).padStart(2, '0');
  const chapFmt = String(chapter.order).padStart(2, '0');
  const qrBuf = await getQrPngBuffer(chapter.qrUrl);

  let y = MARGIN_TOP;

  // Header
  doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.cobalt).text(
    `${chapFmt}. ${chapter.name.toUpperCase()}  ·  ${situation.theme.toUpperCase()}`,
    MARGIN_X,
    y,
    { width: CONTENT_W - 150 }
  );
  doc.font(fonts.bold).fontSize(13.5).fillColor(COLORS.ink).text(situation.title, MARGIN_X, y + 11, {
    width: CONTENT_W - 150,
  });
  const titleBottom = y + 12 + doc.heightOfString(situation.title, { width: CONTENT_W - 150 });

  doc.image(qrBuf, A4_W - MARGIN_X - 34, y, { width: 34, height: 34 });
  doc.font(fonts.monoBold).fontSize(8.8).fillColor(COLORS.ink).text(`Fiche N° ${numFmt}/20`, A4_W - MARGIN_X - 146, y + 2, {
    width: 106,
    align: 'right',
  });
  doc.font(fonts.regular).fontSize(6.8).fillColor(COLORS.muted).text(chapter.qrLabel, A4_W - MARGIN_X - 146, y + 15, {
    width: 106,
    align: 'right',
  });

  y = Math.max(titleBottom + 4, MARGIN_TOP + 38);
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.5).stroke(COLORS.ink);
  y += 6;

  // Measure whether dense text needs compact font size
  const colW = (CONTENT_W - 8) / 2;
  const colPad = 7;
  const textW = colW - colPad * 2;
  const fullTextW = CONTENT_W - colPad * 2;

  const estimateTotalTextHeight = (fs: number) => {
    doc.font(fonts.regular).fontSize(fs);
    const hObj = doc.heightOfString(situation.objective, { width: textW });
    doc.font(fonts.bold).fontSize(fs);
    const hGoal = doc.heightOfString(situation.goal, { width: textW });
    const r1 = Math.max(hObj, hGoal) + 18;

    doc.font(fonts.regular).fontSize(fs);
    const r2 = doc.heightOfString(situation.executionAndConditions, { width: fullTextW }) + 18;

    const hInst = situation.instructions.reduce(
      (s, item, i) => s + doc.heightOfString(`${i + 1}. ${item}`, { width: textW }) + 2,
      0
    );
    const hVar =
      doc.heightOfString(`Simplifier : ${situation.variables.simplify}`, { width: textW }) +
      doc.heightOfString(`Complexifier : ${situation.variables.complexify}`, { width: textW }) +
      4;
    const r3 = Math.max(hInst, hVar) + 18;

    const hReal = situation.realizationCriteria.reduce(
      (s, c) => s + doc.heightOfString(`• ${c}`, { width: textW }) + 2,
      0
    );
    const hSucc = situation.successCriteria.reduce(
      (s, c) => s + doc.heightOfString(`✓ ${c}`, { width: textW }) + 2,
      0
    );
    const r4 = Math.max(hReal, hSucc) + 18;

    const hDiff =
      doc.heightOfString(`Débutant : ${situation.differentiation.beginner}`, { width: textW }) +
      doc.heightOfString(`Intermédiaire : ${situation.differentiation.intermediate}`, { width: textW }) +
      doc.heightOfString(`Avancé : ${situation.differentiation.advanced}`, { width: textW }) +
      5;
    const hErr = situation.commonErrors.reduce(
      (s, e) => s + doc.heightOfString(`Erreur : ${e.error} → Remède : ${e.remediation}`, { width: textW }) + 3,
      0
    );
    const r5 = Math.max(hDiff, hErr) + 18;

    doc.font(fonts.bold).fontSize(fs);
    const r6 = doc.heightOfString(`Évaluation & Sécurité : ${situation.evaluationAndSafety}`, { width: fullTextW }) + 11;

    return { r1, r2, r3, r4, r5, r6, total: r1 + r2 + r3 + r4 + r5 + r6 + 30 };
  };

  let bodyFontSize = 7.4;
  let metrics = estimateTotalTextHeight(bodyFontSize);
  const maxTextBudget = FOOTER_Y - 12 - y - 150; // guarantee >= 148pt for diagram + caption
  if (metrics.total > maxTextBudget) {
    bodyFontSize = 6.9;
    metrics = estimateTotalTextHeight(bodyFontSize);
  }
  if (metrics.total > maxTextBudget) {
    bodyFontSize = 6.5;
    metrics = estimateTotalTextHeight(bodyFontSize);
  }

  const gap = 5;
  const xRight = MARGIN_X + colW + 8;

  // Row 1: Objectif | But
  doc.lineWidth(0.7).roundedRect(MARGIN_X, y, colW, metrics.r1, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.cobalt).text('OBJECTIF & COMPÉTENCE VISÉE', MARGIN_X + colPad, y + 4);
  doc.font(fonts.regular).fontSize(bodyFontSize).fillColor(COLORS.ink).text(situation.objective, MARGIN_X + colPad, y + 14, { width: textW });

  doc.roundedRect(xRight, y, colW, metrics.r1, 3).fillAndStroke(COLORS.bgAmberSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.amber).text('BUT POUR L’ÉLÈVE', xRight + colPad, y + 4);
  doc.font(fonts.bold).fontSize(bodyFontSize).fillColor(COLORS.ink).text(situation.goal, xRight + colPad, y + 14, { width: textW });
  y += metrics.r1 + gap;

  // Row 2: Déroulement & Conditions de réalisation
  doc.roundedRect(MARGIN_X, y, CONTENT_W, metrics.r2, 3).fillAndStroke(COLORS.white, COLORS.border);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.ink).text(
    'DÉROULEMENT & CONDITIONS DE RÉALISATION (ESPACE, MATÉRIEL, AMÉNAGEMENT, GROUPES)',
    MARGIN_X + colPad,
    y + 4
  );
  doc.font(fonts.regular).fontSize(bodyFontSize).fillColor('#1E293B').text(situation.executionAndConditions, MARGIN_X + colPad, y + 14, {
    width: fullTextW,
  });
  y += metrics.r2 + gap;

  // Row 3: Consignes côte à côte avec Variables
  doc.roundedRect(MARGIN_X, y, colW, metrics.r3, 3).fillAndStroke(COLORS.bgBlueSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.cobalt).text('CONSIGNES DONNÉES À L’ÉLÈVE', MARGIN_X + colPad, y + 4);
  let cy = y + 14;
  situation.instructions.forEach((item, idx) => {
    const str = `${idx + 1}. ${item}`;
    doc.font(fonts.regular).fontSize(bodyFontSize).fillColor(COLORS.ink).text(str, MARGIN_X + colPad, cy, { width: textW });
    cy += doc.heightOfString(str, { width: textW }) + 2;
  });

  doc.roundedRect(xRight, y, colW, metrics.r3, 3).fillAndStroke(COLORS.bgAmberTint, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.amber).text('VARIABLES D’ADAPTATION', xRight + colPad, y + 4);
  let vy = y + 14;
  const simpStr = `Simplifier : ${situation.variables.simplify}`;
  doc.font(fonts.regular).fontSize(bodyFontSize).fillColor(COLORS.ink).text(simpStr, xRight + colPad, vy, { width: textW });
  vy += doc.heightOfString(simpStr, { width: textW }) + 3;
  const compStr = `Complexifier : ${situation.variables.complexify}`;
  doc.font(fonts.regular).fontSize(bodyFontSize).fillColor(COLORS.ink).text(compStr, xRight + colPad, vy, { width: textW });
  y += metrics.r3 + gap;

  // Row 4: Critères de réalisation | Critères de réussite
  doc.roundedRect(MARGIN_X, y, colW, metrics.r4, 3).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.ink).text('CRITÈRES DE RÉALISATION (COMMENT FAIRE)', MARGIN_X + colPad, y + 4);
  let rly = y + 14;
  situation.realizationCriteria.forEach((c) => {
    const str = `• ${c}`;
    doc.font(fonts.regular).fontSize(bodyFontSize).fillColor('#1E293B').text(str, MARGIN_X + colPad, rly, { width: textW });
    rly += doc.heightOfString(str, { width: textW }) + 2;
  });

  doc.roundedRect(xRight, y, colW, metrics.r4, 3).fillAndStroke(COLORS.bgGreenSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.emerald).text('CRITÈRES DE RÉUSSITE (PREUVES OBSERVABLES)', xRight + colPad, y + 4);
  let scy = y + 14;
  situation.successCriteria.forEach((c) => {
    const str = `✓ ${c}`;
    doc.font(fonts.regular).fontSize(bodyFontSize).fillColor(COLORS.ink).text(str, xRight + colPad, scy, { width: textW });
    scy += doc.heightOfString(str, { width: textW }) + 2;
  });
  y += metrics.r4 + gap;

  // Row 5: Différenciation | Erreurs fréquentes
  doc.roundedRect(MARGIN_X, y, colW, metrics.r5, 3).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.cobalt).text('DIFFÉRENCIATION PAR NIVEAUX DE MAÎTRISE', MARGIN_X + colPad, y + 4);
  let dfy = y + 14;
  for (const [lbl, val] of [
    ['Débutant', situation.differentiation.beginner],
    ['Intermédiaire', situation.differentiation.intermediate],
    ['Avancé', situation.differentiation.advanced],
  ]) {
    const str = `${lbl} : ${val}`;
    doc.font(fonts.regular).fontSize(bodyFontSize).fillColor('#1E293B').text(str, MARGIN_X + colPad, dfy, { width: textW });
    dfy += doc.heightOfString(str, { width: textW }) + 2;
  }

  doc.roundedRect(xRight, y, colW, metrics.r5, 3).fillAndStroke(COLORS.bgRedSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.red).text('ERREURS FRÉQUENTES & REMÉDIATIONS', xRight + colPad, y + 4);
  let ery = y + 14;
  situation.commonErrors.forEach((err) => {
    const str = `Erreur : ${err.error} → Remède : ${err.remediation}`;
    doc.font(fonts.regular).fontSize(bodyFontSize).fillColor(COLORS.ink).text(str, xRight + colPad, ery, { width: textW });
    ery += doc.heightOfString(str, { width: textW }) + 2.5;
  });
  y += metrics.r5 + gap;

  // Row 6: Évaluation & Sécurité
  doc.roundedRect(MARGIN_X, y, CONTENT_W, metrics.r6, 3).fillAndStroke(COLORS.bgSlateSoft, COLORS.border);
  doc.font(fonts.bold).fontSize(bodyFontSize).fillColor(COLORS.ink).text(
    `Évaluation & Sécurité : ${situation.evaluationAndSafety}`,
    MARGIN_X + colPad,
    y + 4,
    { width: fullTextW }
  );
  y += metrics.r6 + 6;

  // Bottom Vector Tactical Diagram (strictly positioned below all text, fitting above footer)
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.muted).text('SCHÉMA TACTIQUE & DISPOSITIF (VUE DE DESSUS)', MARGIN_X, y);
  y += 10;
  const diagH = Math.max(125, Math.min(220, FOOTER_Y - 12 - y));
  drawTacticalDiagramPDF(doc, fonts, situation.diagram, MARGIN_X, y, CONTENT_W, diagH);

  drawFooter(doc, fonts, `${chapter.shortCode}-${numFmt} · Fiche ${numFmt}/20`);
}

export async function buildEbookPdfBuffer(options: PdfExportOptions): Promise<{
  buffer: Buffer;
  pageCount: number;
  filename: string;
}> {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 0,
    autoFirstPage: false,
    bufferPages: false,
    compress: true,
    info: {
      Title: 'Le Grand Guide EPS : 300 Situations d’Apprentissage',
      Author: 'ProfEPS.ma',
      Subject: '15 Disciplines APS × 20 Fiches A4 Schématisées · OP 2007/2009',
      Keywords: 'EPS, Maroc, Situations apprentissage, OP 2007, OP 2009, ProfEPS',
    },
  });

  const fonts = resolveFonts(doc);
  const chunks: Buffer[] = [];
  doc.on('data', (chunk: Buffer) => chunks.push(chunk));

  const donePromise = new Promise<Buffer>((resolve, reject) => {
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);
  });

  let pageCount = 0;
  const addA4Page = () => {
    doc.addPage({ size: 'A4', margin: 0 });
    pageCount += 1;
  };

  let filename = 'Le_Grand_Guide_EPS.pdf';

  if (options.scope === 'sample') {
    const handball = EBOOK_CHAPTERS[0];
    filename = 'Extrait_Le_Grand_Guide_EPS_Handball.pdf';
    addA4Page();
    await drawChapterOverviewPage(doc, fonts, handball);
    addA4Page();
    await drawChapterGridAndSafetyPage(doc, fonts, handball);
    addA4Page();
    await drawSituationSheetPage(doc, fonts, handball, handball.situations[0]);
  } else if (options.scope === 'book') {
    filename = 'Le_Grand_Guide_EPS_300_Situations.pdf';
    addA4Page();
    drawCoverPage(doc, fonts);
    addA4Page();
    await drawMethodologyPage(doc, fonts);
    addA4Page();
    drawTocPage(doc, fonts);

    for (const chap of EBOOK_CHAPTERS) {
      addA4Page();
      await drawChapterOverviewPage(doc, fonts, chap);
      addA4Page();
      await drawChapterGridAndSafetyPage(doc, fonts, chap);
      for (const sit of chap.situations) {
        addA4Page();
        await drawSituationSheetPage(doc, fonts, chap, sit);
      }
    }
  } else if (options.scope === 'chapter') {
    const chap = EBOOK_CHAPTERS.find((c) => c.id === options.chapterId) || EBOOK_CHAPTERS[0];
    filename = `Le_Grand_Guide_EPS_Chapitre_${String(chap.order).padStart(2, '0')}_${chap.shortCode}.pdf`;
    addA4Page();
    await drawChapterOverviewPage(doc, fonts, chap);
    addA4Page();
    await drawChapterGridAndSafetyPage(doc, fonts, chap);
    for (const sit of chap.situations) {
      addA4Page();
      await drawSituationSheetPage(doc, fonts, chap, sit);
    }
  } else {
    // scope === 'sheet'
    if (options.frontPage === 'cover') {
      filename = 'Le_Grand_Guide_EPS_Couverture.pdf';
      addA4Page();
      drawCoverPage(doc, fonts);
    } else if (options.frontPage === 'method') {
      filename = 'Le_Grand_Guide_EPS_Legende.pdf';
      addA4Page();
      await drawMethodologyPage(doc, fonts);
    } else if (options.frontPage === 'toc') {
      filename = 'Le_Grand_Guide_EPS_Sommaire.pdf';
      addA4Page();
      drawTocPage(doc, fonts);
    } else {
      const chap = EBOOK_CHAPTERS.find((c) => c.id === options.chapterId) || EBOOK_CHAPTERS[0];
      if (options.chapterPage === 'overview') {
        filename = `Le_Grand_Guide_EPS_${chap.shortCode}_Cycle.pdf`;
        addA4Page();
        await drawChapterOverviewPage(doc, fonts, chap);
      } else if (options.chapterPage === 'grid') {
        filename = `Le_Grand_Guide_EPS_${chap.shortCode}_Grille.pdf`;
        addA4Page();
        await drawChapterGridAndSafetyPage(doc, fonts, chap);
      } else {
        const sitNum = Math.min(20, Math.max(1, Math.floor(options.sheetNum || 1)));
        const sit = chap.situations.find((s) => s.number === sitNum) || chap.situations[0];
        const numFmt = String(sit.number).padStart(2, '0');
        filename = `Le_Grand_Guide_EPS_${chap.shortCode}-${numFmt}.pdf`;
        addA4Page();
        await drawSituationSheetPage(doc, fonts, chap, sit);
      }
    }
  }

  doc.end();
  const buffer = await donePromise;
  return { buffer, pageCount, filename };
}
