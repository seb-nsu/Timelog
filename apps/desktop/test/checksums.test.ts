// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { sha256Line, writeChecksums } from '../scripts/checksums.mjs';

const dir = () => mkdtempSync(join(tmpdir(), 'checksums-'));

describe('Prüfsummen für Installer', () => {
  it('schreibt die SHA-256 im Format von sha256sum', () => {
    const file = join(dir(), 'TimeLog_0.1.0_x64_de-DE.msi');
    writeFileSync(file, 'abc');
    // Bekannter Testwert aus FIPS 180-2 für "abc"
    expect(sha256Line(file)).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad  TimeLog_0.1.0_x64_de-DE.msi\n',
    );
  });

  it('nimmt nur Installer, keine Update-Pakete, Signaturen oder Ordner', () => {
    const d = dir();
    const msi = join(d, 'a.msi');
    const dmg = join(d, 'b_aarch64.dmg');
    const sig = join(d, 'a.msi.sig');
    const update = join(d, 'TimeLog.app.tar.gz');
    const app = join(d, 'TimeLog.app');
    for (const f of [msi, dmg, sig, update]) writeFileSync(f, f);
    mkdirSync(app);

    const written = writeChecksums([msi, sig, update, app, dmg]);

    expect(written).toEqual([`${msi}.sha256`, `${dmg}.sha256`]);
    expect(readFileSync(`${dmg}.sha256`, 'utf8')).toMatch(/^[0-9a-f]{64} {2}b_aarch64\.dmg\n$/);
  });
});
