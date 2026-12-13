import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import JSZip from 'jszip';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const RELEASE_DIR = path.join(ROOT_DIR, 'release');
const OUTPUT_ZIP_PATH = path.join(RELEASE_DIR, 'mathe-reihen-advent-scorm12.zip');

function addDirectoryContentsToZip(zipInstance, currentDir, baseDir = currentDir) {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  let count = 0;

  for (const entry of entries) {
    if (entry.name.startsWith('.')) {
      continue;
    }

    const fullPath = path.join(currentDir, entry.name);
    const relativePosix = path
      .relative(baseDir, fullPath)
      .split(path.sep)
      .join('/');

    // Never package ZIP files into themselves
    if (relativePosix.endsWith('.zip')) {
      continue;
    }

    if (entry.isDirectory()) {
      count += addDirectoryContentsToZip(zipInstance, fullPath, baseDir);
    } else if (entry.isFile()) {
      const content = fs.readFileSync(fullPath);
      zipInstance.file(relativePosix, content);
      count += 1;
    }
  }

  return count;
}

async function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('Fehler: dist-Verzeichnis fehlt. Bitte zuerst "npm run build" ausführen.');
    process.exit(1);
  }

  const requiredFiles = ['index.html', 'imsmanifest.xml'];
  for (const required of requiredFiles) {
    const filePath = path.join(DIST_DIR, required);
    if (!fs.existsSync(filePath)) {
      console.error(`Fehler: Pflichtdatei dist/${required} fehlt.`);
      process.exit(1);
    }
  }

  const assetsDir = path.join(DIST_DIR, 'assets');
  if (!fs.existsSync(assetsDir) || !fs.statSync(assetsDir).isDirectory()) {
    console.error('Fehler: dist/assets-Verzeichnis fehlt.');
    process.exit(1);
  }

  fs.mkdirSync(RELEASE_DIR, { recursive: true });

  const zip = new JSZip();
  const fileCount = addDirectoryContentsToZip(zip, DIST_DIR);

  const zipBuffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 9 }
  });

  fs.writeFileSync(OUTPUT_ZIP_PATH, zipBuffer);

  const sizeKb = (zipBuffer.length / 1024).toFixed(1);
  console.log(`SCORM-1.2-ZIP erfolgreich erstellt: ${OUTPUT_ZIP_PATH}`);
  console.log(`Verpackte Dateien im Archiv-Hauptverzeichnis: ${fileCount} (${sizeKb} KB)`);
}

main().catch((error) => {
  console.error('Fehler beim Verpacken des SCORM-Archivs:', error);
  process.exit(1);
});
