# Desktop-Release

Der Workflow `.github/workflows/release.yml` baut signierte Pakete für Windows (MSI) und macOS
(DMG, Apple Silicon und Intel) und legt sie als **Entwurf** eines GitHub-Release ab. Er läuft nur
manuell (*Actions → Release Desktop → Run workflow*) oder bei einem Tag `desktop-v*`, also nie bei
normalen Pushes.

## Ablauf

1. Version in `apps/desktop/src-tauri/tauri.conf.json`, `apps/desktop/package.json` und
   `apps/desktop/src-tauri/Cargo.toml` erhöhen und committen.
2. Tag setzen: `git tag desktop-v0.2.0 && git push origin desktop-v0.2.0`.
3. Den Release-Entwurf prüfen (Pakete installieren, siehe 👤 unten) und veröffentlichen. Erst
   dann zeigt `releases/latest/download/latest.json` auf die neue Version, und installierte
   Apps aktualisieren sich (Prüfung eine Minute nach dem Start, dann täglich).

## Einmalige Einrichtung

### Update-Signatur (Pflicht)

```sh
pnpm --filter @timelog/desktop tauri signer generate -w ~/.tauri/timelog.key
```

| Wo | Name | Inhalt |
| --- | --- | --- |
| Secret | `TAURI_SIGNING_PRIVATE_KEY` | Inhalt von `~/.tauri/timelog.key` |
| Secret | `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` | Passwort des Schlüssels |
| Variable | `UPDATER_PUBKEY` | Inhalt von `~/.tauri/timelog.key.pub` |
| Variable | `UPDATER_ENDPOINT` | optional; Standard: `latest.json` des neuesten GitHub-Release |

Der private Schlüssel gehört zusätzlich in einen Passwort-Tresor. Geht er verloren, können
installierte Apps keine Updates mehr annehmen und müssen neu installiert werden.

`apps/desktop/scripts/release-config.mjs` schreibt daraus beim Build
`src-tauri/release.conf.json` (`plugins.updater`, `bundle.createUpdaterArtifacts`). Ohne diese
Datei, also in Entwicklungs-Builds, ist der Updater aus.

### macOS: Developer ID und Notarisierung

Voraussetzung ist ein Apple-Developer-Konto (Organisation).

| Secret | Inhalt |
| --- | --- |
| `APPLE_CERTIFICATE` | Developer-ID-Application-Zertifikat als `.p12`, Base64 |
| `APPLE_CERTIFICATE_PASSWORD` | Passwort der `.p12` |
| `APPLE_SIGNING_IDENTITY` | z. B. `Developer ID Application: Firma GmbH (TEAMID)` |
| `APPLE_ID` | Apple-ID für die Notarisierung |
| `APPLE_PASSWORD` | app-spezifisches Passwort dieser Apple-ID |
| `APPLE_TEAM_ID` | Team-ID |

### Windows: Azure Artifact Signing

Voraussetzung ist ein Azure-Artifact-Signing-Konto (früher Trusted Signing) mit
Zertifikatsprofil und einer App-Registrierung mit der Rolle *Artifact Signing Certificate
Profile Signer*.

| Wo | Name | Inhalt |
| --- | --- | --- |
| Secret | `AZURE_CLIENT_ID`, `AZURE_CLIENT_SECRET`, `AZURE_TENANT_ID` | App-Registrierung |
| Variable | `WINDOWS_SIGN_COMMAND` | z. B. `artifact-signing-cli -e https://weu.codesigning.azure.net -a Konto -c Profil -d TimeLog %1` |

Ist `WINDOWS_SIGN_COMMAND` leer, entsteht ein unsigniertes MSI (SmartScreen warnt).

### Windows: SignPath Foundation (kostenlos, geprüft am 30.12.2026)

Die SignPath Foundation signiert Open-Source-Projekte kostenlos mit ihrem eigenen Zertifikat.
Grundlage sind ihre [Bedingungen](https://signpath.org/terms) (Seite ohne Datum oder Version,
abgerufen am 30.12.2026). Abgleich mit diesem Repository:

