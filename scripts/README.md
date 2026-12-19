# Bilder für das Handbuch

Die Screenshots werden aufgenommen, nicht von Hand gemacht — sonst sind
sie nach dem nächsten Umbau der Oberfläche wieder veraltet, und niemand
weiß, welche.

```bash
pnpm install
ZUGANG="mail:passwort" node scripts/screenshots.mjs                   # alles, DE und EN
ZUGANG="mail:passwort" node scripts/screenshots.mjs --nur pos,events  # nur diese Motive
ZUGANG="mail:passwort" node scripts/screenshots.mjs --sprache de      # nur eine Sprache
```

Aufgenommen wird gegen **Staging** (`APP_URL` überschreibt das).

Passt der Chromium von Playwright nicht zur installierten Version, zeigt
`CHROMIUM_PATH` auf einen vorhandenen Browser:

```bash
CHROMIUM_PATH=~/.cache/ms-playwright/chromium-1247/chrome-linux64/chrome \
  ZUGANG="mail:passwort" node scripts/screenshots.mjs --nur tables
```

Je Sprache startet das Skript einen eigenen Browser mit passender
Systemsprache (`LANGUAGE`/`LANG`). Sonst zeigt Chromium Datums- und
Zeitfelder auch im deutschen Bild im US-Format an.

## Welches Konto

Entscheidend, und zweimal falsch gemacht:

- Es muss zu der Organisation gehören, in der **Testdaten** liegen.
  Sonst zeigen Kategorien, Produkte und Standorte nur Leerzustände, und
  der „Erstellen"-Knopf fehlt ganz.
- Es sollte ein **normales Administratorkonto** sein, kein Super-Admin:
  der sieht zusätzliche Menüpunkte, die kein Kunde je zu Gesicht bekommt.

Auf Staging passt `tour-test-140624@example.com` (Organisation *TSV
Musterstadt*).

## Integrationen

Die Bilder `integrations*` und `pos-card` setzen voraus, dass SumUp in der
Testorganisation **aktiv** ist und Demo-Zugangsdaten hat (beliebiger
`sup_sk_…`-Key, Merchant Code z. B. `MDOKU2026`). Die Kartenleser fragt das
Skript nicht bei SumUp ab, sondern täuscht einen gekoppelten Leser vor.
Dieselben Bilder liegen auch im Info-Fenster der Weboberfläche
(`openeos-web/public/integrations/screenshots/sumup/`).

## Beschriftung

In `screenshots.config.mjs` bekommt eine Aufnahme optional `hinweise`:

```js
hinweise: [{ auf: '.pos-cart-col', text: 'Warenkorb mit Summe und Bezahlen' }]
```

Daraus werden ein nummerierter Rahmen im Bild und eine Legende darunter.
Die Nummer sitzt links neben dem Rahmen, sonst darüber; verdeckt sie dort
Text (etwa bei großen Bereichen direkt unter einer Überschrift), setzt
`marke: 'innen'` sie in die obere linke Ecke innerhalb des Rahmens.
Die Nummern sollen den Schritten im Kapiteltext entsprechen — wenn du
den Text umstellst, stell die Reihenfolge hier mit um.

- `text` darf ein String sein oder `{ de: '…', en: '…' }` — nimm das
  zweite, sonst steht im englischen Bild eine deutsche Legende.
- `auf` darf auch eine Liste von Selektoren sein. Der Rahmen umschließt
  dann alle zusammen, etwa Speicherstatus und Umschalter daneben.
- Liegen zwei Marken direkt nebeneinander, verdeckt der Nummernkreis der
  zweiten die erste. Fass sie dann zu einer Marke zusammen.

## Weitere Felder einer Aufnahme

