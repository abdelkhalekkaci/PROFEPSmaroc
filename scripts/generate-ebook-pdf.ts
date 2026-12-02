import fs from 'fs';
import path from 'path';
import { buildEbookPdfBuffer } from '../src/utils/ebookPdfGenerator';

async function main() {
  const start = Date.now();
  console.log('Generating complete 333-page PDF for Le Grand Guide EPS...');
  const { buffer, pageCount, filename } = await buildEbookPdfBuffer({ scope: 'book' });
  const elapsed = ((Date.now() - start) / 1000).toFixed(2);

  const exportDir = path.resolve(process.cwd(), 'exports');
  fs.mkdirSync(exportDir, { recursive: true });
  const exportPath = path.join(exportDir, filename);
  fs.writeFileSync(exportPath, buffer);

  const artifactDir = path.resolve(
    process.cwd(),
    '.aistudio/artifacts/brain/5dc8e690-4349-4312-be8d-5a5688d4513b'
  );
  let artifactPath = '';
  if (fs.existsSync(artifactDir)) {
    artifactPath = path.join(artifactDir, filename);
    fs.writeFileSync(artifactPath, buffer);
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
