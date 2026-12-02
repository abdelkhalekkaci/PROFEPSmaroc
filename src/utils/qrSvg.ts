import QRCode from 'qrcode';

const qrCache = new Map<string, string>();

/**
 * Generates a deterministic, scannable SVG matrix for any ProfEPS.ma URL.
 */
export function getQrMatrix(url: string): { size: number; modules: boolean[] } {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' });
  const size = qr.modules.size;
  const data = qr.modules.data;
  const modules: boolean[] = [];
  for (let i = 0; i < data.length; i++) {
    modules.push(Boolean(data[i]));
  }
  return { size, modules };
}

export function getQrSvgDataUri(url: string): string {
  const cached = qrCache.get(url);
  if (cached) return cached;
  const { size, modules } = getQrMatrix(url);
  const rects: string[] = [];
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (modules[y * size + x]) {
        rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="#0E1633"/>`);
      }
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${size + 4} ${size + 4}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${size + 4}" height="${size + 4}" fill="#FFFFFF"/>${rects.join('')}</svg>`;
  const uri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  qrCache.set(url, uri);
  return uri;
}