| Feld | Wofür |
|---|---|
| `vorbereiten(seite, { sprache })` | klickt, füllt aus, scrollt, bevor ausgelöst wird |
| `routen(seite, { sprache })` | Abfangregeln (`page.route`) vor dem Laden; nach der Aufnahme wieder entfernt |
| `ansicht: { breite, hoehe }` | andere Fenstergröße, z. B. Telefon 390×844 |
| `ohneAnmeldung` | Seite ohne Sitzung (Registrierung, öffentliche Helferseite) |

## Schreibschutz und nachgestellte Daten

Auf Staging darf eine Aufnahme nichts verändern. Deshalb:

- **`schreibschutz`** (in `screenshots.config.mjs`) als `routen` eintragen,
  wenn die Aufnahme klickt oder Dialoge ausfüllt: Alles außer Lesen an
  die API wird abgebrochen und im Log als `blockiert:` gemeldet. Dialoge
  werden nur ausgefüllt, nie abgeschickt; der Tischplan „Zelt A“ wird nur
  angeklickt, nie verschoben.
- **Registrierung, Schritt „nach dem Absenden“**: Die Anfrage
  `/auth/register` beantwortet die Aufnahme selbst. Ein echter POST legte
  ein Konto an.
- **Rabatt-Bons, Pfand-Typen, Inventuren** sind auf Staging leer. Echte
  Einträge erschienen sofort an der Kasse und veränderten deren Bilder;
  deshalb stellt `listeNachstellen` nur die Leseanfrage der Liste nach.
- **SumUp-Kartenleser** werden nachgestellt (siehe unten).
- **Dashboard** zeigt echte Zahlen mit Zeitraum „Heute“. Nimm es an einem
  Tag auf, an dem es Testbestellungen gibt — „Veranstaltung“ zählt nur die
  Veranstaltungstage, und dort liegen keine.

## Beispieldaten auf Staging

Die Schichtplan-Bilder brauchen den Plan **„Helfer Sommerfest 2026“**
(Veranstaltung *Sommerfest 2026*, öffentlich unter
`/s/helfer-sommerfest-2026-ygif`):

- Arbeiten **Getränkestand** (2 Helfer), **Grill** (2), **Kasse** (1),
  je eine Schicht am 12.09.2026 von 14–18 und 18–22 Uhr,
- vier ausgedachte Anmeldungen: Anna Beispiel und Ben Mustermann
  (bestätigt), Clara Probe (Freigabe offen), David Test (E-Mail offen),
  alle mit Adressen `…@example.com`.

Die Tisch-Bilder brauchen den Bereich **„Zelt A“** mit den Tischen
A01–A12 und das Gerät **„Testkasse“**.

## Kopplungsseite nur lokal

Alle Bilder unter `static/img/screens/` kommen aus dem Skript. Eine
Aufnahme läuft aber nie gegen Staging:

- `device-pair` — die Kopplungsseite meldet beim Laden ein neues Gerät an
  (`/device/pair` bzw. `/device/register`). Auf Staging soll dabei kein
  Gerät entstehen. Die Aufnahme ist deshalb `nurLokal` und wird gegen
  Staging übersprungen. Aufnehmen gegen eine lokal gebaute Oberfläche
  (openeos-web, `pnpm build`), deren API ins Leere zeigt; die Aufnahme
  beantwortet `/devices/init` und `/devices/status` selbst und bricht
  alles andere ab:

```bash
API_URL=http://127.0.0.1:3999/api node_modules/.bin/next start -p 3947   # in openeos-web
APP_URL=http://localhost:3947 ZUGANG="x:y" node scripts/screenshots.mjs --nur device-pair
```

## Stationsanzeige

`display-station` stellt die Bestellungen der Küche nach und meldet drei
Positionen als fertig (ebenfalls nachgestellt). So zeigt das Bild eine
grüne Karte „Erledigt“ und eine abgehakte Position. Der Gerätestatus kommt
echt von Staging (Token der Testkasse), Typ und Einstellungen werden für
die Aufnahme auf eine Stationsanzeige umgeschrieben.

