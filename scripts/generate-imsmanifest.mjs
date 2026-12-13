import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const MANIFEST_PATH = path.join(DIST_DIR, 'imsmanifest.xml');

const MANIFEST_ID = 'mathe-reihen-advent-scorm12';
const ORG_ID = 'org-mathe-reihen-advent';
const ITEM_ID = 'item-mathe-reihen-advent';
const RESOURCE_ID = 'res-mathe-reihen-advent';
const COURSE_TITLE = 'Math Advent Calendar – Functions';

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function collectFilesRecursively(dirPath, baseDir = dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) {
      continue;
    }
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectFilesRecursively(fullPath, baseDir));
    } else if (entry.isFile()) {
      const relativePosix = path
        .relative(baseDir, fullPath)
        .split(path.sep)
        .join('/');

      if (relativePosix === 'imsmanifest.xml' || relativePosix.endsWith('.zip')) {
        continue;
      }
      results.push(relativePosix);
    }
  }

  return results;
}

function buildManifestXml(files) {
  const sortedFiles = [...files].sort((a, b) => {
    if (a === 'index.html') return -1;
    if (b === 'index.html') return 1;
    return a.localeCompare(b);
  });

  const fileElements = sortedFiles
    .map((filePath) => `      <file href="${escapeXml(filePath)}" />`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="${escapeXml(MANIFEST_ID)}" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                      http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd
                      http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>1.2</schemaversion>
  </metadata>
  <organizations default="${escapeXml(ORG_ID)}">
    <organization identifier="${escapeXml(ORG_ID)}">
      <title>${escapeXml(COURSE_TITLE)}</title>
      <item identifier="${escapeXml(ITEM_ID)}" identifierref="${escapeXml(RESOURCE_ID)}" isvisible="true">
        <title>${escapeXml(COURSE_TITLE)}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="${escapeXml(RESOURCE_ID)}" type="webcontent" adlcp:scormtype="sco" href="index.html">
${fileElements}
    </resource>
  </resources>
</manifest>
`;
}

function main() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('Fehler: dist-Verzeichnis wurde nicht gefunden. Bitte zuerst "vite build" ausführen.');
    process.exit(1);
  }

  const indexPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.error('Fehler: dist/index.html wurde nicht gefunden.');
    process.exit(1);
  }

  const discoveredFiles = collectFilesRecursively(DIST_DIR);
  if (discoveredFiles.length === 0) {
    console.error('Fehler: Keine Build-Dateien im dist-Verzeichnis gefunden.');
    process.exit(1);
  }

  const manifestXml = buildManifestXml(discoveredFiles);
  fs.writeFileSync(MANIFEST_PATH, manifestXml, 'utf8');

  console.log(`SCORM-1.2-Manifest erfolgreich erstellt: ${MANIFEST_PATH}`);
  console.log(`Eingetragene Dateien (${discoveredFiles.length}):`);
  discoveredFiles.sort().forEach((file) => {
    console.log(`  - ${file}`);
  });
}

main();
