---
sidebar_position: 5
title: Veranstaltungen
description: Veranstaltungen anlegen, aktivieren und verwalten.
---

import TseComingSoon from '@site/src/components/TseComingSoon';

# Veranstaltungen

Eine **Veranstaltung** (Event) ist der Rahmen für ein konkretes Fest oder einen Verkaufstag. Produkte, Preise, Standorte, Bestellungen und Auswertungen beziehen sich immer auf eine Veranstaltung. Bevor du Produkte anlegst oder Bestellungen annimmst, legst du deshalb zuerst eine Veranstaltung an und **aktivierst** sie.

Du findest den Bereich über **Veranstaltungen** in der Seitenleiste.

![Veranstaltungsübersicht](/img/screens/de/events.png)

## Mit Beispieldaten ausprobieren {/* #demo */}

Du willst OpenEOS erst einmal kennenlernen, bevor du dein eigenes Fest einrichtest? Mit **Mit Beispieldaten ausprobieren** (in der Karte [Erste Schritte](./dashboard.md#erste-schritte), in der leeren Veranstaltungsliste) oder **Demo-Veranstaltung anlegen** (oben in der Liste) legt OpenEOS mit einem Klick die Demo-Veranstaltung **„Sommerfest Musterverein“** an. Ist deine Organisation auf Englisch eingestellt, heißt sie „Summer Fair Sample Club“.

Darin steckt alles, was du zum Ausprobieren brauchst:

- eine Karte mit Getränken, Bier & Wein, Speisen, Süßem sowie Kaffee & Kuchen, mit Optionen (Größe, Soße, Extras) und Becherpfand auf Getränken
- eine Station **Küche**, an die alle Speisen gehen
- ein Tischplan „Festzelt“ mit zehn Tischen
- zwei Bedienungen mit PIN, die PINs siehst du direkt nach dem Anlegen
- ein Helferplan als Entwurf mit Schichten für Aufbau, Theke, Grill und Kasse
- rund 30 Testbestellungen aus den letzten Stunden, damit Dashboard und Auswertung etwas zeigen. Ein paar Speisen sind noch in der Küche offen.

Neben der Veranstaltungsliste erscheint die Anleitung **So probierst du es aus**:

1. Kasse auf diesem Gerät öffnen und koppeln.
2. Mit einer PIN anmelden und mit **Bar (Test)** oder **Karte (Test)** kassieren.
3. Ein zweites Gerät als Küchenanzeige koppeln.
4. Die Bestellseite per QR-Code auf dem Handy ansehen.
5. Tische, Helferplan und Statistik anschauen.

Die Demo ist überall mit **Demo** gekennzeichnet: in der Liste, in der Seitenleiste und an der Kasse.

**Kostenlos und sicher:** Die Demo läuft immer im [Testmodus](#erst-testen-dann-bezahlen) und lässt sich weder freischalten noch aktivieren. Es fließt kein echtes Geld, sie braucht keine TSE und nichts davon landet in Umsatz, Kassenbuch, DSFinV-K, der Mitteilung ans Finanzamt oder deiner Abrechnung. In Auswertungen über **alle Veranstaltungen** fehlen ihre Bestellungen. Wählst du die Demo aus (oder läuft sie gerade), siehst du sie.

**Deine echten Feste bleiben unberührt:** Läuft gerade eine andere Veranstaltung an den Kassen, bleibt die Demo pausiert, bis du sie in der Anleitung mit **Demo starten** startest. Während eine Veranstaltung echt verkauft, lässt sich die Demo nicht starten. Es gibt höchstens **eine** Demo je Organisation.

**Aufräumen:**

- **Demo löschen** entfernt die Veranstaltung endgültig, mit allen Testbestellungen, Bedienungen, Tischen und dem Helferplan.
- Nach **30 Tagen** löscht OpenEOS die Demo automatisch.
- Gefällt dir die Karte, nutze **Als Vorlage nutzen**: Damit legst du deine eigene Veranstaltung an und übernimmst die Karte der Demo (siehe [Karte aus einer anderen Veranstaltung](#uebernehmen)).

## Veranstaltung erstellen

1. Klicke auf **Veranstaltung erstellen**.
2. Fülle das Formular aus:
   - **Name** (Pflicht) – z. B. „Sommerfest 2026“
   - **Beschreibung** – optionaler Zusatztext
   - **Startdatum** und **Enddatum** – ohne Enddatum dauert die Veranstaltung einen Tag
   - **Übernehmen aus** – welche Karte die neue Veranstaltung mitbekommt, siehe [unten](#uebernehmen)
   - **Kassiermodus** – sofort kassieren oder auf Deckel buchen, siehe [unten](#kassiermodus)
   - **Echter Verkauf beginnt vorher** – wie viele Stunden vor dem ersten Tag echt verkauft wird, siehe [Verkaufsstart am Vorabend](#verkaufsstart)
   - **Tische** – ob und wie die Kassen nach einem Tisch fragen, siehe [unten](#tische)
   - **Online-Shop aktivieren** – erlaubt Gästen die Online-Bestellung von Artikeln dieses Events, mit **Vorverkauf im Shop**, **Öffnungszeiten** und optionaler **Servicegebühr** (siehe [Shop und QR-Bestellung](#shop-rechtliches))
3. Klicke auf **Erstellen**.

![Veranstaltung erstellen](/img/screens/de/events-dialog.png)

Alle Angaben lassen sich später über **Bearbeiten** ändern. Änderst du Kassiermodus oder Tische während des Betriebs, übernehmen die Kassen die neue Einstellung von selbst.

### Karte aus einer anderen Veranstaltung {/* #uebernehmen */}

Beim Anlegen übernimmt OpenEOS **Kategorien, Produkte und Standorte** aus einer früheren Veranstaltung – voreingestellt ist die mit dem jüngsten Beginn. Im Dialog steht zum Beispiel *Karte, Kategorien und Standorte werden aus „Sommerfest 2026“ übernommen*; daneben wählst du eine andere Veranstaltung oder **Nichts übernehmen**.

Mit dabei sind Preise, Steuersätze, Pfand, Optionen, Bilder, Favoriten, Druckeinstellungen und die Zuordnung zu den Standorten samt deren Druckern. Der **Bestand** beginnt bei 0. Bestellungen, Zahlungen und Auswertungen bleiben bei der alten Veranstaltung. Nachträglich einzelne Produkte holst du auf der Seite [Produkte](./produkte.md#aus-veranstaltung).

### Veranstaltung duplizieren {/* #duplizieren */}

Für ein Fest, das sich wiederholt, wählst du im Menü **⋯** der Zeile **Veranstaltung duplizieren** und gibst **Name** und **Zeitraum** der neuen Veranstaltung an.

![Veranstaltung duplizieren](/img/screens/de/events-duplicate.png)

| Kommt mit | Bleibt bei der alten Veranstaltung |
|---|---|
| Kategorien, Produkte und Standorte | Bestand (außer du wählst **Bestand der Produkte übernehmen**) |
| Einstellungen: Kassiermodus, Tische und Bereiche, Vorlauf, Vorverkauf, Shop – die Öffnungstage um denselben Abstand verschoben | Freischaltung und Bezahlung, TSE |
| Schichtpläne als **Entwurf**, Aufgaben und Schichten verschoben | Anmeldungen und Helfer |
| Wertmarken nur für diese Veranstaltung | Verkaufte und eingelöste Marken |
| Bedienungen nur für diese Veranstaltung – mit **neuen PINs** | Bestellungen, Zahlungen, Abrechnungen, Inventuren |

Gibt es Bedienungen, zeigt OpenEOS ihre neuen PINs direkt danach **einmalig** an; von dort druckst du den PIN-Zettel. Schichtpläne und Bedienungen kommen nur mit, wenn du das jeweilige Recht hast. Liegt ein Öffnungstag des Shops nicht im neuen Zeitraum, fällt er weg – prüfe die Zeiten, wenn das neue Fest länger oder kürzer ist.

## Kassiermodus {/* #kassiermodus */}

Der Kassiermodus bestimmt, wann an der Kasse bezahlt wird:

| Kassiermodus | Für wen | An der Kasse |
|---|---|---|
| **Sofort kassieren** | Theke, Imbiss, Ausschank — der Gast zahlt beim Bestellen | Nur **Kassieren**: Bestellung und Zahlung in einem Zug |
| **Auf Deckel buchen** | Bedienung am Tisch — bezahlt wird am Ende | **Senden** schickt Runden an Küche und Theke, **Kassieren** rechnet am Ende alles ab, was am Tisch offen ist |

Wie das im Einzelnen aussieht, steht unter [Kasse](./kasse.md#senden-oder-kassieren).

## Tische {/* #tische */}

![Kassiermodus und Tische im Dialog der Veranstaltung](/img/screens/de/events-dialog-tables.png)

Unter **Tische** legst du fest, ob die Kassen nach einem Tisch fragen:

| Einstellung | An der Kasse |
|---|---|
| **Keine Tische (Thekenbetrieb)** | Alle Kassen buchen an der Theke, ohne nach einem Tisch zu fragen. |
| **Tischnummer frei eingeben** | Die Kasse fragt eine beliebige Nummer ab. Es müssen keine Tische angelegt sein. Das ist die Voreinstellung. |
| **Vordefinierte Tische** | Die Kasse bietet nur die angelegten Tische an — als Nummer, als Liste und auf dem Tischplan. |

Bei **Vordefinierte Tische** wählst du zusätzlich die **Bereiche für diese Veranstaltung**, etwa nur *Zelt A*, wenn der Biergarten dieses Jahr zu bleibt. **Alle Bereiche** schließt später angelegte Bereiche mit ein. Bereiche und Tische selbst pflegst du unter [Tische](./tische.md) — der Link **Tische verwalten** im Dialog führt dorthin. Sind noch keine Tische angelegt, weist der Dialog darauf hin; die Kassen können dann nur ohne Tisch buchen.

:::note[Tisch heißt nicht automatisch Bedienung]
Ob eine Kasse überhaupt nach dem Tisch fragt, hängt zusätzlich am Gerät: Kassen im Betriebsmodus **Feste Kasse** buchen immer an der Theke, egal was hier steht. Siehe [Geräte](./geraete.md#betriebsmodus).
:::

## Shop und QR-Bestellung: Impressum und Datenschutzhinweis {/* #shop-rechtliches */}

Wer online verkauft, braucht ein Impressum und einen Datenschutzhinweis. Fehlt bei deiner Organisation eines davon, zeigt der Online-Shop zwar die Speisekarte, nimmt aber **keine Bestellungen** an – auch im Testmodus nicht. Dasselbe gilt für die Bestellung per QR-Code am Tisch.

Solange etwas fehlt, steht im Veranstaltungsdialog unter **Online-Shop aktivieren** und in der Liste der Veranstaltungen (sobald ein Shop eingeschaltet ist) der Hinweis **Impressum und Datenschutzhinweis fehlen noch**:

1. **Rechtliche Angaben eintragen** führt direkt zu **Einstellungen → Organisation → Rechtliche Angaben** ([Einstellungen](./einstellungen.md#rechtliche-angaben)). Dort trägst du Impressum und Datenschutzhinweis ein, jeweils als Link oder als Text.
2. **Vorlage für den Datenschutzhinweis** öffnet unter **Rechtliches → Shop-Rechtstexte** eine Vorlage, in der Name, Anschrift und E-Mail deiner Organisation schon eingesetzt sind.

Sobald beides gespeichert ist, verschwindet der Hinweis und der Shop nimmt Bestellungen an.

## Was Gäste im Shop sehen {/* #shop-gaeste */}

Den Shop deiner Veranstaltung öffnest du über **Shop öffnen** in der Liste der Veranstaltungen; den Link gibst du an deine Gäste weiter. Gäste brauchen kein Konto.

1. Der Gast legt Produkte in den Warenkorb, wählt bei Bedarf Optionen und geht zur Kasse.
2. Er wählt **Abholung (To Go)** oder – falls angeboten – die Lieferung an den Tisch mit Tischnummer und gibt **E-Mail**, **Vor- und Nachname** an. An die E-Mail-Adresse geht die Bestellbestätigung.
3. Über dem Bestellknopf steht, bei wem er bestellt („Du bestellst bei …“), mit einem Link zu deinem Datenschutzhinweis. Der Knopf heißt **Zahlungspflichtig bestellen**, wie es § 312j BGB verlangt. Bezahlt wird online über [SumUp](./integrationen/sumup.md) mit Karte, Google Pay oder Apple Pay.

**Servicegebühr:** Hast du eine Servicegebühr eingetragen, kommt sie pauschal zu jeder Shop-Bestellung dazu. Auf Bon und digitalem Beleg steht sie als eigene Zeile „Servicegebühr“ und wird als eigene Leistung mit 19 % versteuert – genauso im DSFinV-K-Export und im Bericht [Umsatzsteuer](./auswertung.md#umsatzsteuer). Weist deine Organisation keine Umsatzsteuer aus, bleibt es beim Hinweis nach § 19 UStG.

Je nach Phase und Einstellung zeigt der Shop statt des Warenkorbs einen Hinweis:

| Situation | Der Shop zeigt |
|---|---|
| [Vorverkauf](#vorverkauf) läuft | ein Banner „Vorverkauf. Du kannst schon jetzt bestellen – bis …“ |
| außerhalb der Öffnungszeiten | „Shop ist noch nicht geöffnet“ bzw. „Shop ist gerade geschlossen“ mit der nächsten Öffnung |
| Veranstaltung [beendet](#phasen) | „Veranstaltung ist beendet“, keine Bestellungen mehr |
| Betriebsart [Nur Bons](./betriebsarten.md) | „Bestellungen nur vor Ort“ statt Speisekarte und Warenkorb |
| Impressum oder Datenschutzhinweis fehlen | die Speisekarte, aber keine Bestellmöglichkeit ([oben](#shop-rechtliches)) |

In der Fußzeile jeder Shop-Seite stehen Impressum und Datenschutzhinweis deines Vereins, **Inhalt melden** ([Einstellungen](./einstellungen.md#inhalt-melden)), bei eingeschaltetem Widerrufsrecht **Vertrag widerrufen** ([Einstellungen](./einstellungen.md#widerrufsrecht)) und die Zeile „Bereitgestellt mit OpenEOS“ mit Impressum, Datenschutz und Quellcode der Plattform.

Der Shop ist auf Barrierefreiheit ausgelegt (Ziel: WCAG 2.1 AA): Er lässt sich vollständig mit der Tastatur bedienen, Bildschirmleser sagen Änderungen am Warenkorb und den Zahlungsstatus an, und Fehler im Formular stehen direkt am betroffenen Feld.

## Was eine Veranstaltung kostet

OpenEOS wird **pro Veranstaltungstag** abgerechnet, nicht pro Bestellung und nicht im Abo. Beim Anlegen steht der Betrag direkt unter dem Zeitraum, zum Beispiel:

> **Freischalten kostet 60,00 €**
> 3 Tage × 25,00 € = 75,00 €, abzüglich 20 % Erstveranstalter-Nachlass
> Vorher testen ist kostenlos — bis zu 25 Bestellungen im Testmodus.

Änderst du das Datum, ändert sich der Betrag mit.

In Deutschland ist die [Cloud-TSE](./integrationen/cloud-tse.md#automatisch) für Bargeld (Betriebsart **Alle Funktionen**) derzeit **inklusive** – es gibt nur diesen einen Preis. Du nimmst sie beim Kauf ausdrücklich dazu (*Mit Cloud-TSE?* – vorausgewählt ist „Nein“); dann richtet OpenEOS sie nach dem Freischalten automatisch ein. Die TSE läuft für den Monat deiner Veranstaltung und wird zum Monatsende automatisch abgemeldet – außer du hast im Folgemonat schon eine bezahlte Veranstaltung, dann bleibt sie aktiv (siehe [Laufzeit der Cloud-TSE](./integrationen/cloud-tse.md#laufzeit)).

<TseComingSoon />

### Was als Veranstaltungstag zählt {/* #veranstaltungstag */}

Ein Veranstaltungstag geht **von 6 bis 6 Uhr** (Ortszeit deiner Organisation), nicht von Mitternacht bis Mitternacht. Eine Nacht, die vor 6 Uhr morgens endet, gehört also noch zum Vortag:

| Zeitraum | Abgerechnete Tage |
|---|---|
| Sa 20:00 – So 02:00 | 1 |
| Sa 14:00 – Sa 23:00 | 1 |
| Fr 18:00 – Sa 06:00 | 1 — wer um genau 6 Uhr aufhört, beginnt keinen neuen Tag |
| Fr 17:00 – So 18:00 | 3 |

Im Formular trägst du nur Daten ein. Endet deine Veranstaltung nachts vor 6 Uhr, wähle deshalb den Tag als Enddatum, an dem der Abend beginnt — für die Party von Samstag 20 Uhr bis Sonntag 2 Uhr also Samstag bis Samstag. Die Öffnungszeiten des Online-Shops dürfen trotzdem bis in die Nacht reichen (z. B. 20:00 – 02:00).

Bereits freigeschaltete Veranstaltungen behalten die Tage und den Betrag, mit denen sie bezahlt wurden.

### Erst testen, dann bezahlen

Eine neue Veranstaltung ist zunächst **Inaktiv**. Über **Testmodus** in der Liste (oder **Testen** in der Karte [Erste Schritte](./dashboard.md#erste-schritte) im Dashboard) schaltest du sie in den **Testmodus**. Darin ist alles benutzbar — Kassen, Anzeigen, Drucker, Auswertung — begrenzt auf **25 Bestellungen**. So probierst du den kompletten Ablauf aus, bevor Geld fließt. An der Kasse kassierst du dabei mit **Bar (Test)** und **Karte (Test)** – Simulationen ohne Geld, auch ohne TSE und ohne Kartenleser (siehe [Testzahlungen im Testmodus](./betriebsarten.md#testzahlungen)).

Beim Freischalten werden die Testbestellungen mit ihren Testzahlungen gelöscht. Bis zum Verkaufsstart bleibt die Veranstaltung dann **Geplant** und du kannst weiter testen (siehe [Phasen](#phasen)). **Deine Einrichtung bleibt**: Produkte, Kategorien, Preise, Standorte, Geräte und Drucker musst du nicht erneut anlegen.

:::tip[Unser Rat für das erste Fest]
Richte alles in Ruhe vorher ein und spiele im Testmodus einen Durchgang durch: eine Bestellung an der Kasse aufnehmen, auf der Küchenanzeige quittieren, einen Bon drucken. Dann weißt du am Festtag, dass die Kette steht.
:::

### Angaben beim ersten Kauf {/* #pflichtangaben */}

Bei der Registrierung fragen wir keine Steuer- oder Rechnungsdaten ab. Erst wenn du eine Veranstaltung freischaltest, braucht der Dialog ein paar Angaben zu deiner Organisation – fehlen sie, steht dort *Noch ein Schritt vor dem Bezahlen*, und **Weiter** öffnet ein kurzes Formular:

- den **offiziellen Namen** (z. B. *Musikverein Harmonie e.V.*) und die **Rechnungsanschrift**,
- in Deutschland mit [Cloud-TSE](./integrationen/cloud-tse.md) zusätzlich die Angaben für die [Mitteilung ans Finanzamt](./integrationen/cloud-tse.md#mitteilung):
  - die **Steuernummer** – die USt-IdNr. ersetzt sie nicht. Im Länderformat (wie auf dem Steuerbescheid) wählst du das **Bundesland** dazu, beim 13-stelligen ELSTER-Format ergibt es sich selbst,
  - optional die **W-IdNr.** (`DE123456789-00001`),
  - *Findet das Fest an der Vereinsanschrift statt?* – **Ja** oder **Nein, an einem anderen Ort** mit Name und Anschrift des Festorts,
  - das Häkchen für den **Auftrag zur Übermittlung**: *OpenEOS übermittelt die Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Abs. 4 AO) in unserem Auftrag an das Finanzamt. Die Verantwortung für die Angaben bleibt beim Verein.* Das Häkchen ist Pflicht, solange der Auftrag nicht erteilt ist – auch wenn du ihn früher widerrufen hast, fragt der Dialog ihn wieder ab.

Organisationen, die schon gekauft haben, fragt der Dialog beim nächsten Kauf mit Cloud-TSE nur nach dem, was noch fehlt.

**Speichern und weiter** legt die Angaben bei deiner Organisation ab, danach geht es zur Zahlung. Beim nächsten Kauf ist alles schon da. Ändern kannst du die Angaben unter **Einstellungen → Organisation** ([Steuerangaben](./organisation.md#steuerangaben)).

### Bezahlen

Freigeschaltet wird per **Karte oder Lastschrift**:

![Veranstaltung aktivieren: Zusammenfassung und „Kostenpflichtig buchen“](/img/screens/de/events-checkout.png)

1. Klicke in der Liste der Veranstaltungen auf **Aktivieren**. Ist die Veranstaltung noch nicht bezahlt, öffnet sich der Dialog **Veranstaltung aktivieren** mit Preis, Rechenweg und der Frist, bis wann du kostenlos stornieren kannst.
2. Unter **Deine Buchung** siehst du vor dem Bezahlen alles auf einen Blick: **Veranstaltung**, **Zeitraum**, **Leistung**, **Abgerechnete Tage**, gegebenenfalls **Rabatt**, **Gesamt**, den Hinweis zur Umsatzsteuer und einen Link zu den AGB.
3. Klicke auf **Kostenpflichtig buchen**. Du wirst zur gesicherten Zahlungsseite weitergeleitet.

Fehlen noch Angaben zu deiner Organisation, kommt vorher der Schritt aus [Angaben beim ersten Kauf](#pflichtangaben). Die Rechnung kommt automatisch per E-Mail und liegt zusätzlich unter **Rechnungen** zum Herunterladen bereit.

Schließt du die Zahlungsseite, ohne zu bezahlen, läuft sie nach 24 Stunden ab. Die Veranstaltung ist dann wieder **nicht freigeschaltet**, und du bekommst die E-Mail „Zahlung nicht abgeschlossen“ (an die Rechnungs-E-Mail, sonst an die Administratoren). Dasselbe gilt, wenn eine Lastschrift nicht eingelöst wird — dann steht der Grund der Bank in der E-Mail, soweit bekannt. Du kannst die Veranstaltung jederzeit erneut freischalten.

### Auf Rechnung bezahlen {/* #auf-rechnung */}

Ist für deine Organisation der Kauf **auf Rechnung** eingerichtet (das richtet das OpenEOS-Team auf Anfrage ein), läuft das Freischalten so:

1. Im Dialog **Veranstaltung aktivieren** trägst du **Name/Firmierung**, **Rechnungs-E-Mail** und Anschrift ein und bestätigst, dass die Angaben stimmen. Der Dialog nennt das Zahlungsziel, zum Beispiel *zahlbar innerhalb von 14 Tagen*, und zeigt darunter die Zusammenfassung **Deine Buchung**.
2. Nach **Kostenpflichtig buchen** ist die Veranstaltung **sofort freigeschaltet**. Du musst nicht auf den Zahlungseingang warten.
3. Die Rechnung kommt per E-Mail an die Rechnungs-E-Mail. Ausgestellt wird sie über unseren Zahlungsdienstleister **Stripe**. Darauf stehen die Veranstaltungstage, ein Nachlass als eigene Zeile, das Fälligkeitsdatum und die Bankverbindung für die Überweisung.
4. Du bezahlst **per Überweisung** auf die IBAN aus der Rechnung, oder über den Link **Rechnung bezahlen** online per Karte oder Lastschrift.

:::tip[Überweisen, ohne nachzufragen]
Gib die **Rechnungsnummer als Verwendungszweck** an, dann wird die Zahlung automatisch zugeordnet. Die IBAN auf der Rechnung gilt nur für deine Organisation und bleibt bei allen Rechnungen dieselbe.
:::

Unter **Rechnungen** siehst du jede Rechnung mit Status (*offen*, *bezahlt*, *überfällig*, *storniert*), Fälligkeitsdatum und PDF. Solange eine Rechnung offen ist, führt **Bezahlen** direkt zur Zahlungsseite. Den Zahlungsstand zeigt auch die Übersicht der Freischaltung (Symbol mit Abzeichen in der Liste der Veranstaltungen).

Ist die Rechnung nach dem Fälligkeitsdatum noch offen, steht sie als **überfällig** da, und du bekommst gegebenenfalls eine Zahlungserinnerung per E-Mail. Die Freischaltung bleibt trotzdem bestehen. Hast du Fragen zur Rechnung, melde dich beim Support.

Schlägt eine Online-Zahlung über die Rechnungsseite fehl (Karte abgelehnt, Lastschrift nicht eingelöst), bekommst du die E-Mail „Zahlung der Rechnung fehlgeschlagen“. Es wurde nichts abgebucht, die Rechnung bleibt offen, und du kannst es über denselben Link noch einmal versuchen – auch per Überweisung.

Wird eine Rechnung vom OpenEOS-Team aufgehoben (storniert oder als uneinbringlich geschlossen), musst du sie nicht mehr bezahlen. Gibt es in der Veranstaltung noch keine echten Bestellungen, ist damit auch die Freischaltung aufgehoben und die Veranstaltung läuft im Testmodus weiter; gibt es schon Bestellungen, bleibt sie freigeschaltet und der Support klärt mit dir, wie es weitergeht. In beiden Fällen bekommst du eine E-Mail.

### Freischaltung stornieren {/* #stornieren */}

Fällt die Veranstaltung aus oder hast du dich beim Datum vertan, kannst du die Freischaltung **bis 7 Tage vor Beginn kostenlos stornieren**. Du bekommst den vollen Betrag zurück. Voraussetzung: In der Veranstaltung gibt es noch **keine echten Bestellungen** — Testbestellungen zählen nicht.

In der Liste der Veranstaltungen öffnet das Symbol **Freischaltung** (Abzeichen mit Haken) die Übersicht: Status, bezahlter Betrag und die genaue Frist, etwa *Kostenlos stornierbar bis Fr., 04.09.2026, 17:00*. Beginnt die Veranstaltung um Mitternacht, steht dort der Vortag mit 23:59 — bei Beginn Sa., 12.09., 0:00 Uhr also *bis Fr., 04.09.2026, 23:59*. **Freischaltung stornieren** fragt noch einmal nach und zeigt Betrag, Rückweg und Folgen. Stornieren dürfen Administratoren der Organisation.

| Bezahlt per | Was zurückkommt |
|---|---|
| **Karte** | Der volle Betrag geht auf dieselbe Karte zurück, meist innerhalb von 5–10 Werktagen. |
| **Lastschrift** | Der volle Betrag wird auf dasselbe Konto zurücküberwiesen, in der Regel innerhalb von 5 Werktagen. |
| **Rechnung, noch nicht bezahlt** | Die Rechnung wird storniert und steht unter **Rechnungen** als *storniert*. Du musst nichts mehr zahlen. |
| **Rechnung, schon bezahlt** | Du bekommst eine Stornorechnung. Hast du per Karte oder Lastschrift bezahlt, geht der Betrag automatisch zurück. Hast du überwiesen, schickt dir Stripe eine E-Mail, in der du die Bankverbindung für die Rücküberweisung angibst. |

Wurde bezahlt, erscheint unter **Rechnungen** eine **Stornorechnung** zur ursprünglichen Rechnung, und an die Rechnungs-E-Mail geht eine Bestätigung.

Nach dem Stornieren:

- Die Veranstaltung ist nicht mehr freigeschaltet und läuft im **Testmodus** weiter (bis zu 25 Bestellungen). Deine Einrichtung bleibt.
- Du kannst sie später erneut freischalten; der Preis wird dann neu berechnet.
- War es deine erste bezahlte Veranstaltung, steht dir der **Starterbonus** wieder zu.
- Läuft schon eine [Cloud-TSE](./integrationen/cloud-tse.md#storno) und braucht keine andere bezahlte Veranstaltung sie, meldet OpenEOS sie ab. Der Storno-Dialog weist darauf hin.

:::note[Wie die Frist gerechnet wird]
Maßgeblich ist der Beginn der Veranstaltung in der Zeitzone deiner Organisation: dieselbe Uhrzeit, sieben Kalendertage vorher. Verschiebst du die Veranstaltung nach dem Bezahlen nach hinten, bleibt es bei der Frist zum ursprünglichen Beginn. Ist die Frist abgelaufen oder gibt es schon Bestellungen, wende dich bitte an den Support.
:::

## Veranstaltung aktivieren

Neu angelegte Veranstaltungen sind zunächst **Inaktiv**. In der Tabelle findest du pro Zeile Symbole (die Beschriftung erscheint beim Darüberfahren):

| Symbol | Was es tut |
|---|---|
| **Bearbeiten** | öffnet den Dialog der Veranstaltung |
| **Shop öffnen** | öffnet den Online-Shop (nur, wenn er eingeschaltet ist) |
| **Freischaltung** | zeigt Status und Betrag der Freischaltung und die [Stornofrist](#stornieren) (nur bei freigeschalteten Veranstaltungen) |
| **Aktivieren** | macht die Veranstaltung aktiv; ist sie noch nicht bezahlt, öffnet sich zuerst der Dialog **Veranstaltung aktivieren** (siehe [Bezahlen](#bezahlen)) |
| **Testmodus** | schaltet eine inaktive Veranstaltung in den Testmodus |
| **Deaktivieren** | setzt die Veranstaltung wieder auf **Inaktiv** |
| **Veranstaltung duplizieren** | legt eine Kopie für einen neuen Termin an, siehe [oben](#duplizieren) |
| **Löschen** | löscht die Veranstaltung nach einer Rückfrage |

Aktiviere die gewünschte Veranstaltung – sie erscheint dann mit ihrer Phase (zum Beispiel **Geplant** oder **Aktiv**) und wird oben links in der Seitenleiste als aktive Veranstaltung angezeigt. Erst danach lassen sich Produkte pflegen und Bestellungen erfassen.

:::info[Immer nur ein aktives Event]
Die aktive Veranstaltung steuert, welche Produkte an der Kasse erscheinen und welchem Event Bestellungen zugeordnet werden. Wechselst du das aktive Event, wechselt auch der Kontext in Produkten, Standorten und Inventur.
:::

## Phasen: Geplant, Aktiv, Beendet {/* #phasen */}

Eine freigeschaltete Veranstaltung verkauft nicht sofort und nicht unbegrenzt echt. Was gerade gilt, steht in der Liste der Veranstaltungen, oben links in der Seitenleiste und an der Kasse:

| Phase | Wann | Was passiert |
|---|---|---|
| **Testmodus** | vor dem Kauf | bis zu 25 Testbestellungen (siehe oben) |
| **Geplant** | freigeschaltet, vor dem Verkaufsstart | Kasse, Tische und QR-Bestellung buchen **Testbestellungen** (bis zu 200) – du kannst alles in Ruhe ausprobieren. Der Shop nimmt nur mit [Vorverkauf](#vorverkauf) Bestellungen an. |
| **Aktiv** | vom Verkaufsstart bis zum Verkaufsende | echte Verkäufe |
| **Beendet** | nach dem Verkaufsende | keine neuen Bestellungen mehr – offene Bestellungen kassieren, Tische schließen, erstatten und stornieren geht weiter; Auswertung, Exporte und Kassenbuch bleiben |

In der Liste steht zum Beispiel bei einem Fest am 16. und 17.11. **Geplant** mit dem Hinweis *Startet am 15.11. um 18:00 Uhr (Testbetrieb bis dahin)*, an der Kasse der Streifen *Testbetrieb – Buchungen zählen nicht. Echte Verkäufe ab 15.11. um 18:00 Uhr*.

### Verkaufsstart am Vorabend {/* #verkaufsstart */}

Echte Verkäufe beginnen **12 Stunden vor dem ersten Veranstaltungstag** (6 Uhr) – bei einem Fest am 16. also am 15. um 18 Uhr. So kannst du schon am Vorabend kassieren, zum Beispiel beim Aufbauabend. Unter **Echter Verkauf beginnt vorher** stellst du je Veranstaltung einen anderen Vorlauf ein (0 bis 24 Stunden).

Zum Verkaufsstart werden die Testbestellungen aus der Phase *Geplant* gelöscht – wie beim Freischalten. Deine Einrichtung bleibt, die Bestellnummern beginnen neu. Echte Bestellungen (etwa aus dem Vorverkauf) bleiben selbstverständlich.

:::note[Mit Cloud-TSE nie im Vormonat]
Nutzt du die [Cloud-TSE](./integrationen/cloud-tse.md), beginnt der Verkauf frühestens am Monatsersten um 0 Uhr – eine TSE kostet jeden Monat, in dem sie läuft. Bei einem Fest am 1. gibt es dann keinen Vorabend-Verkauf am Monatsletzten.
:::

### Verkaufsende und Kulanz {/* #verkaufsende */}

Ein Veranstaltungstag läuft bis 6 Uhr am nächsten Morgen. Danach hast du noch **6 Stunden Kulanz**: Spätere Deckel kannst du bis 12 Uhr abschließen. Ab dann ist die Veranstaltung **Beendet**. Die Zusatzstunden kosten nichts – abgerechnet werden die Veranstaltungstage.

### Vorverkauf im Shop {/* #vorverkauf */}

Mit **Vorverkauf im Shop** (Abschnitt Online-Shop im Veranstaltungsdialog) nimmt der Shop schon in der Phase *Geplant* **echte** Bestellungen an – bis zum Verkaufsstart. Ohne Vorverkauf öffnet der Shop erst mit der Veranstaltung. Hast du für den Shop eine Wochentags-Tabelle, gilt sie auch im Vorverkauf; Öffnungszeiten je Veranstaltungstag gelten erst ab dem Verkaufsstart, der Vorverkauf ist bis dahin durchgehend offen. Vorverkaufs-Bestellungen zählen als echte Bestellungen – auch für die [kostenlose Stornierung](#stornieren).

### Verschieben {/* #verschieben */}

Solange die Veranstaltung *Geplant* ist, kannst du sie verschieben (innerhalb der bezahlten Tage). Ab dem Verkaufsstart steht der Beginn fest; das Ende kannst du nur noch vorziehen, etwa wenn ein Tag ausfällt. Ist die Veranstaltung beendet, lässt sich nichts mehr verschieben. Musst du trotzdem verschieben, hilft der Support.

:::info[Eigene Installation]
Ohne Abrechnung gelten die Phasen genauso – Testbetrieb vorher, kein Verkauf nach dem Ende –, aber ohne Grenze für Testbestellungen und ohne Sperre beim Verschieben: Verlängere einfach das Ende, wenn du weiter verkaufen willst. Mit `EVENT_DATE_PHASES=false` zählt wie früher nur der Status.
:::

## Notfall-Support {/* #notfall-support */}

Hat deine Organisation eine Veranstaltung gebucht, steht über der Liste der Veranstaltungen (und im [Dashboard](./dashboard.md)) der Kasten **Notfall-Support am Veranstaltungstag** mit einer Telefonnummer – solange die Veranstaltung **Geplant** oder **Aktiv** ist. Die Nummer ist nur für kritische Störungen gedacht, etwa wenn die Kasse ausfällt; alles andere schreibst du in den Support-Chat oder per E-Mail. Im Testmodus gibt es keinen Notfall-Support. Mehr unter [Support](./support.md#notfall-support).

## Status & Datum

In der Übersicht siehst du pro Veranstaltung den **Namen**, in der Spalte **Status** die Phase (**Testmodus**, **Geplant**, **Aktiv**, **Beendet** oder **Inaktiv**) mit einem Hinweis zum Verkaufsstart bzw. -ende und unter **Datum** den Zeitraum. So behältst du auch über mehrere Feste hinweg den Überblick.