## Tischwahl an der Kasse

Seit 1.6 legt die Geräteeinstellung `tableSelectView` fest, ob die Kasse
Nummer, Liste oder Karte zeigt. Die Kassenbilder setzen sie über
`kassenRouten({ tischwahl: 'number' | 'list' | 'map' })`.

## Lokal aufnehmen (Stand 2026-12)

Die Bilder entstehen gegen einen **lokalen Stack** aus `dev`
(openeos-api + openeos-web, eigene Postgres/Redis-Container) mit
Beispieldaten aus `scripts/beispieldaten/`. So lassen sich auch Bilder
machen, die auf Staging etwas anlegen würden (Assistent, Pfand-Rückgabe,
Anmeldung einer Bedienung), und nie steht ein Kunde im Bild.

### Stack

- **Container:** `postgres:16-alpine` (Name `openeos-doku-pg`, für die
  Beispieldaten-Skripte, sonst `DOKU_PG_CONTAINER`) und `redis:7-alpine`.
- **API** (`pnpm build`, `node dist/src/main`) mit
  `APP_URL=https://app.openeos.de`, `CORS_ORIGINS=https://app.openeos.de`,
  `DATABASE_MIGRATIONS_RUN=true`, `EMAIL_ENABLED=false`, Dummy-
  `STRIPE_SECRET_KEY` (sonst zeigt „Buchen“ „Online-Zahlung ist derzeit
  nicht verfügbar“; gebucht wird nie), `TSE_PROVIDER=none` und
  `TSE_COMING_SOON=true` (wie gehostet), `OPERATOR_EMERGENCY_PHONE` mit
  einer ausgedachten Nummer (Bilder 2026: `+49 30 23125456` aus dem
  Bereich für Film und Fernsehen).
- **Ersatzdienste** statt echter Anbieter, alle aus den Repos:
  - Assistent: `AI_PROVIDER=openai`, `OPENAI_BASE_URL` auf
    `openeos-web/scripts/dev/fake-openai.mjs` (feste Speisekarte,
    Icon-Vorschläge per Stichwort).
  - Support-Tickets: `ZAMMAD_URL`/`ZAMMAD_TOKEN` auf
    `openeos-api/scripts/fake-zammad.mjs`; die Antwort des Supports kommt
    über `POST /_fake/tickets/<id>/agent-reply`. Die Instanz hält alles im
    Speicher – nicht neu starten, solange aufgenommen wird.
  - Drucker: zwei Agents aus `openeos-web/scripts/dev/printer-agent-sim.mjs`
    („Drucker-Agent Vereinsheim“, Windows, mit den übernommenen Druckern
    Küche und Theke; „Raspberry Pi Grillstand“, Linux, ohne übernommene
    Drucker). Die Kopplungscodes gibt `11-printers.mjs <code>` ein.
- **Oberfläche** (`pnpm build` – baut auch `public/pos-icons/`; ohne sie
  zeigen Kasse und Produkte nur Platzhalter) mit `next start` und
  `API_URL=https://api.openeos.de/api`. Der Next-Server bekommt per
  `NODE_OPTIONS=--require …` einen kleinen Vorlader, der `fetch` an
  `https://api.openeos.de` auf die lokale API umschreibt und jede andere
  Adresse unter `openeos.de` abweist – serverseitiges Rendern landet so
  nie bei der echten API.
- **Adressen wie gehostet:** Eine kleine TLS-Weiche (selbst signiert,
  `tls.createServer`, Verbindung roh weitergereicht, damit auch der
  WebSocket geht) nimmt `app.openeos.de` und `api.openeos.de` lokal an;
  Chromium leitet die Namen dorthin um. Im Bild steht dann nie `localhost`.