| Bedingung | Stand | Anmerkung |
| --- | --- | --- |
| Keine Schadsoftware, keine Hacking-Werkzeuge | erfüllt | |
| OSI-Lizenz, kein kommerzielles Dual-Licensing | erfüllt für eigenen Code | MIT. Annahme: Alle npm- und Cargo-Abhängigkeiten sind OSI-lizenziert; nicht maschinell geprüft. |
| Keine proprietären Bestandteile | Annahme erfüllt | Systembibliotheken sind erlaubt. |
| Aktiv gepflegt | erfüllt | |
| Bereits veröffentlicht, in der Form, die signiert werden soll | **nicht erfüllt** | Noch kein GitHub-Release. Zuerst ein unsigniertes Release veröffentlichen. |
| Funktion auf der Download-Seite beschrieben | teilweise | README beschreibt die App; der Release-Text nennt nur die Pakete. |
| Eigenes Projekt, eigene Binärdateien aus eigenem Quellcode | erfüllt | |
| Datenschutz: Datenübertragung an Systeme, die der Nutzer nicht selbst angibt, mit Datenschutzerklärung, Anzeige bei der Installation, abschaltbar | **offen** | Den TimeLog-Server gibt der Nutzer selbst an. Die Update-Prüfung bei GitHub nicht: Sie läuft täglich und ist nicht abschaltbar. Die [Datenschutzerklärung](DATENSCHUTZ.md) liegt als Entwurf vor. Es fehlen ein Schalter für die Update-Prüfung und der Link im Einrichtungsassistenten. |
| Änderungen am System ankündigen | Annahme erfüllt | Autostart ist ein sichtbarer Schalter in den Einstellungen. |
| Deinstallation | erfüllt | MSI ist über die Windows-Einstellungen entfernbar. |
| MFA für alle Teammitglieder (SignPath und GitHub) | 👤 | Von Sebastian zu bestätigen. |
| Rollen: Autoren, Reviewer, Freigebende | **offen** | Ein Maintainer. Ob eine Person alle Rollen halten darf, steht nicht in den Bedingungen; Annahme: bei der Bewerbung nachfragen. |
| Abschnitt „Code signing policy“ auf Startseite und Download-Seite | vorbereitet | Steht im README mit Rollen und Datenschutzerklärung. Der Pflichtsatz fehlt absichtlich, solange nichts signiert ist (siehe unten). |
| Produktname und Version per Metadaten-Regel erzwungen | vorbereitet | `productName` „TimeLog“ und `version` stehen in `tauri.conf.json`. |
| Nachprüfbarer Build, manuelle Freigabe je Release | vorbereitet | Der Build läuft schon in GitHub Actions; der Signaturschritt müsste auf SignPath umgestellt werden. |

**Ergebnis:** Derzeit nicht erfüllt. Es fehlen ein erstes veröffentlichtes Release, die
Kontaktangaben in der Datenschutzerklärung, ein Schalter für die Update-Prüfung und der Link zur
Datenschutzerklärung im Einrichtungsassistenten; Rollen und MFA muss Sebastian klären.

**Pflichtsatz:** Erst wenn SignPath das Projekt angenommen hat, ersetzt dieser Satz den Status im
README-Abschnitt „Code signing policy“ und kommt in den Text jedes Release:

> Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by
> [SignPath Foundation](https://signpath.org)

SignPath deckt nur Windows ab; für macOS bleibt die Developer ID von Apple nötig.

**Vergleich mit Azure Artifact Signing:** Azure ist sofort nutzbar und im Workflow schon
eingebaut, kostet aber ein Abo und setzt eine Identitätsprüfung voraus. SignPath ist kostenlos,
verlangt aber die Bedingungen oben, signiert unter dem Namen der SignPath Foundation statt unter
dem eigenen und verlangt eine manuelle Freigabe je Release.

### Prüfsummen

Nach dem Build schreibt `apps/desktop/scripts/checksums.mjs` zu jedem Installer (MSI, DMG) eine
Datei `<Installer>.sha256` im Format von `sha256sum` und lädt sie zum Release-Entwurf hoch.
Update-Pakete (`.app.tar.gz`) sind davon ausgenommen; sie tragen die Updater-Signatur `.sig`.

Prüfen nach dem Download:

```sh
shasum -a 256 -c TimeLog_0.2.0_aarch64.dmg.sha256   # macOS, Linux
```

```powershell
Get-FileHash .\TimeLog_0.2.0_x64_de-DE.msi -Algorithm SHA256   # Windows: mit der .sha256 vergleichen
```

Quellen: [tauri-action](https://github.com/tauri-apps/tauri-action),
[Updater](https://v2.tauri.app/plugin/updater/),
[macOS-Signierung](https://v2.tauri.app/distribute/sign/macos/),
[Windows-Signierung](https://v2.tauri.app/distribute/sign/windows/).

## 👤 Prüfung vor dem Veröffentlichen

- [ ] Windows: MSI installieren; Eigenschaften → Digitale Signaturen zeigt den Herausgeber;
      kein SmartScreen-Hinweis „Unbekannter Herausgeber“.
- [ ] macOS: DMG öffnen, App starten; `spctl -a -vv /Applications/TimeLog.app` meldet
      „accepted, source=Notarized Developer ID“.
- [ ] Update: ältere Version installieren, neue veröffentlichen, App starten; nach etwa einer
      Minute startet sie mit der neuen Version neu, die laufende Erfassung geht weiter.
- [ ] Anmeldung bleibt nach dem Update erhalten (Schlüsselbund).
- [ ] Zu jedem MSI und DMG liegt eine `.sha256` im Release; die Prüfung oben meldet „OK“.
