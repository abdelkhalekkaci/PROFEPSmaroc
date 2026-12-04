import fs from 'fs';
import path from 'path';
import { buildEbookPdfBuffer } from '../src/utils/ebookPdfGenerator';

async function main() {
  const start = Date.now();
  console.log('Generating complete 650-page bilingual PDF for Le Grand Guide EPS (+300 Situations FR/AR)...');
  const { buffer, pageCount, filename } = await buildEbookPdfBuffer({ scope: 'book' });
  if (pageCount !== 650) {
    throw new Error(`Expected exactly 650 pages, got ${pageCount}`);
  }
  const elapsed = ((Date.now() - start) / 1000).toFixed(2);

  const exportDir = path.resolve(process.cwd(), 'exports');
  fs.mkdirSync(exportDir, { recursive: true });
  const exportPath = path.join(exportDir, filename);
  fs.writeFileSync(exportPath, buffer);

  const artifactDirs = [
    path.resolve(process.cwd(), '.aistudio/artifacts/brain/4e9d3c0c-fb98-42e9-92e3-26e5846ee572'),
    path.resolve(process.cwd(), '.aistudio/artifacts/brain/b68e5f66-6401-4dfb-95ec-b2c290f208d2'),
  ];
  let artifactPath = '';
  for (const dir of artifactDirs) {
    if (fs.existsSync(dir)) {
      artifactPath = path.join(dir, filename);
      fs.writeFileSync(artifactPath, buffer);
    }
  }

  console.log(
    JSON.stringify(
      {
        filename,
        pageCount,
        sizeBytes: buffer.length,
        sizeMB: (buffer.length / (1024 * 1024)).toFixed(2),
        elapsedSec: elapsed,
        exportPath,
        artifactPath,
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error('Failed to generate PDF:', err);
  process.exit(1);
});