```bash
APP_URL=https://app.openeos.de \
LOKALER_STACK="MAP app.openeos.de 127.0.0.1:<web-tls>, MAP api.openeos.de 127.0.0.1:<api-tls>" \
DOKU_KASSE="Kasse Zelt A" DOKU_KASSE_TOKEN=<Kasse Theke> DOKU_BEDIENUNG_TOKEN=<Kasse Zelt A> \
DOKU_ANZEIGE_TOKEN=<Kundendisplay> DOKU_PIN=<PIN von Anna Becker> \
DOKU_VERANSTALTUNG=Weihnachtsmarkt DOKU_SCHICHTPLAN="Helfer Sommerfest 2027" \
DOKU_HELFERSEITE=/s/helfer-sommerfest-2027 DOKU_GENERATOR_TAG=2027-07-11 \
DOKU_UHRZEIT=$(cat .lokal/uhrzeit) \
ZUGANG="lena.hoffmann@tsv-musterstadt.example:$(cat .lokal/passwort)" node scripts/screenshots.mjs
```

Tokens und PINs stehen nach dem Anlegen in `.lokal/stand.json`.

- **`LOKALER_STACK` gesetzt** heißt außerdem: Listen werden nicht
  nachgestellt (`listeNachstellen`), und Aufnahmen mit `nurLokal` laufen.
  Ohne lokalen Stack werden sie übersprungen.
- **`route.fetch()` geht an der Umleitung vorbei** (Playwright fragt dann
  den echten Server). Nachgestellte Antworten entweder ganz selbst bauen
  oder die Adresse umschreiben wie `abrufen()` in `screenshots.kasse.mjs`.

### Uhrzeit (`DOKU_UHRZEIT`)

Aufgenommen wird meist abends oder nachts. Damit Kassenuhr, „vor 5 Min.“
und die Stundenkurve wie an einem Markttag aussehen, verteilt
`99-retime.mjs` die echten Bestellungen über den laufenden Geschäftstag
(11 bis 19:15 Uhr) und schreibt die Aufnahmezeit 19:30 nach
`.lokal/uhrzeit`; die Oberfläche bekommt sie per `clock.setFixedTime`, die
nachgestellten Daten der Kasse rechnen von ihr aus. Nur aufnehmen, wenn die
echte Zeit **nach** 19:30 und **vor** 6 Uhr liegt (sonst wechselt der
Geschäftstag bzw. Sitzungen sehen abgelaufen aus). `99-retime.mjs` vor
jedem Lauf ausführen; es räumt auch die Sitzungen der Anlage-Skripte weg
(sonst stehen sie unter „Aktive Sitzungen“).

### Beispieldaten (`scripts/beispieldaten/`)

Der Reihe nach ausführen (`node scripts/beispieldaten/01-account.mjs` usw.,
`DOKU_API` zeigt auf die lokale API). Sie legen über die API an und
korrigieren, wo die API es nicht anbietet, direkt in der Datenbank
(E-Mail bestätigt, Freischaltung „bezahlt“, Betriebsart „Alle Funktionen“):

- Organisation **TSV Musterstadt e. V.** (DE, „Alle Funktionen“; den
  früheren Bestand, mit dem Bargeld ohne TSE zu sehen war, gibt es seit dem
  19.12.2026 nicht mehr – Bargeld, Kassenbuch und Pfand-Auszahlung gibt es
  in Deutschland nur noch mit aktiver Cloud-TSE),
  umsatzsteuerpflichtig, Admin **Lena Hoffmann**, Steuernummer,
  Anschrift, Impressum/Datenschutz als Link, SumUp aktiv mit Demo-Zugang,
  Assistent an.
- Zuerst die **Demo-Veranstaltung** („Mit Beispieldaten ausprobieren“);
  aus ihr übernehmen **Weihnachtsmarkt 2026** (aktiv, 03.–06.12., Tische
  vordefiniert, „Auf Deckel buchen“) und **Sommerfest 2027**
  (freigeschaltet) Karte, Kategorien und Standorte. Danach wird die Demo
  wieder gelöscht – so zeigt `events` den Knopf „Demo-Veranstaltung
  anlegen“, und es stehen keine „(Demo)“-Einträge in den Listen.
  **Jugendturnier 2027** ist nicht freigeschaltet (für `events-checkout`).
