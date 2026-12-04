import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import QRCode from 'qrcode';
import { EBOOK_CHAPTERS, TOTAL_SITUATIONS_COUNT } from '../data/ebook';
import { resolveSituationSheet } from '../data/ebook/enrichHelpers';
import {
  CourtType,
  DiagramActor,
  DiagramArrow,
  DiagramSpec,
  DiagramZone,
  EbookChapter,
  ResolvedSituationSheet,
  SituationSheet,
} from '../data/ebook/types';
import { drawRtlTextBlock, measureRtlTextHeight } from './arabicRtl';

export type PdfScope = 'sample' | 'sheet' | 'chapter' | 'book';

export interface PdfExportOptions {
  scope: PdfScope;
  chapterId?: CourtType;
  sheetNum?: number;
  lang?: 'fr' | 'ar' | 'both';
  frontPage?: 'cover' | 'method' | 'biblio' | 'toc' | 'index';
  chapterPage?: 'overview' | 'grid' | 'classgrid';
}

const A4_W = 595.28;
const A4_H = 841.89;
const MARGIN_X = 24;
const MARGIN_TOP = 22;
const CONTENT_W = A4_W - MARGIN_X * 2; // 547.28 pt
const FOOTER_Y = A4_H - 25; // 816.89 pt

const OBSERVATION_GENERATOR_URL = 'https://profeps.ma/generateur.html';
const EVALUATION_CALCULATOR_URL = 'https://profeps.ma/calculateur-note-eps-maroc.html';

const PROFEPS_TOOLS_QR = [
  {
    title: 'Générateur de Grilles d’Observation',
    desc: 'Créez des grilles d’observation formative par critères prêtes à imprimer.',
    url: OBSERVATION_GENERATOR_URL,
    shortUrl: 'profeps.ma/generateur.html',
  },
  {
    title: 'Calculateur de Note & Évaluation',
    desc: 'Calculez les notes /20 selon les barèmes officiels par niveau scolaire.',
    url: EVALUATION_CALCULATOR_URL,
    shortUrl: 'profeps.ma/calculateur-note-eps-maroc.html',
  },
  {
    title: 'Calculateur VMA & Allures',
    desc: 'Temps de passage aux 100 m / 200 m et groupes d’allure par % VMA.',
    url: 'https://profeps.ma/calculateur-vma.html',
    shortUrl: 'profeps.ma/calculateur-vma.html',
  },
  {
    title: 'Générateur Intermittent HIIT & COD',
    desc: 'Planifiez vos circuits 20"-10", 30"-30" et séances PPG pour le plateau.',
    url: 'https://profeps.ma/generateur-intermittent-hiit-cod.html',
    shortUrl: 'profeps.ma/generateur-intermittent-hiit-cod.html',
  },
];

