// Schreibt zu jedem Installer (MSI, EXE, DMG) eine Datei `<name>.sha256` im Format von
// `sha256sum`, damit Nutzer den Download prüfen können. Andere Bundle-Dateien (App-Ordner,
// Update-Pakete mit eigener Signatur) werden übersprungen.
// Aufruf: node checksums.mjs '<JSON-Liste der Pfade>' – die Liste kommt aus `artifactPaths`
// von tauri-action. Gibt die geschriebenen Pfade zeilenweise aus.
import { createHash } from 'node:crypto';
import { readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const INSTALLER = /\.(msi|exe|dmg)$/i;

export function isInstaller(path) {
  return INSTALLER.test(path) && statSync(path).isFile();
}

export function sha256Line(path) {
  const hash = createHash('sha256').update(readFileSync(path)).digest('hex');
  return `${hash}  ${basename(path)}\n`;
}

export function writeChecksums(paths) {
  const written = [];
  for (const path of paths.filter(isInstaller)) {
    const target = `${path}.sha256`;
    writeFileSync(target, sha256Line(path));
    written.push(target);
  }
  return written;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const paths = JSON.parse(process.argv[2] ?? '[]');
  if (!Array.isArray(paths) || !paths.every((p) => typeof p === 'string'))
    throw new Error('Erwartet eine JSON-Liste von Pfaden');
  const written = writeChecksums(paths);
  if (written.length === 0) throw new Error('Kein Installer gefunden');
  console.log(written.join('\n'));
}