- Kategorie Heißgetränke (Glühwein, Kinderpunsch mit Bestand, Heiße
  Schokolade), Standorte Küche, Theke, Grill; Pfand Mehrwegbecher (19 %),
  Glühweintasse (19 %), Teller (7 %); Bereiche **Zelt A** (A01–A12,
  Bühne, Theke, Küche, Notausgang) und **Biergarten** (B01–B06).
- Bedienungen Anna Becker, Jonas Weber, Marie Klein (Arbeitnehmer),
  Sophie Wagner, Tom Schulz (Schichtleitung); Geräte **Kasse Theke**,
  **Kasse Zelt A** (gemeinsame Kasse, Namenskacheln), **Handy Biergarten**
  (feste Bedienung), Küchenanzeige, Kundendisplay.
- 55 Thekenbestellungen (bar und Karte) und 14 Tischbestellungen, einige
  Tische offen, Pfand-Rückgaben, Kassenbuch, eine Erstattung, eine
  Abrechnung, zwei Inventuren, drei Rabatt-Bons, zwei API-Zugänge, zwei
  Webhooks (ausgedachte Adressen; das Zustellprotokoll legt
  `13-webhook-log.mjs` an), zwei Support-Anfragen, der Schichtplan
  **„Helfer Sommerfest 2027“** (`/s/helfer-sommerfest-2027`) mit vier
  Anmeldungen.

`settings-operating-mode` wird für eine neue Organisation aufgenommen
(Betriebsart **Bargeldlos**): dafür die Beispielorganisation für diese eine
Aufnahme auf `cashless` stellen und danach zurück.

### Cloud-TSE

- `integrations-tse-setup` (Einrichtung mit Fristprüfung) braucht eine
  API, die die Cloud-TSE anbietet, aber keinen Anbieter erreicht:
  `TSE_PLUGIN_URL=http://127.0.0.1:9` (dort lauscht nichts),
  `TSE_PLUGIN_SECRET` mit einem Platzhalter und `TSE_COMING_SOON=false`.
  Aufgenommen
  wird mit der zweiten Beispielorganisation **Musikverein Talheim e. V.**
  (`20-tse-org.mjs`, Weihnachtskonzert am 19.12., noch kostenlos
  stornierbar) und deren `ZUGANG`.
- `integrations-tse` (aktive TSE mit Stand und Vorgängen, Seite `/tse`)
  ist ganz nachgestellt; die Cloud-TSE der TSV muss dafür eingeschaltet
  sein (`PATCH …/integrations/tse`) und wird danach wieder ausgeschaltet.
  Die Dateinamen `integrations-tse*` bleiben, obwohl die Seite seit
  2026-12-19 nicht mehr unter Integrationen liegt.
- **`pos-tse-receipt`** ist kein Skriptbild: Ausschnitt (nur der Bon) aus
  einer Aufnahme gegen die Entwicklungsumgebung des TSE-Anbieters (über das
  TSE-Plugin). Ein neues braucht eine echte TSE.

### Nicht im Skript

- Die Fenster des Drucker-Agents (`printer-agent-*`: Fenster, Setup,
  Infobereich, Linux) sind von Hand gegen einen laufenden Agent auf Windows
  bzw. Linux entstanden; sie hängen nicht an der Weboberfläche.
- `pos-tse-receipt`, siehe oben.

Alle anderen Bilder, auch die früher von Hand gemachten (`printers-*`,
`stations-dialog-printer`, `events-duplicate`, `products-copy-from`,
`integrations-tse*`), kommen aus dem Skript – im Fenster 1440×900 wie
zuvor.