const THEMATIC_INDEX_GROUPS = [
  {
    axis: 'Passes, Réceptions & Continuité de Balle',
    desc: 'Prise d’information, passe tendue, passe-et-va, conservation en supériorité numérique.',
    refs: 'HB-01 à 05 · BB-06 à 10 · VB-01 à 10 · FB-06 à 10 · RG-01 à 05',
  },
  {
    axis: 'Tir, Finition, Smash & Zone de Marque',
    desc: 'Appuis de tir, tir en suspension, lay-up, finition sous pression, smash et amorti.',
    refs: 'HB-06 à 10 · BB-11 à 15 · VB-16 à 20 · FB-11 à 15 · BD-16 à 20',
  },
  {
    axis: 'Démarquage, Jeu sans Ballon & Exploitation d’Espaces',
    desc: 'Création de couloirs, appel/contre-appel, fixation-renversement, jeu en largeur.',
    refs: 'HB-11 à 15 · BB-01 à 05 · FB-01 à 05 · RG-06 à 15 · BD-06 à 15',
  },
  {
    axis: 'Défense, Repli, Interception & Gardien',
    desc: 'Cadrage du porteur, défense alignée, contre, rebond défensif et relance rapide.',
    refs: 'HB-16 à 20 · BB-16 à 20 · FB-16 à 20 · RG-16 à 20 · BD-01 à 05',
  },
  {
    axis: 'Vitesse, Réaction, Relais & Explosivité',
    desc: 'Mise en action, fréquence/amplitude, transmission de témoin dans la zone des 20 m.',
    refs: 'CV-01 à 20 · CR-01 à 20 · PP-16 à 20',
  },
  {
    axis: 'Endurance VMA, Gestion d’Allure & Circuit PPG',
    desc: 'Tests VMA, paliers d’allure, intermittent 20"-10" / 30"-30" et gainage fonctionnel.',
    refs: 'CD-01 à 20 · PP-01 à 15',
  },
  {
    axis: 'Gymnastique Sécurisée & Enchaînement au Sol',
    desc: 'Roulades sécurisées, équilibres, sauts gymniques, parade active et enchaînements codifiés.',
    refs: 'GY-01 à 20',
  },
  {
    axis: 'Sauts Athlétiques & Lancers Techniques',
    desc: 'Étalonnage d’élan, impulsion vers le haut, ciseau/Fosbury, poussée globale du poids.',
    refs: 'SL-01 à 20 · SH-01 à 20 · LP-01 à 20',
  },
  {
    axis: 'Jeux Ludiques, Coopération & Opposition Adaptée',
    desc: 'Situations collectives motivantes, arbitrage élève et gestion des classes nombreuses.',
    refs: 'JL-01 à 20',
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
  bgBlueSoft: '#F4F7FF',
  bgBluePale: '#F8FAFF',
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
  arRegular: string;
  arBold: string;
}

function resolveFonts(doc: PDFKit.PDFDocument): FontSet {
  const dejavuDir = '/usr/share/fonts/truetype/dejavu';
  const notoDir = '/usr/share/fonts/truetype/noto';
  const regularPath = path.join(dejavuDir, 'DejaVuSans.ttf');
  const boldPath = path.join(dejavuDir, 'DejaVuSans-Bold.ttf');
  const monoPath = path.join(dejavuDir, 'DejaVuSansMono.ttf');
  const monoBoldPath = path.join(dejavuDir, 'DejaVuSansMono-Bold.ttf');
  const arRegularPath = path.join(notoDir, 'NotoNaskhArabic-Regular.ttf');
  const arBoldPath = path.join(notoDir, 'NotoNaskhArabic-Bold.ttf');

  const fonts: FontSet = {
    regular: 'Helvetica',
    bold: 'Helvetica-Bold',
    mono: 'Courier',
    monoBold: 'Courier-Bold',
    arRegular: 'Helvetica',
    arBold: 'Helvetica-Bold',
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
  if (fs.existsSync(arRegularPath)) {
    doc.registerFont('NotoNaskh', arRegularPath);
    fonts.arRegular = 'NotoNaskh';
  } else {
    fonts.arRegular = fonts.regular;
  }
  if (fs.existsSync(arBoldPath)) {
    doc.registerFont('NotoNaskh-Bold', arBoldPath);
    fonts.arBold = 'NotoNaskh-Bold';
  } else {
    fonts.arBold = fonts.bold;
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
    .fontSize(6.4)
    .fillColor(COLORS.ink)
    .text(
      'Le Grand Guide EPS : +300 Situations d’Apprentissages · OP 2007/2009 · ProfEPS.ma',
      MARGIN_X,
      FOOTER_Y,
      {
        width: CONTENT_W * 0.66,
        lineBreak: false,
      }
    );

  doc
    .font(fonts.mono)
    .fontSize(6.4)
    .fillColor(COLORS.muted)
    .text(rightLabel, MARGIN_X + CONTENT_W * 0.66, FOOTER_Y, {
      width: CONTENT_W * 0.34,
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
  size = 5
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
      doc.lineWidth(0.9).strokeColor(COLORS.cobalt);
      doc.moveTo(sx(200), sy(14)).lineTo(sx(200), sy(186)).stroke();
      doc.save().dash(3, { space: 3 }).circle(sx(200), sy(100), sw(16)).stroke().restore();
      doc.save().lineWidth(0.9).strokeColor(COLORS.cobalt);
      doc.moveTo(sx(20), sy(56)).arc(sx(20), sy(100), sw(44), -Math.PI / 2, Math.PI / 2, false).closePath().fillAndStroke('#EEF1FF', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor(COLORS.cobalt).moveTo(sx(20), sy(36)).arc(sx(20), sy(100), sw(64), -Math.PI / 2, Math.PI / 2, false).stroke().restore();
      doc.rect(sx(12), sy(84), sw(8), sh(32)).fillAndStroke(COLORS.ink, COLORS.ink);
      doc.moveTo(sx(380), sy(144)).arc(sx(380), sy(100), sw(44), Math.PI / 2, -Math.PI / 2, false).closePath().fillAndStroke('#EEF1FF', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor(COLORS.cobalt).moveTo(sx(380), sy(164)).arc(sx(380), sy(100), sw(64), Math.PI / 2, -Math.PI / 2, false).stroke().restore();
      doc.rect(sx(380), sy(84), sw(8), sh(32)).fillAndStroke(COLORS.ink, COLORS.ink);
      doc.restore();
      break;
    }
    case 'basketball': {
      doc.lineWidth(0.9).roundedRect(sx(20), sy(14), sw(360), sh(172), 2).fillAndStroke('#FFFBF2', COLORS.cobalt);
      doc.moveTo(sx(200), sy(14)).lineTo(sx(200), sy(186)).stroke();
      doc.circle(sx(200), sy(100), sw(22)).stroke();
      doc.rect(sx(20), sy(72), sw(56), sh(56)).fillAndStroke('#FFF3D6', COLORS.cobalt);
      doc.save().dash(3, { space: 3 }).circle(sx(76), sy(100), sw(20)).stroke().restore();
      doc.moveTo(sx(20), sy(32)).lineTo(sx(54), sy(32)).arc(sx(54), sy(100), sw(68), -Math.PI / 2, Math.PI / 2, false).lineTo(sx(20), sy(168)).stroke();
      doc.lineWidth(1.4).circle(sx(30), sy(100), sw(5)).stroke('#D97706');
      doc.lineWidth(0.9).strokeColor(COLORS.cobalt);
      doc.rect(sx(324), sy(72), sw(56), sh(56)).fillAndStroke('#FFF3D6', COLORS.cobalt);
      doc.save().dash(3, { space: 3 }).circle(sx(324), sy(100), sw(20)).stroke().restore();
      doc.moveTo(sx(380), sy(32)).lineTo(sx(346), sy(32)).arc(sx(346), sy(100), sw(68), -Math.PI / 2, Math.PI / 2, true).lineTo(sx(380), sy(168)).stroke();
      doc.lineWidth(1.4).circle(sx(370), sy(100), sw(5)).stroke('#D97706');
      break;
    }
    case 'volleyball': {
      doc.lineWidth(0.9).rect(sx(30), sy(18), sw(340), sh(164)).fillAndStroke('#F4F8FF', COLORS.cobalt);
      doc.save().fillOpacity(0.6).rect(sx(145), sy(18), sw(110), sh(164)).fill('#FFF8E1').restore();
      doc.save().dash(3, { space: 2.5 }).strokeColor(COLORS.cobalt);
      doc.moveTo(sx(145), sy(18)).lineTo(sx(145), sy(182)).stroke();
      doc.moveTo(sx(255), sy(18)).lineTo(sx(255), sy(182)).stroke();
      doc.restore();
      doc.lineWidth(2.2).strokeColor(COLORS.ink).moveTo(sx(200), sy(10)).lineTo(sx(200), sy(190)).stroke();
      doc.save().lineWidth(1).dash(3, { space: 3 }).strokeColor(COLORS.gold).moveTo(sx(200), sy(10)).lineTo(sx(200), sy(190)).stroke().restore();
      break;
    }
    case 'football': {
      doc.lineWidth(0.9).roundedRect(sx(20), sy(14), sw(360), sh(172), 2).fillAndStroke('#F0FDF4', COLORS.emerald);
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
      doc.lineWidth(0.9).rect(sx(20), sy(16), sw(360), sh(168)).fillAndStroke('#ECFDF5', '#065F46');
      doc.rect(sx(20), sy(16), sw(36), sh(168)).fillAndStroke('#D1FAE5', '#065F46');
      doc.rect(sx(344), sy(16), sw(36), sh(168)).fillAndStroke('#D1FAE5', '#065F46');
      doc.lineWidth(1.3).moveTo(sx(56), sy(16)).lineTo(sx(56), sy(184)).stroke();
      doc.moveTo(sx(344), sy(16)).lineTo(sx(344), sy(184)).stroke();
      doc.lineWidth(0.9).moveTo(sx(200), sy(16)).lineTo(sx(200), sy(184)).stroke();
      doc.save().dash(3, { space: 3 });
      doc.moveTo(sx(120), sy(16)).lineTo(sx(120), sy(184)).stroke();
      doc.moveTo(sx(280), sy(16)).lineTo(sx(280), sy(184)).stroke();
      doc.restore();
      break;
    }
    case 'badminton': {
      doc.lineWidth(0.9).rect(sx(32), sy(18), sw(336), sh(164)).fillAndStroke('#ECFEFF', '#0E7490');
      doc.moveTo(sx(32), sy(34)).lineTo(sx(368), sy(34)).stroke();
      doc.moveTo(sx(32), sy(166)).lineTo(sx(368), sy(166)).stroke();
      doc.moveTo(sx(56), sy(18)).lineTo(sx(56), sy(182)).stroke();
      doc.moveTo(sx(344), sy(18)).lineTo(sx(344), sy(182)).stroke();
      doc.moveTo(sx(148), sy(18)).lineTo(sx(148), sy(182)).stroke();
      doc.moveTo(sx(252), sy(18)).lineTo(sx(252), sy(182)).stroke();
      doc.moveTo(sx(32), sy(100)).lineTo(sx(148), sy(100)).stroke();
      doc.moveTo(sx(252), sy(100)).lineTo(sx(368), sy(100)).stroke();
      doc.save().lineWidth(1.8).dash(3, { space: 2.5 }).strokeColor(COLORS.ink).moveTo(sx(200), sy(12)).lineTo(sx(200), sy(188)).stroke().restore();
      break;
    }
    case 'gymnastique': {
      doc.lineWidth(0.9).roundedRect(sx(95), sy(14), sw(210), sh(172), 3).fillAndStroke('#F8FAFC', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor('#94A3B8').rect(sx(108), sy(24), sw(184), sh(152)).stroke().restore();
      doc.save().dash(3, { space: 3 }).strokeColor('#CBD5E1').moveTo(sx(108), sy(176)).lineTo(sx(292), sy(24)).stroke().restore();
      doc.strokeColor('#E2E8F0').moveTo(sx(108), sy(100)).lineTo(sx(292), sy(100)).stroke();
      doc.save().dash(2.5, { space: 2.5 }).strokeColor('#CBD5E1').roundedRect(sx(87), sy(6), sw(226), sh(188), 4).stroke().restore();
      break;
    }
    case 'vitesse':
    case 'relais': {
      doc.lineWidth(0.9).roundedRect(sx(20), sy(22), sw(360), sh(156), 3).fillAndStroke('#FFF7ED', COLORS.amber);
      for (const ly of [48, 74, 100, 126, 152]) {
        doc.moveTo(sx(20), sy(ly)).lineTo(sx(380), sy(ly)).stroke();
      }
      doc.lineWidth(1.5).strokeColor(COLORS.ink).moveTo(sx(48), sy(22)).lineTo(sx(48), sy(178)).stroke();
      doc.save().lineWidth(1.5).dash(3, { space: 2.5 }).strokeColor(COLORS.redBright).moveTo(sx(354), sy(22)).lineTo(sx(354), sy(178)).stroke().restore();
      if (court === 'relais') {
        doc.save().fillOpacity(0.18).rect(sx(170), sy(22), sw(90), sh(156)).fill(COLORS.gold).restore();
        doc.save().dash(3, { space: 2.5 }).strokeColor('#D97706').rect(sx(170), sy(22), sw(90), sh(156)).stroke().restore();
        doc.font(fonts.bold).fontSize(5).fillColor('#92400E').text('ZONE 20m', sx(170), sy(11), {
          width: sw(90),
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'duree': {
      doc.lineWidth(0.9).roundedRect(sx(24), sy(16), sw(352), sh(168), sw(70)).fillAndStroke('#FFF7ED', COLORS.amber);
      doc.roundedRect(sx(44), sy(36), sw(312), sh(128), sw(52)).fillAndStroke('#ECFDF5', COLORS.emeraldBright);
      doc.save().dash(4, { space: 3 }).strokeColor('#F59E0B').roundedRect(sx(34), sy(26), sw(332), sh(148), sw(61)).stroke().restore();
      doc.lineWidth(1.3).strokeColor(COLORS.ink).moveTo(sx(200), sy(16)).lineTo(sx(200), sy(36)).stroke();
      doc.moveTo(sx(200), sy(164)).lineTo(sx(200), sy(184)).stroke();
      break;
    }
    case 'longueur': {
      doc.lineWidth(0.9).rect(sx(18), sy(68), sw(214), sh(64)).fillAndStroke('#FFF7ED', COLORS.amber);
      doc.save().dash(3, { space: 3 }).strokeOpacity(0.6);
      doc.moveTo(sx(18), sy(84)).lineTo(sx(232), sy(84)).stroke();
      doc.moveTo(sx(18), sy(116)).lineTo(sx(232), sy(116)).stroke();
      doc.restore();
      doc.lineWidth(1.2).rect(sx(232), sy(68), sw(12), sh(64)).fillAndStroke(COLORS.white, COLORS.ink);
      doc.rect(sx(244), sy(68), sw(4), sh(64)).fill(COLORS.redBright);
      doc.lineWidth(1.1).roundedRect(sx(256), sy(42), sw(126), sh(116), 3).fillAndStroke('#FEF3C7', '#D97706');
      doc.font(fonts.bold).fontSize(5).fillColor('#92400E').text('FOSSE SABLE', sx(256), sy(31), {
        width: sw(126),
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'hauteur': {
      doc.lineWidth(0.9).roundedRect(sx(18), sy(14), sw(364), sh(172), 3).fillAndStroke('#F8FAFC', COLORS.cobalt);
      doc.save().dash(4, { space: 3 }).strokeColor('#94A3B8').moveTo(sx(60), sy(170)).quadraticCurveTo(sx(190), sy(160), sx(226), sy(95)).stroke().restore();
      doc.lineWidth(1.8).strokeColor(COLORS.redBright).moveTo(sx(242), sy(48)).lineTo(sx(242), sy(152)).stroke();
      doc.circle(sx(242), sy(48), sw(3.5)).fill(COLORS.ink);
      doc.circle(sx(242), sy(152), sw(3.5)).fill(COLORS.ink);
      doc.lineWidth(1.2).roundedRect(sx(250), sy(34), sw(110), sh(132), 4).fillAndStroke('#DBEAFE', '#2563EB');
      doc.font(fonts.bold).fontSize(5.5).fillColor('#1E40AF').text('TAPIS', sx(250), sy(96), {
        width: sw(110),
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'poids': {
      doc.lineWidth(0.9).roundedRect(sx(18), sy(14), sw(364), sh(172), 3).fillAndStroke('#F8FAFC', COLORS.cobalt);
      doc.lineWidth(1.2).circle(sx(74), sy(100), sw(32)).fillAndStroke('#E2E8F0', COLORS.ink);
      doc.lineWidth(2).strokeColor(COLORS.redBright).moveTo(sx(102), sy(82)).arc(sx(74), sy(100), sw(32), -0.6, 0.6, false).stroke();
      doc.save().fillOpacity(0.55).polygon([sx(74), sy(100)], [sx(374), sy(20)], [sx(374), sy(180)]).fillAndStroke('#FEF3C7', '#D97706').restore();
      doc.save().lineWidth(0.9).dash(3, { space: 2.5 }).strokeColor('#D97706');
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
      doc.lineWidth(0.9).roundedRect(sx(20), sy(14), sw(360), sh(172), 4).fillAndStroke(bg, COLORS.cobalt);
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
  sy: (y: number) => number,
  headSize = 4.6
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
    doc.lineWidth(1.3).strokeColor(COLORS.cobalt).moveTo(x1, y1);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const prevT = (i - 0.5) / steps;
      const amp = i % 2 === 0 ? 3 : -3;
      const cx = x1 + dx * prevT + nx * amp;
      const cy = y1 + dy * prevT + ny * amp;
      const px = x1 + dx * t;
      const py = y1 + dy * t;
      doc.quadraticCurveTo(cx, cy, px, py);
    }
    doc.stroke();
    drawArrowhead(doc, x1, y1, x2, y2, COLORS.cobalt, headSize);
  } else if (arrow.type === 'pass') {
    doc.lineWidth(1.4).dash(3.5, { space: 2 }).strokeColor('#D97706').moveTo(x1, y1).lineTo(x2, y2).stroke();
    doc.undash();
    drawArrowhead(doc, x1, y1, x2, y2, '#D97706', headSize);
  } else if (arrow.type === 'shot') {
    doc.lineWidth(1.6).dash(4.5, { space: 1.8 }).strokeColor(COLORS.redBright).moveTo(x1, y1).lineTo(x2, y2).stroke();
    doc.undash();
    drawArrowhead(doc, x1, y1, x2, y2, COLORS.redBright, headSize + 0.5);
  } else {
    doc.lineWidth(1.35).strokeColor(COLORS.ink).moveTo(x1, y1).lineTo(x2, y2).stroke();
    drawArrowhead(doc, x1, y1, x2, y2, COLORS.ink, headSize);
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
  const r = 9.2 * scale;
  doc.save();
  switch (actor.role) {
    case 'attacker': {
      doc.lineWidth(1).circle(cx, cy, r).fillAndStroke(COLORS.cobalt, COLORS.white);
      doc.font(fonts.bold).fontSize(7.4 * scale).fillColor(COLORS.white).text(actor.label || 'A', cx - r, cy - 3.6 * scale, {
        width: r * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'defender': {
      doc.lineWidth(1).polygon([cx, cy - 10 * scale], [cx + 9 * scale, cy + 7 * scale], [cx - 9 * scale, cy + 7 * scale]).fillAndStroke(COLORS.redBright, COLORS.white);
      doc.font(fonts.bold).fontSize(6.6 * scale).fillColor(COLORS.white).text(actor.label || 'D', cx - r, cy - 0.8 * scale, {
        width: r * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'passer': {
      const s = 8 * scale;
      doc.lineWidth(0.9).roundedRect(cx - s, cy - s, s * 2, s * 2, 1.8).fillAndStroke(COLORS.gold, COLORS.ink);
      doc.font(fonts.bold).fontSize(7 * scale).fillColor(COLORS.ink).text(actor.label || 'P', cx - s, cy - 3.5 * scale, {
        width: s * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'gk': {
      doc.lineWidth(1.2).circle(cx, cy, r).fillAndStroke(COLORS.ink, COLORS.gold);
      doc.font(fonts.bold).fontSize(7 * scale).fillColor(COLORS.gold).text(actor.label || 'G', cx - r, cy - 3.5 * scale, {
        width: r * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'coach': {
      const d = 9 * scale;
      doc.lineWidth(0.9).polygon([cx, cy - d], [cx + d, cy], [cx, cy + d], [cx - d, cy]).fillAndStroke(COLORS.emeraldBright, COLORS.white);
      doc.font(fonts.bold).fontSize(6.6 * scale).fillColor(COLORS.white).text(actor.label || 'C', cx - d, cy - 3.2 * scale, {
        width: d * 2,
        align: 'center',
        lineBreak: false,
      });
      break;
    }
    case 'cone': {
      doc.lineWidth(0.7).polygon([cx, cy - 6 * scale], [cx + 6 * scale, cy + 5 * scale], [cx - 6 * scale, cy + 5 * scale]).fillAndStroke('#F59E0B', '#92400E');
      if (actor.label) {
        doc.font(fonts.bold).fontSize(6.2 * scale).fillColor('#78350F').text(actor.label, cx - 22, cy + 6.5 * scale, {
          width: 44,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'hurdle': {
      doc.lineWidth(0.7).rect(cx - 2 * scale, cy - 11.5 * scale, 4 * scale, 23 * scale).fillAndStroke(COLORS.redBright, '#7F1D1D');
      if (actor.label) {
        doc.font(fonts.bold).fontSize(6.2 * scale).fillColor('#7F1D1D').text(actor.label, cx - 22, cy + 12.5 * scale, {
          width: 44,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'target': {
      doc.lineWidth(1.3).circle(cx, cy, 8 * scale).stroke(COLORS.redBright);
      doc.circle(cx, cy, 3.2 * scale).fill(COLORS.redBright);
      if (actor.label) {
        doc.font(fonts.bold).fontSize(6.2 * scale).fillColor('#991B1B').text(actor.label, cx - 22, cy + 9.5 * scale, {
          width: 44,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'mat': {
      doc.lineWidth(0.9).roundedRect(cx - 14.5 * scale, cy - 8.5 * scale, 29 * scale, 17 * scale, 2).fillAndStroke('#C7D2FE', COLORS.cobalt);
      if (actor.label) {
        doc.font(fonts.bold).fontSize(5.5 * scale).fillColor('#1E3A8A').text(actor.label, cx - 14.5 * scale, cy - 2.8 * scale, {
          width: 29 * scale,
          align: 'center',
          lineBreak: false,
        });
      }
      break;
    }
    case 'ball': {
      doc.lineWidth(0.9).circle(cx, cy, 4.6 * scale).fillAndStroke(COLORS.gold, COLORS.ink);
      break;
    }
  }
  doc.restore();
}

function drawCourtCanvasBox(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  court: CourtType,
  actors: DiagramActor[],
  arrows: DiagramArrow[],
  zones: DiagramZone[] | undefined,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number
) {
  const courtW = Math.min(boxW, boxH * 2);
  const courtH = courtW / 2;
  const ox = boxX + (boxW - courtW) / 2;
  const oy = boxY + (boxH - courtH) / 2;
  const sx = (vx: number) => ox + (vx / 400) * courtW;
  const sy = (vy: number) => oy + (vy / 200) * courtH;
  const sw = (vw: number) => (vw / 400) * courtW;
  const sh = (vh: number) => (vh / 200) * courtH;
  const actorScale = Math.min(0.95, Math.max(0.55, courtW / 280));

  drawCourtBackgroundPDF(doc, fonts, court, sx, sy, sw, sh);

  const zonePalette: Record<string, { fill: string; stroke: string }> = {
    blue: { fill: '#DBEAFE', stroke: COLORS.cobalt },
    amber: { fill: '#FEF3C7', stroke: '#D97706' },
    rose: { fill: '#FFE4E6', stroke: '#E11D48' },
    emerald: { fill: '#D1FAE5', stroke: COLORS.emeraldBright },
  };

  for (const z of zones || []) {
    const pal = zonePalette[z.tone || 'amber'];
    doc.save();
    doc.fillOpacity(0.42).roundedRect(sx(z.x), sy(z.y), sw(z.w), sh(z.h), 2).fill(pal.fill);
    doc
      .fillOpacity(1)
      .lineWidth(0.75)
      .dash(2.5, { space: 2 })
      .strokeColor(pal.stroke)
      .roundedRect(sx(z.x), sy(z.y), sw(z.w), sh(z.h), 2)
      .stroke();
    doc.undash();
    if (z.label) {
      doc.font(fonts.bold).fontSize(5.4).fillColor(COLORS.ink).text(z.label, sx(z.x), sy(z.y) + 2, {
        width: sw(z.w),
        align: 'center',
        lineBreak: false,
      });
    }
    doc.restore();
  }

  for (const arrow of arrows) {
    drawArrowPDF(doc, arrow, sx, sy, 4.2);
  }
  for (const actor of actors) {
    drawActorPDF(doc, fonts, actor, sx, sy, actorScale);
  }
}

function drawThreeStepDiagramPDF(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  spec: ResolvedSituationSheet['diagram'],
  x: number,
  y: number,
  w: number,
  h: number
) {
  const pad = 7;
  const headerStripH = 20;
  const legendH = 13;

  doc.save().lineWidth(0.9).roundedRect(x, y, w, h, 4).fillAndStroke(COLORS.white, COLORS.border).restore();

  // Top caption + dimensions/timing badge (auto-scale caption fontSize so it stays 1 line crisp)
  const maxCapW = w - 216;
  let capFs = 7.2;
  while (capFs > 5.8 && doc.font(fonts.bold).fontSize(capFs).widthOfString(spec.caption) > maxCapW) {
    capFs -= 0.3;
  }
  doc.font(fonts.bold).fontSize(capFs).fillColor(COLORS.ink).text(spec.caption, x + pad, y + 6 + (7.2 - capFs) * 0.4, {
    width: maxCapW,
    height: 11,
    ellipsis: true,
    lineBreak: false,
  });

  if (spec.dimensionsLabel) {
    const cleanBadge = spec.dimensionsLabel.replace(/⏱\s*/g, '');
    const badgeW = 196;
    const badgeX = x + w - pad - badgeW;
    doc.roundedRect(badgeX, y + 3.5, badgeW, 13.5, 2.5).fillAndStroke(COLORS.bgBlueSoft, '#DBEAFE');
    doc.font(fonts.monoBold).fontSize(5.8).fillColor(COLORS.cobalt).text(cleanBadge, badgeX + 3, y + 7.2, {
      width: badgeW - 6,
      align: 'center',
      lineBreak: false,
    });
  }

  doc
    .save()
    .moveTo(x + pad, y + headerStripH)
    .lineTo(x + w - pad, y + headerStripH)
    .lineWidth(0.5)
    .strokeColor(COLORS.borderLight)
    .stroke()
    .restore();

  // 3 horizontal step vignettes
  const innerY = y + headerStripH + 5;
  const innerH = h - headerStripH - legendH - 10;
  const gap = 6;
  const cardW = (w - pad * 2 - gap * 2) / 3;

  spec.steps.forEach((step, idx) => {
    const cx = x + pad + idx * (cardW + gap);
    doc.save().lineWidth(0.7).roundedRect(cx, innerY, cardW, innerH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight).restore();

    // Badge + step title
    doc.roundedRect(cx + 5, innerY + 5, 34, 11.5, 2).fill(COLORS.ink);
    doc.font(fonts.monoBold).fontSize(6).fillColor(COLORS.white).text(`Étape ${step.stepNumber}`, cx + 5, innerY + 7.6, {
      width: 34,
      align: 'center',
      lineBreak: false,
    });

    const cleanTitle = step.title.replace(/^\d+\.\s*/, '');
    doc.font(fonts.bold).fontSize(7).fillColor(COLORS.ink).text(cleanTitle, cx + 43, innerY + 7, {
      width: cardW - 48,
      lineBreak: false,
    });

    // Reserve text space at bottom and hug the 2:1 court ratio without excess vertical white gaps
    const summaryH = Math.max(28, doc.font(fonts.regular).fontSize(6.7).heightOfString(step.summary, { width: cardW - 10 }) + 4);
    const canvasTop = innerY + 20;
    const availCanvasH = Math.max(60, innerH - 22 - summaryH - 8);
    const idealCourtBoxH = Math.ceil((cardW - 12) / 2) + 10; // 2:1 court + padding
    const canvasH = Math.min(availCanvasH, idealCourtBoxH);

    doc.save().lineWidth(0.5).roundedRect(cx + 5, canvasTop, cardW - 10, canvasH, 2.5).fillAndStroke(COLORS.white, COLORS.borderLight).restore();

    drawCourtCanvasBox(
      doc,
      fonts,
      spec.court,
      step.actors,
      step.arrows,
      step.zones ?? spec.zones,
      cx + 6,
      canvasTop + 2,
      cardW - 12,
      canvasH - 4
    );

    const summaryGap = Math.max(5, (availCanvasH - canvasH) / 2 + 4);
    doc.font(fonts.regular).fontSize(6.7).fillColor('#1E293B').text(step.summary, cx + 5, canvasTop + canvasH + summaryGap, {
      width: cardW - 10,
      lineGap: 1.1,
    });
  });

  // Concise Unified Legend Pointer at bottom (full symbol guide is on Page 2)
  const legY = y + h - legendH;
  doc.save().moveTo(x + pad, legY).lineTo(x + w - pad, legY).lineWidth(0.5).strokeColor(COLORS.borderLight).stroke().restore();
  doc.font(fonts.mono).fontSize(5.9).fillColor(COLORS.muted).text(
    '● Att. · ▲ Déf. · ■ Passeur · G Gardien · ──▶ Course · - -▶ Passe/Tir · ~~~▶ Dribble  |  Légende complète : Page 2 (Mode d’Emploi)',
    x + pad,
    legY + 3.5,
    { width: w - pad * 2, align: 'center', lineBreak: false }
  );
}

function drawCoverPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  doc.rect(0, 0, A4_W, A4_H).fill(COLORS.ink);
  doc.lineWidth(1).roundedRect(MARGIN_X, MARGIN_TOP, CONTENT_W, A4_H - MARGIN_TOP * 2, 6).stroke('#24304F');

  doc.font(fonts.monoBold).fontSize(8.2).fillColor(COLORS.gold).text(
    'PROFEPS.MA · ÉDITION v2.0 — DÉCEMBRE 2026',
    MARGIN_X + 16,
    MARGIN_TOP + 14
  );
  doc.font(fonts.monoBold).fontSize(8.2).fillColor(COLORS.gold).text(
    'OP NOV. 2007 (LYCÉE) · OP AOÛT 2009 (COLLÈGE)',
    MARGIN_X + 16,
    MARGIN_TOP + 14,
    { width: CONTENT_W - 32, align: 'right' }
  );

  // Editorial Collage (Cover Illustration + 3 Tactical Vector Diagram Previews)
  const collageY = MARGIN_TOP + 40;
  const collageH = 382;
  const leftW = 342;
  const rightX = MARGIN_X + 16 + leftW + 10;
  const rightW = CONTENT_W - 32 - leftW - 10;

  const coverImgPath = path.resolve(process.cwd(), 'src/assets/images/cover_sports_editorial_1796295133062.jpg');
  if (fs.existsSync(coverImgPath)) {
    doc.roundedRect(MARGIN_X + 14, collageY - 2, leftW + 4, collageH + 4, 8).lineWidth(1.8).stroke(COLORS.cobalt);
    doc.image(coverImgPath, MARGIN_X + 16, collageY, { fit: [leftW, collageH], align: 'center', valign: 'center' });
  }

  const thumbCards = [
    { label: 'HB-01 · Étoile 5 postes', sit: EBOOK_CHAPTERS[0]?.situations[0] },
    { label: 'BB-01 · Dribble & Appuis', sit: EBOOK_CHAPTERS[1]?.situations[0] },
    { label: 'VB-01 · Triangle Passe', sit: EBOOK_CHAPTERS[2]?.situations[0] },
  ];
  const cardH = (collageH - 16) / 3;
  thumbCards.forEach((item, idx) => {
    const cy = collageY + idx * (cardH + 8);
    doc.roundedRect(rightX, cy, rightW, cardH, 5).fillAndStroke('#131E3A', COLORS.cobalt);
    doc.font(fonts.monoBold).fontSize(7.2).fillColor(COLORS.gold).text(item.label, rightX + 6, cy + 5, {
      width: rightW - 12,
      lineBreak: false,
    });
    if (item.sit) {
      doc.roundedRect(rightX + 5, cy + 17, rightW - 10, cardH - 22, 3).fill(COLORS.white);
      drawCourtCanvasBox(
        doc,
        fonts,
        item.sit.diagram.court,
        item.sit.diagram.actors,
        item.sit.diagram.arrows,
        item.sit.diagram.zones,
        rightX + 7,
        cy + 19,
        rightW - 14,
        cardH - 26
      );
    }
  });

  // Title Block
  doc.font(fonts.monoBold).fontSize(8.8).fillColor('#8FA0FF').text(
    `15 DISCIPLINES (INCL. PPG & JEUX LUDIQUES) · +${TOTAL_SITUATIONS_COUNT} FICHES FR + 300 PAGES ARABE FOSSHA`,
    MARGIN_X + 16,
    collageY + collageH + 18,
    { width: CONTENT_W - 32, align: 'center' }
  );

  doc.font(fonts.bold).fontSize(26).fillColor(COLORS.white).text(
    `Le Grand Guide EPS :\n+${TOTAL_SITUATIONS_COUNT} Situations d’Apprentissages`,
    MARGIN_X + 20,
    collageY + collageH + 38,
    { width: CONTENT_W - 40, align: 'center', lineGap: 3 }
  );

  doc.font(fonts.bold).fontSize(10.3).fillColor(COLORS.gold).text(
    'Sports Collectifs · Athlétisme · Gymnastique · PPG & Jeux Ludiques (FR / Arabe Fossha)',
    MARGIN_X + 8,
    collageY + collageH + 110,
    { width: CONTENT_W - 16, align: 'center' }
  );

  doc.font(fonts.regular).fontSize(9.5).fillColor('#CBD5E1').text(
    'Édition bilingue de 650 pages A4 : chaque fiche pédagogique en français (3 grands blocs aérés, minutage et schéma séquentiel Étape 1 → 2 → 3) est immédiatement suivie de sa page explicative complète en arabe fossha, avec cycles 12 séances et 15 grilles 40 élèves prêtes à imprimer.',
    MARGIN_X + 32,
    collageY + collageH + 132,
    { width: CONTENT_W - 64, align: 'center', lineGap: 2.5 }
  );

  doc.font(fonts.bold).fontSize(9.5).fillColor(COLORS.white).text(
    'Auteur : Abdelkhalek ELBOUDANI · Professeur d’EPS & Fondateur de ProfEPS.ma',
    MARGIN_X + 30,
    collageY + collageH + 204,
    { width: CONTENT_W - 60, align: 'center' }
  );

  const statsY = 724;
  doc.moveTo(MARGIN_X + 24, statsY).lineTo(A4_W - MARGIN_X - 24, statsY).lineWidth(0.8).stroke('#24304F');
  const colW = (CONTENT_W - 48) / 4;
  const stats = [
    { val: '15', lbl: 'APS (INCL. PPG & JEUX)' },
    { val: '300+300', lbl: 'FICHES FR + PAGES AR' },
    { val: '650', lbl: 'PAGES A4 BILINGUES' },
    { val: '15', lbl: 'GRILLES 40 ÉLÈVES' },
  ];
  stats.forEach((st, idx) => {
    const sx = MARGIN_X + 24 + idx * colW;
    doc.font(fonts.monoBold).fontSize(18).fillColor(COLORS.gold).text(st.val, sx, statsY + 14, { width: colW, align: 'center' });
    doc.font(fonts.regular).fontSize(7.2).fillColor('#94A3B8').text(st.lbl, sx, statsY + 40, { width: colW, align: 'center' });
  });
}

async function drawMethodologyPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('PRÉAMBULE MÉTHODOLOGIQUE, AUTEUR & DROITS D’USAGE', MARGIN_X, y);
  y += 12;
  doc.font(fonts.bold).fontSize(18).fillColor(COLORS.ink).text('Mode d’Emploi & Légende Unifiée des Schémas', MARGIN_X, y);
  y += 25;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 12;

  const halfW = (CONTENT_W - 10) / 2;
  const boxH = 104;
  doc.roundedRect(MARGIN_X, y, halfW, boxH, 4).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.cobalt).text('À PROPOS DE L’AUTEUR & ÉDITION PROFEPS.MA', MARGIN_X + 9, y + 8);
  doc.font(fonts.regular).fontSize(8.1).fillColor('#1E293B').text(
    'Abdelkhalek ELBOUDANI — Professeur d’Éducation Physique et Sportive au Maroc et fondateur de ProfEPS.ma (profepsma@gmail.com).\n\nRessource pédagogique indépendante (document non officiel MENPS), conçue en appui pratique des OP Nov. 2007 (Lycée) et OP Août 2009 (Collège).',
    MARGIN_X + 9,
    y + 22,
    { width: halfW - 18, lineGap: 1.5 }
  );

  doc.roundedRect(MARGIN_X + halfW + 10, y, halfW, boxH, 4).fillAndStroke(COLORS.bgAmberSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.emerald).text('LICENCES D’USAGE (INDIVIDUELLE VS ÉTABLISSEMENT)', MARGIN_X + halfW + 19, y + 8);
  doc.font(fonts.regular).fontSize(8.1).fillColor('#1E293B').text(
    '• Licence Individuelle : usage personnel sur ordinateur, tablette et impression papier pour la préparation et l’animation de vos séances.\n• Licence Établissement / Équipe : partage autorisé entre tous les collègues EPS d’un même collège ou lycée.\nRevente ou diffusion publique hors établissement interdite.',
    MARGIN_X + halfW + 19,
    y + 22,
    { width: halfW - 18, lineGap: 1.5 }
  );
  y += boxH + 10;

  // Architecture block
  const archH = 104;
  doc.roundedRect(MARGIN_X, y, CONTENT_W, archH, 4).fillAndStroke(COLORS.white, COLORS.border);
  doc.font(fonts.bold).fontSize(8.3).fillColor(COLORS.ink).text('ARCHITECTURE BILINGUE FR / AR D’UNE SITUATION (3 GRANDS BLOCS + SCHÉMA + PAGE ARABE FOSSHA)', MARGIN_X + 10, y + 8);
  const archItems = [
    ['Bloc 1 · Intention, Timing & Dispositif :', 'Objectif, but élève, durée totale, séries, récupérations, rotations et dispositif terrain.'],
    ['Bloc 2 · Consignes, Variables & Moyens :', 'Consignes d’action, leviers simplifier/complexifier et adaptation aux moyens disponibles.'],
    ['Bloc 3 & Grand Schéma (3 Vignettes) :', 'Critères réunis, 3 niveaux, remédiations et bande horizontale Étape 1 → Étape 2 → Étape 3.'],
    ['Page suivante (Arabe Fossha) :', 'Déroulement détaillé étape par étape, consignes clés, sécurité et rappel visuel 3 étapes en arabe.'],
  ];
  archItems.forEach(([head, body], idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const ix = MARGIN_X + 10 + col * (halfW + 5);
    const iy = y + 24 + row * 37;
    doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.ink).text(head, ix, iy);
    doc.font(fonts.regular).fontSize(7.5).fillColor('#1E293B').text(body, ix, iy + 10, { width: halfW - 14 });
  });
  y += archH + 10;

  // Unified Legend box
  const legH = 124;
  doc.lineWidth(1.4).roundedRect(MARGIN_X, y, CONTENT_W, legH, 5).fillAndStroke(COLORS.bgBlueSoft, COLORS.ink);
  doc.font(fonts.bold).fontSize(8.8).fillColor(COLORS.ink).text('LÉGENDE UNIFIÉE DES SCHÉMAS TACTIQUES (VUE DE DESSUS)', MARGIN_X + 12, y + 9);
  const legendEntries: { role: DiagramActor['role'] | 'arrows'; label: string; glyph: string }[] = [
    { role: 'attacker', label: 'Attaquant / Coureur', glyph: 'A' },
    { role: 'defender', label: 'Défenseur / Chasseur', glyph: 'D' },
    { role: 'passer', label: 'Passeur / Joker / Appui', glyph: 'P' },
    { role: 'gk', label: 'Gardien / Juge', glyph: 'G' },
    { role: 'coach', label: 'Coach / Parade', glyph: 'C' },
    { role: 'arrows', label: 'Course · Passe/Tir · Dribble', glyph: '──▶  - -▶  ~~~▶' },
  ];
  const cellW = (CONTENT_W - 36) / 3;
  for (let i = 0; i < legendEntries.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const lx = MARGIN_X + 12 + col * (cellW + 6);
    const ly = y + 28 + row * 43;
    doc.lineWidth(0.7).roundedRect(lx, ly, cellW, 36, 3).fillAndStroke(COLORS.white, COLORS.borderLight);
    if (legendEntries[i].role === 'arrows') {
      doc.font(fonts.monoBold).fontSize(7.3).fillColor(COLORS.ink).text(legendEntries[i].glyph, lx + 8, ly + 8);
      doc.font(fonts.regular).fontSize(7.6).fillColor(COLORS.ink).text(legendEntries[i].label, lx + 8, ly + 21);
    } else {
      drawActorPDF(
        doc,
        fonts,
        { x: 0, y: 0, role: legendEntries[i].role as DiagramActor['role'], label: legendEntries[i].glyph },
        () => lx + 18,
        () => ly + 18,
        0.9
      );
      doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.ink).text(legendEntries[i].label, lx + 34, ly + 12.5, { width: cellW - 40 });
    }
  }
  y += legH + 12;

  // QR ecosystem section fills remaining height down to footer
  const qrBoxH = FOOTER_Y - 14 - y;
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, CONTENT_W, qrBoxH, 4).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(8.4).fillColor(COLORS.cobalt).text('ÉCOSYSTÈME NUMÉRIQUE PROFEPS.MA (QR CODES & LIENS CLIQUABLES)', MARGIN_X + 12, y + 10);

  const cardH = Math.floor((qrBoxH - 42) / 2);
  for (let i = 0; i < PROFEPS_TOOLS_QR.length; i++) {
    const tool = PROFEPS_TOOLS_QR[i];
    const col = i % 2;
    const row = Math.floor(i / 2);
    const tx = MARGIN_X + 12 + col * (halfW + 4);
    const ty = y + 28 + row * (cardH + 8);
    doc.roundedRect(tx, ty, halfW - 6, cardH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    const qrBuf = await getQrPngBuffer(tool.url);
    doc.image(qrBuf, tx + 7, ty + (cardH - 46) / 2, { width: 46, height: 46 });
    doc.font(fonts.bold).fontSize(7.9).fillColor(COLORS.ink).text(tool.title, tx + 59, ty + 8, { width: halfW - 72 });
    doc.font(fonts.regular).fontSize(7.1).fillColor(COLORS.muted).text(tool.desc, tx + 59, ty + 20, { width: halfW - 72 });
    doc.font(fonts.monoBold).fontSize(6.8).fillColor(COLORS.cobalt).text(tool.shortUrl, tx + 59, ty + cardH - 14, {
      width: halfW - 72,
      underline: true,
      link: tool.url,
    });
  }

  drawFooter(doc, fonts, 'Page 2 / 650 · Préambule & Légende');
}

async function drawBibliographyPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('ANCRAGE INSTITUTIONNEL, SCIENTIFIQUE & RÉGLEMENTAIRE', MARGIN_X, y);
  y += 12;
  doc.font(fonts.bold).fontSize(18).fillColor(COLORS.ink).text('Bibliographie & Référentiels Officiels ProfEPS.ma', MARGIN_X, y);
  y += 26;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 12;

  const box1Items = [
    'Orientations Pédagogiques et Programmes de l’EPS — Enseignement Secondaire Qualifiant (MENPS, Novembre 2007 — Modules d’acquisition et d’adaptation motrice).',
    'Orientations Pédagogiques et Programmes de l’EPS — Enseignement Secondaire Collégial (MENPS, Août 2009 — Compétences méthodologiques, tactiques et motrices).',
    'Loi-Cadre n° 51.17 relative au système d’éducation, de formation et de recherche scientifique (équité, qualité, inclusion et autonomie des apprentissages).',
    'Notes d’orientation et règlements du sport scolaire marocain (MENPS / FRMSS — encadrement, sécurité et organisation des cycles et compétitions scolaires).',
  ];
  const box1H = 166;
  doc.roundedRect(MARGIN_X, y, CONTENT_W, box1H, 4).fillAndStroke(COLORS.bgCream, COLORS.border);
  doc.font(fonts.bold).fontSize(9).fillColor(COLORS.cobalt).text('1. TEXTES OFFICIELS & CADRE INSTITUTIONNEL MAROCAIN (EPS & SPORT SCOLAIRE)', MARGIN_X + 12, y + 10);
  let by = y + 28;
  for (const item of box1Items) {
    doc.font(fonts.regular).fontSize(8.3).fillColor('#1E293B').text(`•  ${item}`, MARGIN_X + 12, by, { width: CONTENT_W - 24, lineGap: 1.6 });
    by += doc.heightOfString(`•  ${item}`, { width: CONTENT_W - 24, lineGap: 1.6 }) + 6;
  }
  y += box1H + 12;

  const box2Items = [
    'Pierre Parlebas — Jeux, sports et sociétés : Lexique de praxiologie motrice (Éditions INSEP, Paris, 1999).',
    'Claude Bayer — L’enseignement des jeux sportifs collectifs (Éditions Vigot, Paris, 1995 — Principes opérationnels d’attaque et de défense).',
    'Jean-Pierre Famose — Apprentissage moteur et difficulté de la tâche (Éditions INSEP, Paris, 1990 — Aménagement du milieu et variables didactiques).',
    'D. Bunker & R. Thorpe — A Model for the Teaching of Games in Secondary Schools (Bulletin of Physical Education, 1982 — Approche TGfU).',
    'L. Léger & R. Boucher — An indirect continuous running multistage field test (CJASS, 1980) & G. Cazorla — Protocole VAMEVAL (AREAPS, 1990).',
    'J. Daniels — Daniels’ Running Formula (Human Kinetics, 2014) · M. Buchheit & P. Laursen — HIIT & ASR (Sports Medicine, 2013) · C. Foster et al. (JSCR, 2001) · M. Karvonen et al. (Ann. Med. Exp. Biol. Fenn., 1957).',
  ];
  const box2H = 228;
  doc.roundedRect(MARGIN_X, y, CONTENT_W, box2H, 4).fillAndStroke(COLORS.white, COLORS.border);
  doc.font(fonts.bold).fontSize(9).fillColor(COLORS.emerald).text('2. DIDACTIQUE DES APS, APPRENTISSAGE MOTEUR & PHYSIOLOGIE DE L’EFFORT', MARGIN_X + 12, y + 10);
  by = y + 28;
  for (const item of box2Items) {
    doc.font(fonts.regular).fontSize(8.2).fillColor('#1E293B').text(`•  ${item}`, MARGIN_X + 12, by, { width: CONTENT_W - 24, lineGap: 1.5 });
    by += doc.heightOfString(`•  ${item}`, { width: CONTENT_W - 24, lineGap: 1.5 }) + 6;
  }
  y += box2H + 12;

  const box3H = 110;
  doc.roundedRect(MARGIN_X, y, CONTENT_W, box3H, 4).fillAndStroke(COLORS.bgAmberSoft, COLORS.border);
  doc.font(fonts.bold).fontSize(9).fillColor(COLORS.amber).text('3. FÉDÉRATIONS INTERNATIONALES & RÈGLEMENTS SPORTIFS DE RÉFÉRENCE', MARGIN_X + 12, y + 10);
  doc.font(fonts.regular).fontSize(8.5).fillColor('#1E293B').text(
    'Règlements techniques adaptés au contexte scolaire d’après les publications officielles : IHF (Handball), FIBA (Basketball), FIVB (Volleyball), IFAB / FIFA (Football), World Rugby (Rugby Tag scolaire sans plaquage), BWF (Badminton — hauteur de service 1,15 m, couloirs 5,18 m en simple et 6,10 m en double), FIG (Gymnastique au sol) et World Athletics (Courses, Relais, Sauts et Lancers).',
    MARGIN_X + 12,
    y + 28,
    { width: CONTENT_W - 24, lineGap: 2.5 }
  );
  y += box3H + 14;

  const bannerH = FOOTER_Y - 14 - y;
  doc.roundedRect(MARGIN_X, y, CONTENT_W, bannerH, 4).fillAndStroke(COLORS.bgBlueSoft, '#DBEAFE');
  const qrBuf = await getQrPngBuffer('https://profeps.ma/bibliotheque-numerique-eps.html');
  doc.image(qrBuf, A4_W - MARGIN_X - 66, y + (bannerH - 54) / 2, { width: 54, height: 54 });
  doc.font(fonts.bold).fontSize(9.5).fillColor(COLORS.ink).text('Bibliothèque Numérique & Référentiels en Ligne ProfEPS.ma', MARGIN_X + 14, y + 16, {
    width: CONTENT_W - 92,
  });
  doc.font(fonts.regular).fontSize(8.2).fillColor(COLORS.muted).text(
    'Retrouvez les textes officiels, articles didactiques et synthèses CRMEF directement sur ProfEPS.ma :',
    MARGIN_X + 14,
    y + 33,
    { width: CONTENT_W - 92 }
  );
  doc.font(fonts.monoBold).fontSize(8.2).fillColor(COLORS.cobalt).text(
    'profeps.ma/a-propos.html',
    MARGIN_X + 14,
    y + 52,
    { underline: true, link: 'https://profeps.ma/a-propos.html' }
  );
  doc.font(fonts.monoBold).fontSize(8.2).fillColor(COLORS.cobalt).text(
    'profeps.ma/bibliotheque-numerique-eps.html',
    MARGIN_X + 190,
    y + 52,
    { underline: true, link: 'https://profeps.ma/bibliotheque-numerique-eps.html' }
  );

  drawFooter(doc, fonts, 'Page 3 / 650 · Bibliographie');
}

function drawTocPage(doc: PDFKit.PDFDocument, fonts: FontSet, enableInternalLinks: boolean) {
  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('INDEX INTÉGRAL DE L’OUVRAGE (650 PAGES A4 · BILINGUE FRANÇAIS / ARABE FOSSHA)', MARGIN_X, y);
  y += 12;
  doc.font(fonts.bold).fontSize(14.6).fillColor(COLORS.ink).text(`Sommaire Général (+${TOTAL_SITUATIONS_COUNT} Situations FR + AR)`, MARGIN_X, y, {
    width: CONTENT_W - 135,
    lineBreak: false,
  });
  doc.font(fonts.monoBold).fontSize(8.2).fillColor(COLORS.muted).text('Pages liminaires : p. 1–4', MARGIN_X + CONTENT_W - 132, y + 4, {
    width: 132,
    align: 'right',
    lineBreak: false,
  });
  y += 24;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 10;

  const headerH = 21;
  const rowH = 38;
  const colN = 26;
  const colDisp = 148;
  const colFiches = 56;
  const colPage = 66;
  const colThemes = CONTENT_W - colN - colDisp - colFiches - colPage;

  doc.rect(MARGIN_X, y, CONTENT_W, headerH).fill(COLORS.ink);
  doc.font(fonts.monoBold).fontSize(7.8).fillColor(COLORS.white);
  doc.text('N°', MARGIN_X + 6, y + 6.5);
  doc.text('Discipline (APS)', MARGIN_X + colN + 5, y + 6.5);
  doc.text('4 Thèmes Techniques (20 FR + 20 Pages AR)', MARGIN_X + colN + colDisp + 5, y + 6.5);
  doc.text('Fiches', MARGIN_X + CONTENT_W - colFiches - colPage, y + 6.5, { width: colFiches - 4, align: 'right' });
  doc.text('Pages', MARGIN_X + CONTENT_W - colPage, y + 6.5, { width: colPage - 6, align: 'right' });
  y += headerH;

  EBOOK_CHAPTERS.forEach((chap, idx) => {
    const startPage = 5 + idx * 42;
    const endPage = startPage + 41;
    const bg = idx % 2 === 0 ? COLORS.white : COLORS.bgCream;
    doc.rect(MARGIN_X, y, CONTENT_W, rowH).fillAndStroke(bg, COLORS.borderLight);

    doc.font(fonts.monoBold).fontSize(8.5).fillColor(COLORS.cobalt).text(String(chap.order).padStart(2, '0'), MARGIN_X + 6, y + 13);
    const nameH = doc.font(fonts.bold).fontSize(7.8).heightOfString(chap.name, { width: colDisp - 10 });
    doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.ink).text(chap.name, MARGIN_X + colN + 5, y + 5.5, { width: colDisp - 10 });
    doc.font(fonts.regular).fontSize(6.7).fillColor(COLORS.muted).text(chap.category, MARGIN_X + colN + 5, y + 5.5 + nameH + 1.5, { width: colDisp - 10 });

    doc.font(fonts.regular).fontSize(7.0).fillColor('#1E293B').text(chap.themes.join(' · '), MARGIN_X + colN + colDisp + 5, y + 7, {
      width: colThemes - 10,
      lineGap: 1.2,
    });
    doc.font(fonts.mono).fontSize(7.2).fillColor(COLORS.ink).text(`${chap.shortCode}-01→20`, MARGIN_X + CONTENT_W - colFiches - colPage, y + 13, {
      width: colFiches - 4,
      align: 'right',
    });
    doc.font(fonts.monoBold).fontSize(7.4).fillColor(COLORS.cobalt).text(`p. ${startPage}–${endPage}`, MARGIN_X + CONTENT_W - colPage, y + 13, {
      width: colPage - 6,
      align: 'right',
      lineBreak: false,
    });

    if (enableInternalLinks) {
      doc.goTo(MARGIN_X, y, CONTENT_W, rowH, `chap_${chap.id}`);
    }
    y += rowH;
  });

  // Index Thématique row
  const annexH = 30;
  doc.rect(MARGIN_X, y, CONTENT_W, annexH).fillAndStroke(COLORS.bgBlueSoft, COLORS.ink);
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.cobalt).text('IDX', MARGIN_X + 6, y + 10);
  doc.font(fonts.bold).fontSize(8.1).fillColor(COLORS.ink).text('Index Thématique Transversal (Accès rapide par compétence motrice)', MARGIN_X + colN + 5, y + 10, {
    width: colDisp + colThemes - 10,
  });
  doc.font(fonts.mono).fontSize(7.3).fillColor(COLORS.muted).text('15 APS', MARGIN_X + CONTENT_W - colFiches - colPage, y + 10, {
    width: colFiches - 4,
    align: 'right',
  });
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.cobalt).text('p. 635', MARGIN_X + CONTENT_W - colPage, y + 10, {
    width: colPage - 6,
    align: 'right',
  });
  if (enableInternalLinks) {
    doc.goTo(MARGIN_X, y, CONTENT_W, annexH, 'index');
  }
  y += annexH;

  // 40-Student Annex Grids row
  doc.rect(MARGIN_X, y, CONTENT_W, annexH).fillAndStroke(COLORS.bgAmberSoft, COLORS.border);
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.amber).text('ANX', MARGIN_X + 6, y + 10);
  doc.font(fonts.bold).fontSize(8.1).fillColor(COLORS.ink).text('Annexes Imprimables : 15 Grilles de Classe Prêtes à Remplir (40 Élèves / APS)', MARGIN_X + colN + 5, y + 10, {
    width: colDisp + colThemes - 10,
  });
  doc.font(fonts.mono).fontSize(7.3).fillColor(COLORS.muted).text('40 lignes', MARGIN_X + CONTENT_W - colFiches - colPage, y + 10, {
    width: colFiches - 4,
    align: 'right',
  });
  doc.font(fonts.monoBold).fontSize(7.3).fillColor(COLORS.amber).text('p. 636–650', MARGIN_X + CONTENT_W - colPage, y + 10, {
    width: colPage - 6,
    align: 'right',
    lineBreak: false,
  });
  if (enableInternalLinks) {
    doc.goTo(MARGIN_X, y, CONTENT_W, annexH, 'cgrid_handball');
  }

  drawFooter(doc, fonts, 'Page 4 / 650 · Sommaire Paginé');
}

async function drawChapterOverviewPage(doc: PDFKit.PDFDocument, fonts: FontSet, chapter: EbookChapter) {
  const chapFmt = String(chapter.order).padStart(2, '0');
  const qrBuf = await getQrPngBuffer(chapter.qrUrl);
  const shortLinkText = chapter.shortUrl || chapter.qrUrl.replace(/^https?:\/\//, '');

  let y = MARGIN_TOP;
  const ovLeftW = CONTENT_W - 252;
  doc.font(fonts.bold).fontSize(8.2).fillColor(COLORS.cobalt).text(`CHAPITRE ${chapFmt} · ${chapter.category.toUpperCase()}`, MARGIN_X, y, { width: ovLeftW });
  const ovNameH = doc.font(fonts.bold).fontSize(18).heightOfString(chapter.name, { width: ovLeftW });
  doc.font(fonts.bold).fontSize(18).fillColor(COLORS.ink).text(chapter.name, MARGIN_X, y + 11, { width: ovLeftW });
  const ovSubText = '20 Situations séquentielles A4 expliquées & schématisées · Cycle 12 Séances';
  const ovSubH = doc.font(fonts.regular).fontSize(7.5).heightOfString(ovSubText, { width: ovLeftW });
  doc.font(fonts.regular).fontSize(7.5).fillColor(COLORS.muted).text(
    ovSubText,
    MARGIN_X,
    y + 11 + ovNameH + 2,
    { width: ovLeftW }
  );

  doc.image(qrBuf, A4_W - MARGIN_X - 44, y, { width: 44, height: 44 });
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.ink).text(`Code ${chapter.shortCode}`, A4_W - MARGIN_X - 246, y + 2, {
    width: 196,
    align: 'right',
  });
  doc.font(fonts.regular).fontSize(6.9).fillColor(COLORS.muted).text(chapter.qrLabel, A4_W - MARGIN_X - 246, y + 14, {
    width: 196,
    align: 'right',
    lineBreak: false,
  });
  doc.font(fonts.monoBold).fontSize(5.5).fillColor(COLORS.cobalt).text(shortLinkText, A4_W - MARGIN_X - 246, y + 27, {
    width: 196,
    align: 'right',
    underline: true,
    link: chapter.qrUrl,
    lineBreak: false,
  });

  y += Math.max(11 + ovNameH + 2 + ovSubH + 6, 54);
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 9;

  // 4 Themes Summary
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.cobalt).text('STRUCTURE DES 20 FICHES PAR THÈMES TECHNIQUES', MARGIN_X, y);
  y += 11;
  const themeW = (CONTENT_W - 18) / 4;
  const themeH = 42;
  chapter.themes.forEach((t, idx) => {
    const tx = MARGIN_X + idx * (themeW + 6);
    doc.roundedRect(tx, y, themeW, themeH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    doc.font(fonts.monoBold).fontSize(7.2).fillColor(COLORS.cobalt).text(
      `Fiches ${chapter.shortCode}-${String(idx * 5 + 1).padStart(2, '0')}→${String((idx + 1) * 5).padStart(2, '0')}`,
      tx + 7,
      y + 5
    );
    doc.font(fonts.bold).fontSize(7.6).fillColor(COLORS.ink).text(t, tx + 7, y + 16, { width: themeW - 14 });
  });
  y += themeH + 10;

  // Rules & Dimensions | Warmups
  const halfW = (CONTENT_W - 10) / 2;
  const rulesTextH = chapter.overview.rules.reduce(
    (sum, r) => sum + doc.font(fonts.regular).fontSize(7.4).heightOfString(`• ${r}`, { width: halfW - 18 }) + 3,
    0
  );
  const dimH = doc.font(fonts.bold).fontSize(7.4).heightOfString(chapter.overview.dimensions, { width: halfW - 24 }) + 9;
  const warmH = chapter.overview.warmups.reduce(
    (sum, w, i) => sum + doc.font(fonts.regular).fontSize(7.4).heightOfString(`0${i + 1}. ${w}`, { width: halfW - 18 }) + 4,
    0
  );
  const midH = Math.max(24 + dimH + rulesTextH + 8, 24 + warmH + 8, 122);

  doc.roundedRect(MARGIN_X, y, halfW, midH, 4).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(7.9).fillColor(COLORS.ink).text('RÈGLEMENT ESSENTIEL & DIMENSIONS', MARGIN_X + 8, y + 7);
  doc.roundedRect(MARGIN_X + 8, y + 19, halfW - 16, dimH, 3).fillAndStroke(COLORS.bgBluePale, COLORS.border);
  doc.font(fonts.bold).fontSize(7.3).fillColor(COLORS.cobalt).text(chapter.overview.dimensions, MARGIN_X + 13, y + 23.5, { width: halfW - 26 });
  let ry = y + 19 + dimH + 5;
  for (const r of chapter.overview.rules) {
    doc.font(fonts.regular).fontSize(7.4).fillColor('#1E293B').text(`• ${r}`, MARGIN_X + 8, ry, { width: halfW - 16 });
    ry += doc.heightOfString(`• ${r}`, { width: halfW - 16 }) + 3;
  }

  doc.roundedRect(MARGIN_X + halfW + 10, y, halfW, midH, 4).fillAndStroke(COLORS.bgAmberSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(7.9).fillColor(COLORS.amber).text('ROUTINES D’ÉCHAUFFEMENT SPÉCIFIQUE', MARGIN_X + halfW + 18, y + 7);
  let wy = y + 20;
  chapter.overview.warmups.forEach((w, idx) => {
    const str = `0${idx + 1}. ${w}`;
    doc.font(fonts.regular).fontSize(7.4).fillColor(COLORS.ink).text(str, MARGIN_X + halfW + 18, wy, { width: halfW - 16 });
    wy += doc.heightOfString(str, { width: halfW - 16 }) + 4;
  });
  y += midH + 10;

  // 12-Session Cycle Plan Matrix (Séance | Phase | Objectif | Fiches à mobiliser)
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.ink).text('MATRICE CYCLE D’APPRENTISSAGE (12 SÉANCES) & FICHES À MOBILISER', MARGIN_X, y);
  y += 11;

  const availH = FOOTER_Y - 12 - y;
  const headerH = 19;
  const rowH = Math.floor((availH - headerH) / 12);

  const c1 = 36;
  const c2 = 68;
  const c4 = 118;
  const c3 = CONTENT_W - c1 - c2 - c4;

  doc.rect(MARGIN_X, y, CONTENT_W, headerH).fill(COLORS.ink);
  doc.font(fonts.monoBold).fontSize(7.5).fillColor(COLORS.white).text('Séance', MARGIN_X + 6, y + 5.5);
  doc.font(fonts.bold).fontSize(7.5).fillColor(COLORS.white).text('Phase', MARGIN_X + c1 + 4, y + 5.5);
  doc.font(fonts.bold).fontSize(7.5).fillColor(COLORS.white).text('Objectif & Dominante Pédagogique', MARGIN_X + c1 + c2 + 4, y + 5.5);
  doc.font(fonts.monoBold).fontSize(7.5).fillColor(COLORS.white).text('Fiches à mobiliser', MARGIN_X + CONTENT_W - c4, y + 5.5, {
    width: c4 - 6,
    align: 'right',
  });
  y += headerH;

  chapter.overview.cyclePlan.forEach((row, idx) => {
    const bg = idx % 2 === 0 ? COLORS.white : COLORS.bgCream;
    doc.rect(MARGIN_X, y, CONTENT_W, rowH).fillAndStroke(bg, COLORS.borderLight);
    const phaseLabel = row.phase || (row.session === 1 ? 'Diagnostic' : row.session >= 12 ? 'Évaluation' : 'Apprentissage');
    const sheetsLabel = row.sheets?.join(' / ') || `${chapter.shortCode}-01`;

    doc.font(fonts.monoBold).fontSize(7.6).fillColor(COLORS.cobalt).text(`S${String(row.session).padStart(2, '0')}`, MARGIN_X + 6, y + (rowH - 9) / 2);
    doc.font(fonts.bold).fontSize(7.2).fillColor(COLORS.muted).text(phaseLabel, MARGIN_X + c1 + 4, y + (rowH - 9) / 2, { width: c2 - 6 });
    doc.font(fonts.regular).fontSize(7.2).fillColor(COLORS.ink).text(row.focus, MARGIN_X + c1 + c2 + 4, y + 5, { width: c3 - 8 });
    doc.font(fonts.monoBold).fontSize(7.1).fillColor(COLORS.ink).text(sheetsLabel, MARGIN_X + CONTENT_W - c4, y + (rowH - 9) / 2, {
      width: c4 - 6,
      align: 'right',
      lineBreak: false,
    });
    y += rowH;
  });

  drawFooter(doc, fonts, `Chapitre ${chapFmt} · Référentiel & Cycle 12 Séances`);
}

async function drawChapterGridAndSafetyPage(doc: PDFKit.PDFDocument, fonts: FontSet, chapter: EbookChapter) {
  const chapFmt = String(chapter.order).padStart(2, '0');
  const obsQrBuf = await getQrPngBuffer(OBSERVATION_GENERATOR_URL);
  const evalQrBuf = await getQrPngBuffer(EVALUATION_CALCULATOR_URL);
  const rawCriteriaLine =
    chapter.evaluationGrid.criteriaSummary ||
    `${chapter.evaluationGrid.criteria.map((c, i) => `${i + 1}) ${c.name}`).join(' · ')} · Pondération OP 2007/2009.`;
  const criteriaLine = rawCriteriaLine.replace(/^Critères utilisés\s*:\s*/i, '');

  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text(`CHAPITRE ${chapFmt} · ${chapter.name.toUpperCase()}`, MARGIN_X, y);
  const gridTitle = 'Sécurité, Inclusion & Grille d’Observation / Évaluation';
  doc.font(fonts.bold).fontSize(15.5).fillColor(COLORS.ink).text(gridTitle, MARGIN_X, y + 11, {
    width: CONTENT_W - 118,
  });
  const gridTitleH = doc.font(fonts.bold).fontSize(15.5).heightOfString(gridTitle, { width: CONTENT_W - 118 });
  doc.roundedRect(A4_W - MARGIN_X - 108, y + 4, 108, 22, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.ink).text(`${chapter.shortCode} · Tous Niveaux`, A4_W - MARGIN_X - 108, y + 11, {
    width: 108,
    align: 'center',
  });

  y += Math.max(11 + gridTitleH + 5, 36);
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 10;

  // Safety rules box
  const safetyHeights = chapter.securityAndInclusion.safetyRules.map((rule) =>
    doc.font(fonts.regular).fontSize(7.8).heightOfString(`!  ${rule}`, { width: CONTENT_W - 22 })
  );
  const safetyH = 26 + safetyHeights.reduce((a, b) => a + b + 3.5, 0);
  doc.roundedRect(MARGIN_X, y, CONTENT_W, safetyH, 4).fillAndStroke(COLORS.bgRedSoft, '#FECACA');
  doc.font(fonts.bold).fontSize(8).fillColor('#991B1B').text('RÈGLES IMPÉRATIVES DE SÉCURITÉ & PRÉVENTION', MARGIN_X + 10, y + 7);
  let sy = y + 20;
  chapter.securityAndInclusion.safetyRules.forEach((rule, idx) => {
    doc.font(fonts.regular).fontSize(7.8).fillColor(COLORS.ink).text(`!  ${rule}`, MARGIN_X + 10, sy, { width: CONTENT_W - 20 });
    sy += safetyHeights[idx] + 3.5;
  });
  y += safetyH + 10;

  // 3 Inclusion cards
  const thirdW = (CONTENT_W - 12) / 3;
  const incItems = [
    { title: 'MIXITÉ & ENGAGEMENT', text: chapter.securityAndInclusion.inclusionGirls },
    { title: 'ÉLÈVES DISPENSÉS (RÔLES)', text: chapter.securityAndInclusion.exemptedStudents },
    { title: 'CLASSES CHARGÉES', text: chapter.securityAndInclusion.largeClasses },
  ];
  const incMaxTextH = Math.max(
    ...incItems.map((it) => doc.font(fonts.regular).fontSize(7.6).heightOfString(it.text, { width: thirdW - 16 }))
  );
  const incH = 24 + incMaxTextH + 8;
  incItems.forEach((it, idx) => {
    const ix = MARGIN_X + idx * (thirdW + 6);
    doc.roundedRect(ix, y, thirdW, incH, 4).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    doc.font(fonts.bold).fontSize(7.6).fillColor(COLORS.cobalt).text(it.title, ix + 8, y + 7, { width: thirdW - 16 });
    doc.font(fonts.regular).fontSize(7.6).fillColor('#1E293B').text(it.text, ix + 8, y + 20, { width: thirdW - 16 });
  });
  y += incH + 10;

  // Universal 1-Row Grid Box
  const gridBoxH = FOOTER_Y - 12 - y;
  doc.lineWidth(1.5).roundedRect(MARGIN_X, y, CONTENT_W, gridBoxH, 5).fillAndStroke(COLORS.white, COLORS.ink);
  doc.font(fonts.bold).fontSize(8.8).fillColor(COLORS.ink).text(
    `GRILLE D’OBSERVATION ET D’ÉVALUATION — ${chapter.name.toUpperCase()} (MODÈLE 1 LIGNE UNIVERSEL)`,
    MARGIN_X + 12,
    y + 9,
    { width: CONTENT_W - 24 }
  );
  doc.font(fonts.regular).fontSize(7.4).fillColor(COLORS.muted).text(
    `Adaptable selon le niveau scolaire et le projet d’établissement · Annexe imprimable à 40 élèves en fin d’ouvrage (p. ${635 + chapter.order}).`,
    MARGIN_X + 12,
    y + 21,
    { width: CONTENT_W - 24 }
  );

  // Explicit Criteria Summary Row
  const critTextH = doc.font(fonts.regular).fontSize(7.5).heightOfString(`Ligne des critères utilisés : ${criteriaLine}`, { width: CONTENT_W - 36 });
  const critBoxH = critTextH + 10;
  const critY = y + 34;
  doc.lineWidth(0.7).roundedRect(MARGIN_X + 10, critY, CONTENT_W - 20, critBoxH, 3).fillAndStroke(COLORS.bgBlueSoft, '#DBEAFE');
  doc.font(fonts.bold).fontSize(7.5).fillColor(COLORS.cobalt).text('Ligne des critères utilisés : ', MARGIN_X + 16, critY + 5, {
    continued: true,
    width: CONTENT_W - 32,
  });
  doc.font(fonts.regular).fillColor(COLORS.ink).text(criteriaLine, { width: CONTENT_W - 32 });

  // 1-Line Model Table
  const tblX = MARGIN_X + 10;
  const tblY = critY + critBoxH + 8;
  const tblW = CONTENT_W - 20; // 527.28 pt
  const colWidths = [18, 70, 46, 63, 63, 63, 63, 55, 48, 38.28]; // sum = 527.28
  const headH = 32;
  const bodyH = 44;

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
    doc.font(fonts.bold).fontSize(6.0).fillColor(COLORS.white).text(hText, cx + 2, tblY + 5, {
      width: cw - 4,
      align: idx === 1 ? 'left' : 'center',
    });
    cx += cw;
  });

  cx = tblX;
  const rowY = tblY + headH;
  for (let idx = 0; idx < colWidths.length; idx++) {
    const cw = colWidths[idx];
    doc.lineWidth(0.6).rect(cx, rowY, cw, bodyH).fillAndStroke(COLORS.white, COLORS.border);
    if (idx === 0) {
      doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.ink).text('1', cx, rowY + 17, { width: cw, align: 'center' });
    } else if (idx === 1) {
      doc.font(fonts.regular).fontSize(7).fillColor(COLORS.subtle).text('.....................', cx + 4, rowY + 18, { width: cw - 8 });
    } else if (idx === 2 || idx === 7 || idx === 8) {
      doc.font(fonts.mono).fontSize(7.4).fillColor(COLORS.subtle).text('____', cx, rowY + 18, { width: cw, align: 'center' });
    } else if (idx === 9) {
      doc.font(fonts.monoBold).fontSize(7).fillColor(COLORS.ink).text('___/20', cx, rowY + 18, { width: cw, align: 'center' });
    } else {
      const crit = chapter.evaluationGrid.criteria[idx - 3];
      doc.rect(cx + 3, rowY + 6, 5.5, 5.5).lineWidth(0.6).stroke(COLORS.ink);
      doc.font(fonts.bold).fontSize(5.5).fillColor(COLORS.emerald).text(`✓ ${crit.positive}`, cx + 10, rowY + 5, {
        width: cw - 12,
      });
      doc.rect(cx + 3, rowY + 25, 5.5, 5.5).lineWidth(0.6).stroke(COLORS.ink);
      doc.font(fonts.regular).fontSize(5.5).fillColor(COLORS.red).text(`✗ ${crit.negative}`, cx + 10, rowY + 24, {
        width: cw - 12,
      });
    }
    cx += cw;
  }

  // Dual QR Boxes anchored cleanly at bottom + Methodological Usage Guide + Barème Strip above
  const dualH = 74;
  const linkY = y + gridBoxH - dualH - 10;
  const midGuideY = rowY + bodyH + 10;
  const freeH = linkY - midGuideY - 10;

  if (freeH >= 48) {
    const baremeH = freeH >= 135 ? 60 : 0;
    const midGuideH = freeH - (baremeH > 0 ? baremeH + 8 : 0);
    const dualWGuide = (tblW - 8) / 2;

    doc.lineWidth(0.6).roundedRect(tblX, midGuideY, dualWGuide, midGuideH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    doc.font(fonts.bold).fontSize(7.4).fillColor(COLORS.ink).text('1. UTILISATION EN OBSERVATION FORMATIVE (S01–S11)', tblX + 8, midGuideY + 8);
    doc.font(fonts.regular).fontSize(7.2).fillColor('#1E293B').text(
      '• Faire cocher ✓ / ✗ par un élève observateur sur les 4 critères techniques ciblés pendant les situations.\n• Utiliser les relevés pour constituer des groupes de besoin (Débutant / Intermédiaire / Avancé) et réguler à chaud.',
      tblX + 8,
      midGuideY + 22,
      { width: dualWGuide - 16, lineGap: 2 }
    );

    const gx2 = tblX + dualWGuide + 8;
    doc.lineWidth(0.6).roundedRect(gx2, midGuideY, dualWGuide, midGuideH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
    doc.font(fonts.bold).fontSize(7.4).fillColor(COLORS.ink).text('2. UTILISATION EN ÉVALUATION SOMMATIVE (OP 2007/2009)', gx2 + 8, midGuideY + 8);
    doc.font(fonts.regular).fontSize(7.2).fillColor('#1E293B').text(
      '• Note /20 = Habileté motrice (Produit) + Efficacité technique/tactique (Processus) + Connaissances/Comportement selon barème Collège (2009) ou Lycée (2007).\n• Saisir directement les relevés sur le calculateur ProfEPS.ma ci-dessous.',
      gx2 + 8,
      midGuideY + 22,
      { width: dualWGuide - 16, lineGap: 2 }
    );

    if (baremeH > 0) {
      const barY2 = midGuideY + midGuideH + 8;
      doc.lineWidth(0.6).roundedRect(tblX, barY2, tblW, baremeH, 3).fillAndStroke(COLORS.bgBlueSoft, '#DBEAFE');
      doc.font(fonts.bold).fontSize(7.3).fillColor(COLORS.cobalt).text(
        'REPÈRE DE PONDÉRATION INDICATIF (À ADAPTER AU NIVEAU DE CLASSE & PROJET D’ÉTABLISSEMENT)',
        tblX + 8,
        barY2 + 7
      );
      doc.font(fonts.regular).fontSize(7.1).fillColor(COLORS.ink).text(
        '• Collège (OP Août 2009) : Composante motrice & comportementale (habiletés techniques, respect des règles, coopération) — barème progressif 1re, 2e et 3e AC.\n• Lycée (OP Nov. 2007) : Produit (efficacité / performance / classement) + Processus (maîtrise d’exécution sur les 4 critères) + Comportement & arbitrage.',
        tblX + 8,
        barY2 + 19,
        { width: tblW - 16, lineGap: 1.5 }
      );
    }
  }

  const dualW = (tblW - 8) / 2;

  // Left: Observation Generator
  doc.lineWidth(0.8).roundedRect(tblX, linkY, dualW, dualH, 4).fillAndStroke(COLORS.bgBluePale, COLORS.border);
  doc.image(obsQrBuf, tblX + dualW - 52, linkY + (dualH - 44) / 2, { width: 44, height: 44 });
  doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.cobalt).text('GRILLE D’OBSERVATION (FORMATIF)', tblX + 8, linkY + 8, { width: dualW - 66 });
  doc.font(fonts.regular).fontSize(7.1).fillColor(COLORS.muted).text(
    'Personnalisez et imprimez vos grilles d’observation par critères sur ProfEPS.ma.',
    tblX + 8,
    linkY + 21,
    { width: dualW - 66 }
  );
  doc.font(fonts.monoBold).fontSize(7.1).fillColor(COLORS.cobalt).text(
    'profeps.ma/generateur.html',
    tblX + 8,
    linkY + dualH - 16,
    { width: dualW - 66, underline: true, link: OBSERVATION_GENERATOR_URL }
  );

  // Right: Evaluation Calculator
  const evalX = tblX + dualW + 8;
  doc.lineWidth(0.8).roundedRect(evalX, linkY, dualW, dualH, 4).fillAndStroke(COLORS.bgAmberSoft, COLORS.border);
  doc.image(evalQrBuf, evalX + dualW - 52, linkY + (dualH - 44) / 2, { width: 44, height: 44 });
  doc.font(fonts.bold).fontSize(7.8).fillColor(COLORS.amber).text('GRILLE D’ÉVALUATION (CALCUL NOTE)', evalX + 8, linkY + 8, { width: dualW - 66 });
  doc.font(fonts.regular).fontSize(7.1).fillColor(COLORS.muted).text(
    'Calculez automatiquement la note /20 selon le barème exact de votre niveau scolaire.',
    evalX + 8,
    linkY + 21,
    { width: dualW - 66 }
  );
  doc.font(fonts.monoBold).fontSize(7.1).fillColor(COLORS.amber).text(
    'profeps.ma/calculateur-note-eps-maroc.html',
    evalX + 8,
    linkY + dualH - 16,
    { width: dualW - 66, underline: true, link: EVALUATION_CALCULATOR_URL }
  );

  drawFooter(doc, fonts, `Chapitre ${chapFmt} · Sécurité & Grille Universelle`);
}

async function drawSituationSheetPage(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  chapter: EbookChapter,
  rawSituation: SituationSheet | ResolvedSituationSheet,
  pageInfo?: { pageNum: number; totalPages: number }
) {
  const situation: ResolvedSituationSheet =
    'timing' in rawSituation &&
    rawSituation.timing &&
    'equipmentAdaptation' in rawSituation &&
    rawSituation.equipmentAdaptation &&
    rawSituation.diagram.steps
      ? (rawSituation as ResolvedSituationSheet)
      : resolveSituationSheet(rawSituation, chapter);

  const numFmt = String(situation.number).padStart(2, '0');
  const chapFmt = String(chapter.order).padStart(2, '0');
  const qrBuf = await getQrPngBuffer(chapter.qrUrl);
  const shortLinkText = chapter.shortUrl || chapter.qrUrl.replace(/^https?:\/\//, '');

  let y = MARGIN_TOP;

  // TOP HEADER + CLICKABLE SHORT URL (1-line fit, dynamic catH avoids title collision)
  const titleColW = CONTENT_W - 252;
  const catStr = `${chapFmt}. ${chapter.name.toUpperCase()}  ·  ${situation.theme.toUpperCase()}`;
  const catH = doc.font(fonts.bold).fontSize(7.1).heightOfString(catStr, { width: titleColW });
  doc.font(fonts.bold).fontSize(7.1).fillColor(COLORS.cobalt).text(catStr, MARGIN_X, y, {
    width: titleColW,
  });
  const titleY = y + catH + 2;
  const titleH = doc.font(fonts.bold).fontSize(12.6).heightOfString(situation.title, { width: titleColW });
  doc.font(fonts.bold).fontSize(12.6).fillColor(COLORS.ink).text(situation.title, MARGIN_X, titleY, {
    width: titleColW,
  });
  const titleBottom = titleY + titleH;

  doc.image(qrBuf, A4_W - MARGIN_X - 36, y, { width: 36, height: 36 });
  doc.font(fonts.monoBold).fontSize(8.6).fillColor(COLORS.ink).text(`Fiche N° ${numFmt}/20`, A4_W - MARGIN_X - 246, y, {
    width: 204,
    align: 'right',
  });
  doc.font(fonts.regular).fontSize(6.4).fillColor(COLORS.muted).text(chapter.qrLabel, A4_W - MARGIN_X - 246, y + 12, {
    width: 204,
    align: 'right',
    lineBreak: false,
  });
  doc.font(fonts.monoBold).fontSize(5.4).fillColor(COLORS.cobalt).text(shortLinkText, A4_W - MARGIN_X - 246, y + 23, {
    width: 204,
    align: 'right',
    underline: true,
    link: chapter.qrUrl,
    lineBreak: false,
  });
  doc.link(A4_W - MARGIN_X - 36, y, 36, 36, chapter.qrUrl);

  y = Math.max(titleBottom + 4, MARGIN_TOP + 39);

  // 4 Quick Markers Bar (Durée | Matériel | Niveau | Sécurité) — 21pt height prevents 2-line clipping
  const qW = (CONTENT_W - 12) / 4;
  const qH = 21;
  const markers = [
    { lbl: 'DURÉE :', val: situation.quickMarkers.duration, bg: COLORS.bgCream, stroke: COLORS.borderLight, col: COLORS.cobalt },
    { lbl: 'MATÉRIEL :', val: situation.quickMarkers.equipment, bg: COLORS.bgCream, stroke: COLORS.borderLight, col: COLORS.ink },
    { lbl: 'NIVEAU :', val: situation.quickMarkers.level, bg: COLORS.bgAmberSoft, stroke: COLORS.borderLight, col: COLORS.amber },
    { lbl: 'SÉCURITÉ :', val: situation.quickMarkers.safetyCue, bg: COLORS.bgRedSoft, stroke: '#FECACA', col: COLORS.red },
  ];
  markers.forEach((m, idx) => {
    const mx = MARGIN_X + idx * (qW + 4);
    doc.lineWidth(0.6).roundedRect(mx, y, qW, qH, 2.5).fillAndStroke(m.bg, m.stroke);
    const fullStr = `${m.lbl} ${m.val}`;
    const mH = doc.font(fonts.regular).fontSize(5.7).heightOfString(fullStr, { width: qW - 8 });
    const ty = y + Math.max(2.5, (qH - mH) / 2);
    doc.font(fonts.bold).fontSize(5.7).fillColor(m.col).text(`${m.lbl} `, mx + 4, ty, {
      continued: true,
      width: qW - 8,
    });
    doc.font(fonts.regular).fillColor(COLORS.ink).text(m.val, {
      width: qW - 8,
    });
  });

  y += qH + 5;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.4).stroke(COLORS.ink);
  y += 6;

  // Measure the 3 Grands Blocs accurately so Diagram occupies 100% of remaining height down to FOOTER_Y
  const colPad = 7;
  const halfInnerW = (CONTENT_W - 18) / 2; // inside outer block
  const colTextW = halfInnerW - 10;
  const fullInnerW = CONTENT_W - 14;
  const timingColW = (fullInnerW - 12) / 3;

  const measureBlocs = (fs: number) => {
    const headFs = Math.max(6.2, fs - 0.5);
    doc.font(fonts.regular).fontSize(fs);

    // BLOC 1: Intention + Timing + Dispositif
    const hObj = doc.heightOfString(`Objectif : ${situation.objective}`, { width: colTextW });
    const hGoal = doc.font(fonts.bold).fontSize(fs).heightOfString(`But élève : ${situation.goal}`, { width: colTextW });
    const b1Row1 = Math.max(hObj, hGoal) + 8;

    doc.font(fonts.regular).fontSize(fs - 0.3);
    const tRow1 = Math.max(
      doc.heightOfString(`Durée totale : ${situation.timing.totalDuration}`, { width: timingColW - 6 }),
      doc.heightOfString(`Passage : ${situation.timing.workPerPass}`, { width: timingColW - 6 }),
      doc.heightOfString(`Séries : ${situation.timing.repsOrSeries}`, { width: timingColW - 6 })
    );
    const tRow2 = Math.max(
      doc.heightOfString(`Récup. : ${situation.timing.recovery}`, { width: timingColW - 6 }),
      doc.heightOfString(`Rotations : ${situation.timing.rotations}`, { width: timingColW - 6 }),
      doc.heightOfString(`Consignes : ${situation.timing.explanationTime}`, { width: timingColW - 6 })
    );
    const b1Timing = tRow1 + tRow2 + 10;

    doc.font(fonts.regular).fontSize(fs);
    const b1Exec = doc.heightOfString(`Dispositif & Déroulement : ${situation.executionAndConditions}`, { width: fullInnerW }) + 4;
    const b1H = 18 + b1Row1 + 4 + b1Timing + 4 + b1Exec + 6;

    // BLOC 2: Consignes + Variables (same bloc) + Adaptation moyens
    const hInst = situation.instructions.reduce(
      (s, item, i) => s + doc.heightOfString(`${i + 1}. ${item}`, { width: colTextW }) + 1.5,
      0
    );
    const hVar =
      doc.heightOfString(`Simplifier : ${situation.variables.simplify}`, { width: colTextW }) +
      doc.heightOfString(`Complexifier : ${situation.variables.complexify}`, { width: colTextW }) +
      3;
    const b2Row1 = 14 + Math.max(hInst, hVar) + 5;
    const b2Adapt = doc.heightOfString(`Adaptation aux moyens disponibles : ${situation.equipmentAdaptation}`, { width: fullInnerW - 8 }) + 8;
    const b2H = 18 + b2Row1 + 4 + b2Adapt + 6;

    // BLOC 3: Critères réalisation + réussite (same bloc) + Différenciation + Erreurs + Vig/Sécu
    const hReal = situation.realizationCriteria.reduce(
      (s, c) => s + doc.heightOfString(`• ${c}`, { width: colTextW }) + 1.5,
      0
    );
    const hSucc = situation.successCriteria.reduce(
      (s, c) => s + doc.heightOfString(`✓ ${c}`, { width: colTextW }) + 1.5,
      0
    );
    const b3Row1 = 14 + Math.max(hReal, hSucc) + 5;

    const hDiff =
      doc.heightOfString(`Débutant : ${situation.differentiation.beginner}`, { width: colTextW }) +
      doc.heightOfString(`Intermédiaire : ${situation.differentiation.intermediate}`, { width: colTextW }) +
      doc.heightOfString(`Avancé : ${situation.differentiation.advanced}`, { width: colTextW }) +
      4;
    const hErr = situation.commonErrors.reduce(
      (s, e) => s + doc.heightOfString(`Erreur : ${e.error} → Remède : ${e.remediation}`, { width: colTextW }) + 2,
      0
    );
    const b3Row2 = 14 + Math.max(hDiff, hErr) + 5;

    const vigStr = `Points de vigilance, Évaluation & Sécurité : ${situation.evaluationAndSafety} · Obs. : ${situation.timing.observationFocus}.`;
    const b3Vig = doc.heightOfString(vigStr, { width: fullInnerW - 8 }) + 8;
    const b3H = 18 + b3Row1 + 4 + b3Row2 + 4 + b3Vig + 6;

    return {
      headFs,
      b1Row1,
      b1Timing,
      tRow1,
      b1H,
      b2Row1,
      b2Adapt,
      b2H,
      b3Row1,
      b3Row2,
      b3Vig,
      b3H,
      total: b1H + b2H + b3H + 14,
    };
  };

  // Target ~212pt for the 3-step sequential diagram so Blocs 1-3 breathe cleanly and fill upper space
  const targetDiagramAreaH = 216;
  const maxBlocBudget = FOOTER_Y - 12 - y - targetDiagramAreaH;

  let bodyFs = 7.9;
  let m = measureBlocs(bodyFs);
  for (const candidateFs of [7.6, 7.3, 7.0, 6.7, 6.4]) {
    if (m.total <= maxBlocBudget) break;
    bodyFs = candidateFs;
    m = measureBlocs(bodyFs);
  }

  // Distribute surplus cleanly into block spacing while capping diagram height cleanly
  const rawRemaining = FOOTER_Y - 10 - (y + m.total);
  const gap = rawRemaining > 260 ? 11 : rawRemaining > 235 ? 8.5 : 6;

  // --- RENDER BLOC 1 ---
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, CONTENT_W, m.b1H, 4).fillAndStroke(COLORS.white, COLORS.border);
  doc.font(fonts.bold).fontSize(7).fillColor(COLORS.cobalt).text(
    'BLOC 1 · INTENTION, ORGANISATION TEMPORELLE & DISPOSITIF',
    MARGIN_X + colPad,
    y + 5
  );
  doc.font(fonts.mono).fontSize(6.5).fillColor(COLORS.muted).text(
    `Cycle : ${situation.progression.cycleSession || 'S02–S11'}`,
    MARGIN_X + colPad,
    y + 5,
    { width: fullInnerW, align: 'right' }
  );

  const b1Y1 = y + 18;
  const rx = MARGIN_X + colPad + halfInnerW + 4;
  doc.lineWidth(0.5).roundedRect(MARGIN_X + colPad, b1Y1, halfInnerW, m.b1Row1, 2.5).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(bodyFs).fillColor(COLORS.cobalt).text('Objectif : ', MARGIN_X + colPad + 5, b1Y1 + 4, {
    continued: true,
    width: colTextW,
  });
  doc.font(fonts.regular).fillColor(COLORS.ink).text(situation.objective, { width: colTextW });

  doc.roundedRect(rx, b1Y1, halfInnerW, m.b1Row1, 2.5).fillAndStroke(COLORS.bgAmberSoft, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(bodyFs).fillColor(COLORS.amber).text('But élève : ', rx + 5, b1Y1 + 4, {
    continued: true,
    width: colTextW,
  });
  doc.font(fonts.bold).fillColor(COLORS.ink).text(situation.goal, { width: colTextW });

  // Timing Grid inside Bloc 1
  const b1Y2 = b1Y1 + m.b1Row1 + 4;
  doc.roundedRect(MARGIN_X + colPad, b1Y2, fullInnerW, m.b1Timing, 2.5).fillAndStroke(COLORS.bgBlueSoft, '#DBEAFE');
  const timingCells = [
    ['Durée totale :', situation.timing.totalDuration],
    ['Passage :', situation.timing.workPerPass],
    ['Séries :', situation.timing.repsOrSeries],
    ['Récup. :', situation.timing.recovery],
    ['Rotations :', situation.timing.rotations],
    ['Consignes :', situation.timing.explanationTime],
  ];
  timingCells.forEach(([k, v], idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const tx = MARGIN_X + colPad + 4 + col * (timingColW + 4);
    const ty = b1Y2 + 3.5 + row * (m.tRow1 + 2.5);
    doc.font(fonts.bold).fontSize(bodyFs - 0.3).fillColor(COLORS.cobalt).text(`${k} `, tx, ty, {
      continued: true,
      width: timingColW - 6,
    });
    doc.font(fonts.regular).fillColor(COLORS.ink).text(v, { width: timingColW - 6 });
  });

  // Dispositif & Déroulement
  const b1Y3 = b1Y2 + m.b1Timing + 4;
  doc.font(fonts.bold).fontSize(bodyFs).fillColor(COLORS.ink).text('Dispositif & Déroulement : ', MARGIN_X + colPad, b1Y3, {
    continued: true,
    width: fullInnerW,
  });
  doc.font(fonts.regular).fillColor('#1E293B').text(situation.executionAndConditions, { width: fullInnerW });

  y += m.b1H + gap;

  // --- RENDER BLOC 2 ---
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, CONTENT_W, m.b2H, 4).fillAndStroke(COLORS.bgCream, COLORS.border);
  doc.font(fonts.bold).fontSize(7).fillColor(COLORS.amber).text(
    'BLOC 2 · CONSIGNES ÉLÈVE, VARIABLES D’ADAPTATION & MOYENS DISPONIBLES',
    MARGIN_X + colPad,
    y + 5
  );

  const b2Y1 = y + 18;
  doc.lineWidth(0.5).roundedRect(MARGIN_X + colPad, b2Y1, halfInnerW, m.b2Row1, 2.5).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(m.headFs).fillColor(COLORS.cobalt).text('CONSIGNES DONNÉES À L’ÉLÈVE', MARGIN_X + colPad + 5, b2Y1 + 4);
  let cy = b2Y1 + 14;
  situation.instructions.forEach((inst, idx) => {
    const str = `${idx + 1}. ${inst}`;
    doc.font(fonts.regular).fontSize(bodyFs).fillColor(COLORS.ink).text(str, MARGIN_X + colPad + 5, cy, { width: colTextW });
    cy += doc.heightOfString(str, { width: colTextW }) + 1.5;
  });

  doc.roundedRect(rx, b2Y1, halfInnerW, m.b2Row1, 2.5).fillAndStroke(COLORS.bgAmberTint, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(m.headFs).fillColor(COLORS.amber).text('VARIABLES D’ADAPTATION', rx + 5, b2Y1 + 4);
  let vy = b2Y1 + 14;
  const simpStr = `Simplifier : ${situation.variables.simplify}`;
  doc.font(fonts.regular).fontSize(bodyFs).fillColor(COLORS.ink).text(simpStr, rx + 5, vy, { width: colTextW });
  vy += doc.heightOfString(simpStr, { width: colTextW }) + 2.5;
  const compStr = `Complexifier : ${situation.variables.complexify}`;
  doc.font(fonts.regular).fontSize(bodyFs).fillColor(COLORS.ink).text(compStr, rx + 5, vy, { width: colTextW });

  const b2Y2 = b2Y1 + m.b2Row1 + 4;
  doc.roundedRect(MARGIN_X + colPad, b2Y2, fullInnerW, m.b2Adapt, 2.5).fillAndStroke(COLORS.white, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(bodyFs).fillColor(COLORS.ink).text('Adaptation aux moyens disponibles : ', MARGIN_X + colPad + 5, b2Y2 + 4, {
    continued: true,
    width: fullInnerW - 10,
  });
  doc.font(fonts.regular).fillColor('#1E293B').text(situation.equipmentAdaptation, { width: fullInnerW - 10 });

  y += m.b2H + gap;

  // --- RENDER BLOC 3 ---
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, CONTENT_W, m.b3H, 4).fillAndStroke(COLORS.white, COLORS.border);
  doc.font(fonts.bold).fontSize(7).fillColor(COLORS.emerald).text(
    'BLOC 3 · CRITÈRES DE RÉALISATION & RÉUSSITE, DIFFÉRENCIATION & REMÉDIATIONS',
    MARGIN_X + colPad,
    y + 5
  );
  const passText = `${situation.progression.prevCode ? `◀ ${situation.progression.prevCode}` : 'Début APS'} · ${situation.progression.nextCode ? `${situation.progression.nextCode} ▶` : 'Éval. finale'}`;
  doc.font(fonts.mono).fontSize(6.4).fillColor(COLORS.muted).text(passText, MARGIN_X + colPad, y + 5, {
    width: fullInnerW,
    align: 'right',
  });

  const b3Y1 = y + 18;
  doc.lineWidth(0.5).roundedRect(MARGIN_X + colPad, b3Y1, halfInnerW, m.b3Row1, 2.5).fillAndStroke(COLORS.bgBluePale, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(m.headFs).fillColor(COLORS.ink).text('CRITÈRES DE RÉALISATION (COMMENT FAIRE)', MARGIN_X + colPad + 5, b3Y1 + 4);
  let rly = b3Y1 + 14;
  situation.realizationCriteria.forEach((c) => {
    const str = `• ${c}`;
    doc.font(fonts.regular).fontSize(bodyFs).fillColor('#1E293B').text(str, MARGIN_X + colPad + 5, rly, { width: colTextW });
    rly += doc.heightOfString(str, { width: colTextW }) + 1.5;
  });

  doc.roundedRect(rx, b3Y1, halfInnerW, m.b3Row1, 2.5).fillAndStroke(COLORS.bgGreenSoft, '#BBF7D0');
  doc.font(fonts.bold).fontSize(m.headFs).fillColor(COLORS.emerald).text('CRITÈRES DE RÉUSSITE (PREUVES OBSERVABLES)', rx + 5, b3Y1 + 4);
  let scy = b3Y1 + 14;
  situation.successCriteria.forEach((c) => {
    const str = `✓ ${c}`;
    doc.font(fonts.regular).fontSize(bodyFs).fillColor(COLORS.ink).text(str, rx + 5, scy, { width: colTextW });
    scy += doc.heightOfString(str, { width: colTextW }) + 1.5;
  });

  const b3Y2 = b3Y1 + m.b3Row1 + 4;
  doc.roundedRect(MARGIN_X + colPad, b3Y2, halfInnerW, m.b3Row2, 2.5).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  doc.font(fonts.bold).fontSize(m.headFs).fillColor(COLORS.cobalt).text('DIFFÉRENCIATION PAR NIVEAUX DE MAÎTRISE', MARGIN_X + colPad + 5, b3Y2 + 4);
  let dfy = b3Y2 + 14;
  for (const [lbl, val] of [
    ['Débutant', situation.differentiation.beginner],
    ['Intermédiaire', situation.differentiation.intermediate],
    ['Avancé', situation.differentiation.advanced],
  ]) {
    const str = `${lbl} : ${val}`;
    doc.font(fonts.regular).fontSize(bodyFs).fillColor('#1E293B').text(str, MARGIN_X + colPad + 5, dfy, { width: colTextW });
    dfy += doc.heightOfString(str, { width: colTextW }) + 1.5;
  }

  doc.roundedRect(rx, b3Y2, halfInnerW, m.b3Row2, 2.5).fillAndStroke(COLORS.bgRedSoft, '#FECACA');
  doc.font(fonts.bold).fontSize(m.headFs).fillColor(COLORS.red).text('ERREURS FRÉQUENTES & REMÉDIATIONS', rx + 5, b3Y2 + 4);
  let ery = b3Y2 + 14;
  situation.commonErrors.forEach((err) => {
    const str = `Erreur : ${err.error} → Remède : ${err.remediation}`;
    doc.font(fonts.regular).fontSize(bodyFs).fillColor(COLORS.ink).text(str, rx + 5, ery, { width: colTextW });
    ery += doc.heightOfString(str, { width: colTextW }) + 2;
  });

  const b3Y3 = b3Y2 + m.b3Row2 + 4;
  doc.roundedRect(MARGIN_X + colPad, b3Y3, fullInnerW, m.b3Vig, 2.5).fillAndStroke(COLORS.bgSlateSoft, COLORS.border);
  doc.font(fonts.bold).fontSize(bodyFs).fillColor(COLORS.ink).text('Points de vigilance, Évaluation & Sécurité : ', MARGIN_X + colPad + 5, b3Y3 + 4, {
    continued: true,
    width: fullInnerW - 10,
  });
  doc.font(fonts.regular).fillColor('#1E293B').text(
    `${situation.evaluationAndSafety} · Obs. : ${situation.timing.observationFocus}.`,
    { width: fullInnerW - 10 }
  );

  y += m.b3H + gap;

  // --- GRAND SCHÉMA SÉQUENTIEL EN 3 ÉTAPES ---
  doc.font(fonts.bold).fontSize(7).fillColor(COLORS.muted).text(
    'SCHÉMA SÉQUENTIEL DES ÉTAPES ÉLÈVE (VUE DE DESSUS — ÉTAPE 1 → ÉTAPE 2 → ÉTAPE 3)',
    MARGIN_X,
    y
  );
  y += 10;
  const diagH = Math.max(195, FOOTER_Y - 10 - y);
  drawThreeStepDiagramPDF(doc, fonts, situation.diagram, MARGIN_X, y, CONTENT_W, diagH);

  drawFooter(
    doc,
    fonts,
    pageInfo
      ? `Page ${pageInfo.pageNum} / ${pageInfo.totalPages} · ${chapter.shortCode}-${numFmt} (FR)`
      : `${chapter.shortCode}-${numFmt} · Fiche ${numFmt}/20`
  );
}

async function drawArabicSituationSheetPage(
  doc: PDFKit.PDFDocument,
  fonts: FontSet,
  chapter: EbookChapter,
  rawSituation: SituationSheet | ResolvedSituationSheet,
  pageInfo?: { pageNum: number; totalPages: number }
) {
  const situation: ResolvedSituationSheet =
    'timing' in rawSituation &&
    rawSituation.timing &&
    'equipmentAdaptation' in rawSituation &&
    rawSituation.equipmentAdaptation &&
    rawSituation.arabic &&
    rawSituation.diagram.steps
      ? (rawSituation as ResolvedSituationSheet)
      : resolveSituationSheet(rawSituation, chapter);

  const ar = situation.arabic;
  const numFmt = String(situation.number).padStart(2, '0');
  const code = `${chapter.shortCode}-${numFmt}`;

  let y = MARGIN_TOP;

  // Left Badge Box (Code + Cycle)
  const badgeW = 128;
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, badgeW, 38, 3.5).fillAndStroke(COLORS.bgBlueSoft, '#BFDBFE');
  doc.font(fonts.monoBold).fontSize(9.5).fillColor(COLORS.cobalt).text(`${code} · AR`, MARGIN_X + 6, y + 6, {
    width: badgeW - 12,
    align: 'center',
  });
  doc.font(fonts.monoBold).fontSize(7.4).fillColor(COLORS.muted).text(`Cycle : ${situation.progression.cycleSession || 'S02–S11'}`, MARGIN_X + 6, y + 22, {
    width: badgeW - 12,
    align: 'center',
    lineBreak: false,
  });

  // Right RTL Header (Category + Arabic Title + French Subtitle)
  const rightColX = MARGIN_X + badgeW + 12;
  const rightColW = CONTENT_W - badgeW - 12;

  const eyebrow = `بطاقة تربوية · الشرح بالعربية الفصحى · ${ar?.themeAr || situation.theme}`;
  const eyBottom = drawRtlTextBlock(doc, eyebrow, rightColX, y, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: 8.2,
    width: rightColW,
    align: 'right',
    color: COLORS.cobalt,
  });

  const titleBottom = drawRtlTextBlock(doc, ar?.titleAr || situation.title, rightColX, eyBottom + 2, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: 13.5,
    width: rightColW,
    align: 'right',
    color: COLORS.ink,
    lineGap: 1.2,
  });

  doc.font(fonts.regular).fontSize(7.4).fillColor(COLORS.muted).text(`Réf. FR : ${situation.title}`, rightColX, titleBottom + 2, {
    width: rightColW,
    align: 'right',
    lineBreak: false,
  });

  y = Math.max(titleBottom + 15, MARGIN_TOP + 42);
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.4).stroke(COLORS.ink);
  y += 8;

  if (!ar) {
    drawRtlTextBlock(doc, 'الشرح بالعربية الفصحى غير متوفر لهذه البطاقة.', MARGIN_X, y + 20, {
      arFont: fonts.arBold,
      fallbackFont: fonts.bold,
      fontSize: 11,
      width: CONTENT_W,
      align: 'center',
      color: COLORS.red,
    });
    drawFooter(
      doc,
      fonts,
      pageInfo ? `Page ${pageInfo.pageNum} / ${pageInfo.totalPages} · ${code} (AR)` : `${code} · Arabic Companion`
    );
    return;
  }

  // Reserve space for bottom 3-Step Visual Recall Strip (tight fit around 2:1 mini courts)
  const recallTotalH = 148;
  const upperBudgetH = FOOTER_Y - 12 - recallTotalH - y;
  const colGap = 8;
  const halfCardW = (CONTENT_W - colGap) / 2;
  const innerPad = 9;
  const fullInnerW = CONTENT_W - innerPad * 2;
  const halfInnerW = halfCardW - innerPad * 2;

  const measureArLayout = (fs: number) => {
    const headFs = Math.max(7.6, fs - 0.3);
    const labelHeadH = 17;

    // Row 1: Objective (right) & Goal (left)
    const objM = measureRtlTextHeight(doc, ar.objectiveAr, {
      arFont: fonts.arRegular,
      fallbackFont: fonts.regular,
      fontSize: fs,
      width: halfInnerW,
    });
    const goalM = measureRtlTextHeight(doc, ar.goalAr, {
      arFont: fonts.arBold,
      fallbackFont: fonts.bold,
      fontSize: fs,
      width: halfInnerW,
    });
    const row1H = labelHeadH + Math.max(objM.height, goalM.height) + 8;

    // Row 2: Setup & Equipment
    const setupM = measureRtlTextHeight(doc, ar.setupAr, {
      arFont: fonts.arRegular,
      fallbackFont: fonts.regular,
      fontSize: fs,
      width: fullInnerW,
    });
    const row2H = labelHeadH + setupM.height + 8;

    // Row 3: 3-Step Detailed Execution (core block)
    const stepTextW = fullInnerW - 30;
    const stepHeights = ar.stepsNarrativeAr.map(
      (st) =>
        measureRtlTextHeight(doc, st, {
          arFont: fonts.arRegular,
          fallbackFont: fonts.regular,
          fontSize: fs,
          width: stepTextW,
        }).height + 10
    );
    const row3H = labelHeadH + 4 + stepHeights.reduce((a, b) => a + b + 4, 0) + 4;

    // Row 4: Instructions
    const instHeights = ar.instructionsAr.map(
      (ins) =>
        measureRtlTextHeight(doc, `•  ${ins}`, {
          arFont: fonts.arRegular,
          fallbackFont: fonts.regular,
          fontSize: fs,
          width: fullInnerW,
        }).height + 3
    );
    const row4H = labelHeadH + instHeights.reduce((a, b) => a + b, 0) + 6;

    // Row 5: Adaptation (right) & Safety (left)
    const adaptM = measureRtlTextHeight(doc, ar.adaptationAr, {
      arFont: fonts.arRegular,
      fallbackFont: fonts.regular,
      fontSize: fs - 0.2,
      width: halfInnerW,
    });
    const safeM = measureRtlTextHeight(doc, ar.safetyAr, {
      arFont: fonts.arRegular,
      fallbackFont: fonts.regular,
      fontSize: fs - 0.2,
      width: halfInnerW,
    });
    const row5H = labelHeadH + Math.max(adaptM.height, safeM.height) + 8;

    const totalContentH = row1H + row2H + row3H + row4H + row5H;
    return {
      fs,
      headFs,
      labelHeadH,
      row1H,
      row2H,
      stepTextW,
      stepHeights,
      row3H,
      row4H,
      row5H,
      totalContentH,
    };
  };

  let layout = measureArLayout(8.6);
  for (const candidateFs of [8.2, 7.8, 7.4, 7.0]) {
    if (layout.totalContentH + 28 <= upperBudgetH) break;
    layout = measureArLayout(candidateFs);
  }

  const remainingGapBudget = Math.max(20, upperBudgetH - layout.totalContentH);
  const blockGap = Math.min(18, Math.max(4.5, remainingGapBudget / 5));

  // --- ROW 1: Objective (Right) & Student Goal (Left) ---
  const rightCardX = MARGIN_X + halfCardW + colGap;
  doc.lineWidth(0.7).roundedRect(rightCardX, y, halfCardW, layout.row1H, 3.5).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  drawRtlTextBlock(doc, 'الهدف التربوي للوضعية', rightCardX + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: halfInnerW,
    align: 'right',
    color: COLORS.cobalt,
  });
  drawRtlTextBlock(doc, ar.objectiveAr, rightCardX + innerPad, y + layout.labelHeadH + 1, {
    arFont: fonts.arRegular,
    fallbackFont: fonts.regular,
    fontSize: layout.fs,
    width: halfInnerW,
    align: 'right',
    color: COLORS.ink,
  });

  doc.lineWidth(0.7).roundedRect(MARGIN_X, y, halfCardW, layout.row1H, 3.5).fillAndStroke(COLORS.bgAmberSoft, COLORS.borderLight);
  drawRtlTextBlock(doc, 'المطلوب من التلميذ', MARGIN_X + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: halfInnerW,
    align: 'right',
    color: COLORS.amber,
  });
  drawRtlTextBlock(doc, ar.goalAr, MARGIN_X + innerPad, y + layout.labelHeadH + 1, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.fs,
    width: halfInnerW,
    align: 'right',
    color: COLORS.ink,
  });
  y += layout.row1H + blockGap;

  // --- ROW 2: Setup & Equipment ---
  doc.lineWidth(0.7).roundedRect(MARGIN_X, y, CONTENT_W, layout.row2H, 3.5).fillAndStroke(COLORS.white, COLORS.border);
  drawRtlTextBlock(doc, 'التنظيم الميداني والوسائل', MARGIN_X + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: fullInnerW,
    align: 'right',
    color: COLORS.ink,
  });
  drawRtlTextBlock(doc, ar.setupAr, MARGIN_X + innerPad, y + layout.labelHeadH + 1, {
    arFont: fonts.arRegular,
    fallbackFont: fonts.regular,
    fontSize: layout.fs,
    width: fullInnerW,
    align: 'right',
    color: '#1E293B',
  });
  y += layout.row2H + blockGap;

  // --- ROW 3: Detailed Step-by-Step Execution ---
  doc.lineWidth(0.8).roundedRect(MARGIN_X, y, CONTENT_W, layout.row3H, 4).fillAndStroke(COLORS.bgBluePale, '#CBD5E1');
  drawRtlTextBlock(doc, 'شرح سير التمرين خطوة بخطوة (المراحل التطبيقية الثلاث)', MARGIN_X + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: fullInnerW,
    align: 'right',
    color: COLORS.cobalt,
  });
  let sy = y + layout.labelHeadH + 3;
  ar.stepsNarrativeAr.forEach((stepTxt, idx) => {
    const sh = layout.stepHeights[idx];
    doc.lineWidth(0.5).roundedRect(MARGIN_X + innerPad, sy, fullInnerW, sh, 3).fillAndStroke(COLORS.white, COLORS.borderLight);
    // Number badge on right side of row
    const numBoxX = MARGIN_X + CONTENT_W - innerPad - 24;
    doc.roundedRect(numBoxX, sy + 5, 19, Math.min(18, sh - 10), 2.5).fill(idx === 0 ? COLORS.ink : idx === 1 ? COLORS.cobalt : COLORS.emerald);
    doc.font(fonts.monoBold).fontSize(7.5).fillColor(COLORS.white).text(`0${idx + 1}`, numBoxX, sy + 9, {
      width: 19,
      align: 'center',
      lineBreak: false,
    });
    drawRtlTextBlock(doc, stepTxt, MARGIN_X + innerPad + 6, sy + 5, {
      arFont: fonts.arRegular,
      fallbackFont: fonts.regular,
      fontSize: layout.fs,
      width: layout.stepTextW - 6,
      align: 'right',
      color: COLORS.ink,
    });
    sy += sh + 4;
  });
  y += layout.row3H + blockGap;

  // --- ROW 4: Key Instructions ---
  doc.lineWidth(0.7).roundedRect(MARGIN_X, y, CONTENT_W, layout.row4H, 3.5).fillAndStroke(COLORS.white, COLORS.border);
  drawRtlTextBlock(doc, 'التوجيهات التطبيقية للتنفيذ', MARGIN_X + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: fullInnerW,
    align: 'right',
    color: COLORS.emerald,
  });
  let iy = y + layout.labelHeadH + 1;
  for (const ins of ar.instructionsAr) {
    const bottom = drawRtlTextBlock(doc, `•  ${ins}`, MARGIN_X + innerPad, iy, {
      arFont: fonts.arRegular,
      fallbackFont: fonts.regular,
      fontSize: layout.fs,
      width: fullInnerW,
      align: 'right',
      color: COLORS.ink,
    });
    iy = bottom + 3;
  }
  y += layout.row4H + blockGap;

  // --- ROW 5: Equipment Adaptation (Right) & Safety (Left) ---
  doc.lineWidth(0.7).roundedRect(rightCardX, y, halfCardW, layout.row5H, 3.5).fillAndStroke(COLORS.bgCream, COLORS.borderLight);
  drawRtlTextBlock(doc, 'التكييف حسب العتاد وعدد التلاميذ', rightCardX + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: halfInnerW,
    align: 'right',
    color: COLORS.ink,
  });
  drawRtlTextBlock(doc, ar.adaptationAr, rightCardX + innerPad, y + layout.labelHeadH + 1, {
    arFont: fonts.arRegular,
    fallbackFont: fonts.regular,
    fontSize: layout.fs - 0.2,
    width: halfInnerW,
    align: 'right',
    color: '#1E293B',
  });

  doc.lineWidth(0.7).roundedRect(MARGIN_X, y, halfCardW, layout.row5H, 3.5).fillAndStroke(COLORS.bgRedSoft, '#FECACA');
  drawRtlTextBlock(doc, 'توجيهات السلامة والوقاية', MARGIN_X + innerPad, y + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: layout.headFs,
    width: halfInnerW,
    align: 'right',
    color: COLORS.red,
  });
  drawRtlTextBlock(doc, ar.safetyAr, MARGIN_X + innerPad, y + layout.labelHeadH + 1, {
    arFont: fonts.arRegular,
    fallbackFont: fonts.regular,
    fontSize: layout.fs - 0.2,
    width: halfInnerW,
    align: 'right',
    color: COLORS.ink,
  });

  // --- BOTTOM VISUAL RECALL BAR: Stage 1 (Right) -> Stage 2 (Center) -> Stage 3 (Left) ---
  const recallY = Math.max(y + layout.row5H + blockGap, FOOTER_Y - 12 - recallTotalH);
  const recallH = FOOTER_Y - 10 - recallY;
  doc.lineWidth(0.8).roundedRect(MARGIN_X, recallY, CONTENT_W, recallH, 4).fillAndStroke(COLORS.white, COLORS.border);
  drawRtlTextBlock(doc, 'تذكير بصري بمراحل التمرين (من اليمين إلى اليسار: المرحلة 1 ← المرحلة 2 ← المرحلة 3)', MARGIN_X + 10, recallY + 5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: 7.8,
    width: CONTENT_W - 20,
    align: 'right',
    color: COLORS.muted,
  });

  const stripY = recallY + 23;
  const stripH = recallH - 30;
  const stripPad = 8;
  const vGap = 6;
  const vW = (CONTENT_W - stripPad * 2 - vGap * 2) / 3;

  // Render RTL order: idx 0 on right, idx 1 middle, idx 2 on left
  situation.diagram.steps.forEach((step, idx) => {
    const rtlCol = 2 - idx;
    const vx = MARGIN_X + stripPad + rtlCol * (vW + vGap);
    doc.lineWidth(0.6).roundedRect(vx, stripY, vW, stripH, 3).fillAndStroke(COLORS.bgCream, COLORS.borderLight);

    const lblText = ar.stepLabelsAr[idx] || `المرحلة ${idx + 1}`;
    drawRtlTextBlock(doc, lblText, vx + 6, stripY + 4, {
      arFont: fonts.arBold,
      fallbackFont: fonts.bold,
      fontSize: 7.4,
      width: vW - 12,
      align: 'right',
      color: COLORS.ink,
    });

    const cTop = stripY + 22;
    const cAvailH = Math.max(54, stripH - 27);
    const cIdealH = Math.min(cAvailH, Math.ceil((vW - 12) / 2) + 6);
    doc.lineWidth(0.5).roundedRect(vx + 5, cTop, vW - 10, cIdealH, 2.5).fillAndStroke(COLORS.white, COLORS.borderLight);
    drawCourtCanvasBox(
      doc,
      fonts,
      situation.diagram.court,
      step.actors,
      step.arrows,
      step.zones ?? situation.diagram.zones,
      vx + 6,
      cTop + 2,
      vW - 12,
      cIdealH - 4
    );
  });

  // Bilingual Footer
  doc
    .save()
    .moveTo(MARGIN_X, FOOTER_Y - 5)
    .lineTo(A4_W - MARGIN_X, FOOTER_Y - 5)
    .lineWidth(0.6)
    .strokeColor(COLORS.borderLight)
    .stroke();
  doc.font(fonts.mono).fontSize(6.5).fillColor(COLORS.muted).text(
    pageInfo ? `Page ${pageInfo.pageNum} / ${pageInfo.totalPages} · ${code} (AR)` : `${code} (AR) · ProfEPS.ma`,
    MARGIN_X,
    FOOTER_Y,
    { width: CONTENT_W * 0.34, align: 'left', lineBreak: false }
  );
  drawRtlTextBlock(doc, 'الدليل البيداغوجي الشامل للتربية البدنية (أكثر من 300 وضعية تعليمية) · ProfEPS.ma', MARGIN_X + CONTENT_W * 0.34, FOOTER_Y - 1.5, {
    arFont: fonts.arBold,
    fallbackFont: fonts.bold,
    fontSize: 6.7,
    width: CONTENT_W * 0.66,
    align: 'right',
    color: COLORS.ink,
  });
  doc.restore();
}

function drawThematicIndexPage(doc: PDFKit.PDFDocument, fonts: FontSet) {
  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8.5).fillColor(COLORS.cobalt).text('REPÉRAGE RAPIDE PAR DOMINANTE MOTRICE & TACTIQUE', MARGIN_X, y);
  y += 12;
  doc.font(fonts.bold).fontSize(18).fillColor(COLORS.ink).text('Index Thématique Transversal (+300 Fiches)', MARGIN_X, y);
  y += 26;
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.6).stroke(COLORS.ink);
  y += 12;

  const availH = FOOTER_Y - 14 - y;
  const gap = 8;
  const cardH = Math.floor((availH - gap * (THEMATIC_INDEX_GROUPS.length - 1)) / THEMATIC_INDEX_GROUPS.length);

  THEMATIC_INDEX_GROUPS.forEach((grp, idx) => {
    const cy = y + idx * (cardH + gap);
    doc.lineWidth(0.8).roundedRect(MARGIN_X, cy, CONTENT_W, cardH, 4).fillAndStroke(COLORS.bgCream, COLORS.border);
    doc.font(fonts.bold).fontSize(9.5).fillColor(COLORS.ink).text(`${idx + 1}. ${grp.axis}`, MARGIN_X + 12, cy + 10, {
      width: CONTENT_W - 24,
    });
    doc.font(fonts.monoBold).fontSize(8).fillColor(COLORS.cobalt).text(grp.refs, MARGIN_X + 12, cy + 27, {
      width: CONTENT_W - 24,
    });
    doc.font(fonts.regular).fontSize(8).fillColor(COLORS.muted).text(grp.desc, MARGIN_X + 12, cy + 42, {
      width: CONTENT_W - 24,
    });
  });

  drawFooter(doc, fonts, 'Page 635 / 650 · Index Thématique');
}

async function drawClassObservationGridPage(doc: PDFKit.PDFDocument, fonts: FontSet, chapter: EbookChapter) {
  const chapFmt = String(chapter.order).padStart(2, '0');
  const obsQrBuf = await getQrPngBuffer(OBSERVATION_GENERATOR_URL);
  const evalQrBuf = await getQrPngBuffer(EVALUATION_CALCULATOR_URL);
  const rawCriteriaLine =
    chapter.evaluationGrid.criteriaSummary ||
    `${chapter.evaluationGrid.criteria.map((c, i) => `${i + 1}) ${c.name}`).join(' · ')}.`;
  const criteriaLine = rawCriteriaLine.replace(/^Critères utilisés\s*:\s*/i, '');

  let y = MARGIN_TOP;
  doc.font(fonts.bold).fontSize(8).fillColor(COLORS.cobalt).text(
    `ANNEXE IMPRIMABLE (40 ÉLÈVES) · CHAPITRE ${chapFmt} (${chapter.shortCode})`,
    MARGIN_X,
    y
  );
  const titleText = `Grille de Classe — ${chapter.name}`;
  const gridTitleH = doc.font(fonts.bold).fontSize(15).heightOfString(titleText, { width: CONTENT_W - 210 });
  doc.font(fonts.bold).fontSize(15).fillColor(COLORS.ink).text(titleText, MARGIN_X, y + 10, {
    width: CONTENT_W - 210,
  });

  doc.font(fonts.mono).fontSize(7.4).fillColor(COLORS.muted).text(
    'Classe : ____________ · Date : ___/___/202_\nCycle : ________ · Séance N° : ____',
    A4_W - MARGIN_X - 205,
    y + 2,
    { width: 205, align: 'right', lineGap: 3 }
  );

  y += Math.max(10 + gridTitleH + 4, 31);
  doc.moveTo(MARGIN_X, y).lineTo(A4_W - MARGIN_X, y).lineWidth(1.5).stroke(COLORS.ink);
  y += 6;

  // Explicit Criteria Summary Bar
  const critH = 22;
  doc.lineWidth(0.6).roundedRect(MARGIN_X, y, CONTENT_W, critH, 2.5).fillAndStroke(COLORS.bgBlueSoft, '#DBEAFE');
  doc.font(fonts.bold).fontSize(6.8).fillColor(COLORS.cobalt).text('Critères utilisés : ', MARGIN_X + 6, y + 5, {
    continued: true,
    width: CONTENT_W - 12,
  });
  doc.font(fonts.regular).fillColor(COLORS.ink).text(criteriaLine, { width: CONTENT_W - 12 });
  y += critH + 6;

  // 40-Student Printable Table
  const dualBarH = 42;
  const tblAvailH = FOOTER_Y - 12 - dualBarH - 8 - y;
  const headH = 21;
  const rowH = (tblAvailH - headH) / 40;
  const colWidths = [20, 128, 42, 65, 65, 65, 65, 39, 30, 28.28]; // sum = 547.28

  const headers = [
    'N°',
    'Nom & Prénom',
    chapter.evaluationGrid.perfLabel,
    ...chapter.evaluationGrid.criteria.map((c) => c.name),
    chapter.evaluationGrid.procLabel,
    'Comp.',
    '/20',
  ];

  let cx = MARGIN_X;
  headers.forEach((hText, idx) => {
    const cw = colWidths[idx];
    doc.rect(cx, y, cw, headH).fillAndStroke(COLORS.ink, '#334155');
    doc.font(fonts.bold).fontSize(6.1).fillColor(COLORS.white).text(hText, cx + 1.5, y + 4, {
      width: cw - 3,
      align: idx === 1 ? 'left' : 'center',
    });
    if (idx >= 3 && idx <= 6) {
      doc.font(fonts.regular).fontSize(5.2).fillColor('#CBD5E1').text('✓ / ✗', cx, y + 13, {
        width: cw,
        align: 'center',
      });
    }
    cx += cw;
  });
  y += headH;

  for (let r = 0; r < 40; r++) {
    const ry = y + r * rowH;
    const bg = r % 2 === 0 ? COLORS.white : COLORS.bgCream;
    cx = MARGIN_X;
    for (let idx = 0; idx < colWidths.length; idx++) {
      const cw = colWidths[idx];
      doc.lineWidth(0.45).rect(cx, ry, cw, rowH).fillAndStroke(bg, COLORS.border);
      if (idx === 0) {
        doc.font(fonts.monoBold).fontSize(6.3).fillColor(COLORS.ink).text(String(r + 1), cx, ry + (rowH - 6.5) / 2, {
          width: cw,
          align: 'center',
          lineBreak: false,
        });
      } else if (idx >= 3 && idx <= 6) {
        const bSize = 5.2;
        const by = ry + (rowH - bSize) / 2;
        doc.lineWidth(0.5).rect(cx + cw * 0.28, by, bSize, bSize).stroke('#64748B');
        doc.lineWidth(0.5).rect(cx + cw * 0.62, by, bSize, bSize).stroke('#64748B');
      }
      cx += cw;
    }
  }

  // Dual QR Footer Bar
  const barY = y + 40 * rowH + 6;
  const halfW = (CONTENT_W - 8) / 2;
  doc.lineWidth(0.7).roundedRect(MARGIN_X, barY, halfW, dualBarH, 3).fillAndStroke(COLORS.bgBluePale, COLORS.border);
  doc.image(obsQrBuf, MARGIN_X + halfW - 38, barY + 4, { width: 34, height: 34 });
  doc.font(fonts.bold).fontSize(7.2).fillColor(COLORS.cobalt).text('Observation (Générateur de Grilles)', MARGIN_X + 8, barY + 7);
  doc.font(fonts.monoBold).fontSize(7).fillColor(COLORS.cobalt).text('profeps.ma/generateur.html', MARGIN_X + 8, barY + 21, {
    underline: true,
    link: OBSERVATION_GENERATOR_URL,
  });

  const rxBar = MARGIN_X + halfW + 8;
  doc.lineWidth(0.7).roundedRect(rxBar, barY, halfW, dualBarH, 3).fillAndStroke(COLORS.bgAmberSoft, COLORS.border);
  doc.image(evalQrBuf, rxBar + halfW - 38, barY + 4, { width: 34, height: 34 });
  doc.font(fonts.bold).fontSize(7.2).fillColor(COLORS.amber).text('Évaluation (Calculateur de Note)', rxBar + 8, barY + 7);
  doc.font(fonts.monoBold).fontSize(7).fillColor(COLORS.amber).text('profeps.ma/calculateur-note-eps-maroc.html', rxBar + 8, barY + 21, {
    underline: true,
    link: EVALUATION_CALCULATOR_URL,
  });

  drawFooter(doc, fonts, `Page ${635 + chapter.order} / 650 · Annexe ${chapter.shortCode}`);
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
      Title: 'Le Grand Guide EPS : +300 Situations d’Apprentissages — Édition Bilingue FR / Arabe Fossha',
      Author: 'Abdelkhalek ELBOUDANI — ProfEPS.ma',
      Subject: '15 Disciplines APS (incl. PPG & Jeux Ludiques) × 20 Fiches FR + 20 Pages AR + Grilles 40 Élèves · OP 2007/2009',
      Keywords: 'EPS, Maroc, Situations apprentissages, PPG, Jeux Ludiques, Arabe Fossha, OP 2007, OP 2009, ProfEPS, Abdelkhalek ELBOUDANI',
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
    return pageCount;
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
    addA4Page();
    await drawArabicSituationSheetPage(doc, fonts, handball, handball.situations[0]);
  } else if (options.scope === 'book') {
    filename = 'Le_Grand_Guide_EPS_300_Situations.pdf';

    addA4Page();
    drawCoverPage(doc, fonts);
    doc.addNamedDestination('cover', 'Fit');
    doc.outline.addItem('Couverture — +300 Situations d’Apprentissages (650 Pages FR/AR)');

    addA4Page();
    await drawMethodologyPage(doc, fonts);
    doc.addNamedDestination('method', 'Fit');
    doc.outline.addItem('Mode d’Emploi, Auteur & Légende Unifiée');

    addA4Page();
    await drawBibliographyPage(doc, fonts);
    doc.addNamedDestination('biblio', 'Fit');
    doc.outline.addItem('Bibliographie & Référentiels Officiels');

    addA4Page();
    drawTocPage(doc, fonts, true);
    doc.addNamedDestination('toc', 'Fit');
    doc.outline.addItem('Sommaire Général (650 Pages FR/AR)');

    for (const chap of EBOOK_CHAPTERS) {
      addA4Page();
      await drawChapterOverviewPage(doc, fonts, chap);
      doc.addNamedDestination(`chap_${chap.id}`, 'Fit');
      const chapNode = doc.outline.addItem(`${String(chap.order).padStart(2, '0')}. ${chap.name} (${chap.shortCode})`, {
        expanded: false,
      });
      chapNode.addItem('Cycle 12 Séances & Règlement');

      addA4Page();
      await drawChapterGridAndSafetyPage(doc, fonts, chap);
      chapNode.addItem('Sécurité & Grille 1 Ligne');

      for (const sit of chap.situations) {
        const numFmt = String(sit.number).padStart(2, '0');
        const frPage = addA4Page();
        await drawSituationSheetPage(doc, fonts, chap, sit, { pageNum: frPage, totalPages: 650 });
        doc.addNamedDestination(`sheet_${sit.id}`, 'Fit');
        chapNode.addItem(`${chap.shortCode}-${numFmt} (FR) · ${sit.title}`);

        const arPage = addA4Page();
        await drawArabicSituationSheetPage(doc, fonts, chap, sit, { pageNum: arPage, totalPages: 650 });
        doc.addNamedDestination(`sheet_${sit.id}_ar`, 'Fit');
        chapNode.addItem(`${chap.shortCode}-${numFmt} (AR) · ${sit.arabic?.titleAr || sit.title}`);
      }
    }

    addA4Page();
    drawThematicIndexPage(doc, fonts);
    doc.addNamedDestination('index', 'Fit');
    doc.outline.addItem('Index Thématique Transversal');

    const annexesNode = doc.outline.addItem('Annexes : 15 Grilles de Classe (40 Élèves)', { expanded: false });
    for (const chap of EBOOK_CHAPTERS) {
      addA4Page();
      await drawClassObservationGridPage(doc, fonts, chap);
      doc.addNamedDestination(`cgrid_${chap.id}`, 'Fit');
      annexesNode.addItem(`Grille 40 Élèves — ${chap.name} (${chap.shortCode})`);
    }
  } else if (options.scope === 'chapter') {
    const chap = EBOOK_CHAPTERS.find((c) => c.id === options.chapterId) || EBOOK_CHAPTERS[0];
    filename = `Le_Grand_Guide_EPS_Chapitre_${String(chap.order).padStart(2, '0')}_${chap.shortCode}.pdf`;
    addA4Page();
    await drawChapterOverviewPage(doc, fonts, chap);
    doc.outline.addItem(`${chap.name} — Cycle 12 Séances`);

    addA4Page();
    await drawChapterGridAndSafetyPage(doc, fonts, chap);
    doc.outline.addItem(`${chap.name} — Sécurité & Grille 1 Ligne`);

    for (const sit of chap.situations) {
      const numFmt = String(sit.number).padStart(2, '0');
      const frPage = addA4Page();
      await drawSituationSheetPage(doc, fonts, chap, sit, { pageNum: frPage, totalPages: 43 });
      doc.outline.addItem(`${chap.shortCode}-${numFmt} (FR) · ${sit.title}`);

      const arPage = addA4Page();
      await drawArabicSituationSheetPage(doc, fonts, chap, sit, { pageNum: arPage, totalPages: 43 });
      doc.outline.addItem(`${chap.shortCode}-${numFmt} (AR) · ${sit.arabic?.titleAr || sit.title}`);
    }

    addA4Page();
    await drawClassObservationGridPage(doc, fonts, chap);
    doc.outline.addItem(`${chap.name} — Annexe Grille 40 Élèves`);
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
    } else if (options.frontPage === 'biblio') {
      filename = 'Le_Grand_Guide_EPS_Bibliographie.pdf';
      addA4Page();
      await drawBibliographyPage(doc, fonts);
    } else if (options.frontPage === 'toc') {
      filename = 'Le_Grand_Guide_EPS_Sommaire.pdf';
      addA4Page();
      drawTocPage(doc, fonts, false);
    } else if (options.frontPage === 'index') {
      filename = 'Le_Grand_Guide_EPS_Index.pdf';
      addA4Page();
      drawThematicIndexPage(doc, fonts);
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
      } else if (options.chapterPage === 'classgrid') {
        filename = `Le_Grand_Guide_EPS_${chap.shortCode}_Grille_40_Eleves.pdf`;
        addA4Page();
        await drawClassObservationGridPage(doc, fonts, chap);
      } else {
        const sitNum = Math.min(20, Math.max(1, Math.floor(options.sheetNum || 1)));
        const sit = chap.situations.find((s) => s.number === sitNum) || chap.situations[0];
        const numFmt = String(sit.number).padStart(2, '0');
        const lang = options.lang ?? 'both';
        if (lang === 'ar') {
          filename = `Le_Grand_Guide_EPS_${chap.shortCode}-${numFmt}_AR.pdf`;
          addA4Page();
          await drawArabicSituationSheetPage(doc, fonts, chap, sit);
        } else if (lang === 'fr') {
          filename = `Le_Grand_Guide_EPS_${chap.shortCode}-${numFmt}_FR.pdf`;
          addA4Page();
          await drawSituationSheetPage(doc, fonts, chap, sit);
        } else {
          filename = `Le_Grand_Guide_EPS_${chap.shortCode}-${numFmt}_FR_AR.pdf`;
          addA4Page();
          await drawSituationSheetPage(doc, fonts, chap, sit);
          addA4Page();
          await drawArabicSituationSheetPage(doc, fonts, chap, sit);
        }
      }
    }
  }

  doc.end();
  const buffer = await donePromise;
  return { buffer, pageCount, filename };
}
