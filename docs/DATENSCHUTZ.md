# Datenschutzerklärung TimeLog

> **Entwurf, Stand 30.12.2026, keine Rechtsberatung.** Beschrieben ist, was der Code in diesem
> Repository tut. Vor dem ersten Release fehlen noch die Kontaktangaben und eine rechtliche
> Prüfung (👤, siehe [Offene Punkte](#offene-punkte-vor-der-veröffentlichung)).
>
> **English version:** [Privacy policy](#privacy-policy-english)

Diese Erklärung gilt für die TimeLog-Apps (Windows, macOS, Android, iOS) und den TimeLog-Server.

## Das Wichtigste

- TimeLog erfasst **Zeitpunkte**: Gerät eingeschaltet, heruntergefahren, gesperrt, aktiv, mit dem
  Arbeitsnetz verbunden, Zeit von Hand eingetragen.
- TimeLog erfasst **keine Inhalte**: keine Tastatureingaben, keine Bildschirmfotos, keine benutzten
  Programme oder Webseiten.
- Die Apps senden **keine Koordinaten** an den Server und speichern keine fremden Netznamen.
- Es gibt keine Werbung, keine Analyse- und keine Absturzdienste.
- Deine Zeiten gehen nur an den TimeLog-Server, den du bei der Anmeldung selbst angibst. Die
  Handy-App läuft auf Wunsch ganz ohne Server („Nur lokal“).

## Wer ist verantwortlich?

| Nutzung | Verantwortlich im Sinne der DSGVO |
| --- | --- |
| Mit einem Server deiner Firma | dein Arbeitgeber als Betreiber des Servers |
| Mit einem Server, den du oder jemand anderes betreibt | der Betreiber dieses Servers |
| Handy-App „Nur lokal“ | niemand außer dir hat Zugriff; die Zeiten bleiben auf dem Gerät |

Das TimeLog-Projekt betreibt keinen Server für Nutzer und erhält keine Arbeitszeiten. Wer einen
Server betreibt, braucht eine eigene Datenschutzerklärung mit seinen Kontaktdaten und kann diese
hier als Vorlage nehmen.

Kontakt zum Projekt: 👤 _Kontaktangaben vor der Veröffentlichung ergänzen._

## Was auf deinem Gerät gespeichert wird

- **Ereignisse und Aktiv-Spannen** in einer lokalen Datenbank, damit die Erfassung auch ohne Netz
  läuft.
- **Anmeldedaten** (Token, nicht das Passwort) im Schlüsselbund des Systems. Fehlt auf dem Rechner
  ein Schlüsselbund, liegen sie in der lokalen Datenbank.
- **iPhone, nur wenn du „Geofence für das Arbeitsende“ einrichtest:** Den Mittelpunkt des Bereichs
  verwaltet iOS. TimeLog speichert nur „betreten“ und „verlassen“.

## Was an den Server gesendet und dort gespeichert wird

| Daten | Wozu |
| --- | --- |
| Name, E-Mail-Adresse, Passwort (nur als Hash), Zeitzone, Bundesland, Rolle, Team | Konto, Anmeldung, Feiertage |
| Gerät: Art, Betriebssystem, Name, Sprache, letzter Kontakt | Geräteliste, Abmelden einzelner Geräte |
| Ereignisse mit Zeitpunkt, Zeitzone, Quelle und Gerät; Aktiv-Spannen | Berechnung der Arbeitszeit |
| Arbeitstage, Korrekturen mit Begründung, Bestätigungen, Freigaben | Nachweis der Arbeitszeit |
| Arbeitsnetz: dein Name dafür, Prüfwert der Netzwerk-Kennung (HMAC, nicht umkehrbar), Ort „Büro/Homeoffice/sonstiges“ | Arbeitsbeginn im Arbeitsnetz erkennen |
| WLAN-Name des Arbeitsnetzes, nur wenn du das Netz ausdrücklich über seinen Namen hinterlegst | wie oben |
| Sollzeiten, Abwesenheiten, Urlaub, Überstunden; Personalnummer, falls hinterlegt | Urlaubs- und Stundenkonto, Lohn-Export |

Die Server-Schnittstelle kennt zusätzlich eine Netz-Art mit den Koordinaten eines **Arbeitsorts**.
Keine der Apps benutzt sie.

Das Server-Protokoll enthält laut Konfiguration keine IP-Adressen, Namen oder E-Mail-Adressen. Zur
Abwehr von Passwort-Rateversuchen zählt der Server Anmeldeversuche je IP-Adresse; dieser Zähler wird
nicht in der Datenbank gespeichert.

**Was Vorgesetzte sehen:** je Tag Beginn, Ende, Pausen, Netto, Status und Hinweise. Sitzungsdetails,
Quellen, Rohereignisse und Gerätedaten sehen sie nicht.

## Verbindungen zu anderen Diensten

| Dienst | Wann | Was übertragen wird |
| --- | --- | --- |
| **GitHub** (Update-Prüfung) | veröffentlichte Desktop-App: eine Minute nach dem Start, dann täglich | Abruf einer Versionsdatei. GitHub sieht dabei technisch bedingt die IP-Adresse. Arbeitszeiten werden nicht übertragen. In dieser Version nicht abschaltbar. |
| **Google oder Microsoft Kalender** | nur, wenn du ihn verbindest | Termine werden nur gelesen. Gespeichert werden Beginn, Ende, Art und ein erkanntes Projekt, keine Titel, Teilnehmer oder Orte. |
| **Firebase Cloud Messaging (Google), Apple Push** | nur, wenn der Betreiber Push eingerichtet hat und du Mitteilungen erlaubst | Geräte-Token und Text der Rückfrage |
| **Personio** | nur, wenn die Firma die Übertragung auslöst | Arbeitsabschnitte je Tag; die Zuordnung läuft über die Personio-ID oder die E-Mail-Adresse |
| **Firmen-Anmeldung** (z. B. Entra ID, Google) | nur, wenn die Firma sie eingerichtet hat | Anmeldung über den Dienst der Firma |
| **E-Mail-Versand** des Betreibers | Bestätigung, Passwort-Reset, Einladung | E-Mail-Adresse und Link |

## Wie lange Daten bleiben

- **Privatkonto:** bis du es löschst, dann sofort vollständig gelöscht.
- **Firmenkonto:** Beim Löschen werden Name und E-Mail-Adresse sofort entfernt. Arbeitszeiten bleiben
  bis zum Ende der Aufbewahrungsfrist (Standard 2 Jahre, siehe § 16 Abs. 2 ArbZG; vom Betreiber
  einstellbar) und werden dann automatisch gelöscht.
- **Kalendertermine:** rund 13 Monate. **Rückfragen:** 90 Tage. **Abgelaufene Anmeldungen:** 7 Tage
  nach Ablauf.
- **Änderungsprotokoll der Firmenversion (Audit-Log) und Einladungen:** Hier gibt es noch keine
  automatische Löschung.
- **Sicherungen:** Das mitgelieferte Skript löscht sie nach 30 Tagen (einstellbar).

## Deine Rechte

Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und
Widerspruch sowie auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde. Ansprechpartner ist der
Betreiber des Servers. In TimeLog selbst kannst du:

- deine Daten als Datei abrufen und dein Konto löschen (Handy-App: Einstellungen → Datenschutz),
- Zeiten mit Begründung korrigieren,
- die Automatik je Auslöser und den Autostart abschalten,
- in der Handy-App ohne Konto alle Daten auf dem Gerät löschen.

## Rechtsgrundlage

👤 _Mit einem Juristen festlegen._ Annahme für den Entwurf: Im Arbeitsverhältnis die gesetzliche
Pflicht zur Arbeitszeiterfassung (Art. 6 Abs. 1 lit. c DSGVO) und das Beschäftigungsverhältnis, bei
privater Nutzung der Vertrag (Art. 6 Abs. 1 lit. b DSGVO), für Kalender, Standort und Mitteilungen
deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).

## Offene Punkte vor der Veröffentlichung

- [ ] 👤 Kontaktangaben eintragen
- [ ] 👤 Rechtsgrundlagen und Text rechtlich prüfen lassen
- [ ] Update-Prüfung abschaltbar machen und die Erklärung bei der Einrichtung verlinken
      (Forderung der SignPath Foundation, siehe [RELEASE.md](RELEASE.md))
- [ ] Löschfrist für Audit-Log und Einladungen festlegen (👤) und einbauen

---

## Privacy policy (English)

> **Draft, as of 30 December 2026. Not legal advice.** The German text above is authoritative.

This policy covers the TimeLog apps (Windows, macOS, Android, iOS) and the TimeLog server.

**In short.** TimeLog records points in time: device started, shut down, locked, active, connected to
the work network, time entered by hand. It does not record keystrokes, screenshots, used programs or
visited websites. The apps send no coordinates to the server. There is no advertising, analytics or
crash reporting.

**Who is responsible.** The TimeLog project runs no server for users and receives no working times.
Your data goes only to the TimeLog server you enter when signing in; its operator (for example your
employer) is the controller. The mobile app can also be used without any server (“local only”).

**What is sent to that server.** Account data (name, email, password hash, time zone, state, role,
team), device data (type, operating system, name, language, last contact), events and activity spans
with time, time zone and source, the resulting working days, corrections and approvals, target hours,
absences and leave, and a non-reversible check value (HMAC) of your work network. The Wi-Fi name is
stored only if you explicitly register the network by name.

**Connections to other services.**

- **GitHub:** the released desktop app checks for updates one minute after start and then once a day.
  GitHub technically sees your IP address; no working times are sent. This check cannot be switched
  off in this version.
- **Google or Microsoft calendar:** only if you connect it, read-only; titles, attendees and places
  are not stored.
- **Push services of Google and Apple, Personio, company sign-in, email delivery:** only if the
  operator of the server has set them up.

**Retention.** Private accounts are deleted completely and at once on request. For company accounts,
name and email address are removed at once; working times are kept until the retention period ends
(default two years). Calendar entries are kept for about 13 months, prompts for 90 days. The audit log
and invitations have no automatic deletion yet.

**Your rights.** Access, rectification, erasure, restriction, portability, objection and a complaint
to a supervisory authority. Please contact the operator of your server. The mobile app offers data
export and account deletion under Settings → Privacy.

**Contact.** _To be added before publication._
