---
sidebar_position: 14
title: QR-Bestellung am Tisch
description: Je Tisch ein QR-Code, Gäste bestellen und bezahlen am Handy, der Bon kommt mit Tischnummer am Drucker deiner Wahl heraus.
---

# QR-Bestellung am Tisch

Deine Gäste scannen am Tisch einen QR-Code, stellen sich am Handy ihre Bestellung zusammen und bezahlen gleich online. An der Bar (oder in der Küche) druckt OpenEOS den Bon automatisch aus – mit der **Tischnummer** groß darauf. Deine Leute bringen die Bestellung an den Tisch.

Jeder Tisch bekommt **seinen eigenen QR-Code**. Der Code führt in den [Online-Shop](./veranstaltungen.md#shop-gaeste) deiner Veranstaltung, und **An den Tisch** mit genau diesem Tisch ist schon eingestellt. Der Gast muss keine Nummer eintippen und kann keinen anderen Tisch eintragen.

## Was du brauchst {/* #voraussetzungen */}

- **Betriebsart Bargeldlos oder Alle Funktionen.** Bestellt und bezahlt der Gast selbst, läuft das immer über Online-Vorkasse. In der Betriebsart **Nur Bons** gibt es keine Bestellung per QR-Code: Der Shop zeigt dann nur „Bestellungen nur vor Ort“, ohne Speisekarte, ohne Preise und ohne Warenkorb. Siehe [Betriebsarten](./betriebsarten.md#vergleich).
- **SumUp** mit API-Key und Merchant Code für die [Online-Zahlung](./integrationen/sumup.md#online). Der Gast zahlt mit Karte, Google Pay oder Apple Pay. Einen Kartenleser brauchst du dafür nicht.
- **Impressum und Datenschutzhinweis** unter **Einstellungen → Organisation → Rechtliche Angaben**. Ohne beides nimmt der Shop keine Bestellungen an, auch im Testmodus nicht, siehe [Shop und QR-Bestellung](./veranstaltungen.md#shop-rechtliches).
- Deine **Tische** unter **Tische**, siehe [Tische](./tische.md#tische-anlegen).
- Einen **Bondrucker an der Bar**, über den [Drucker-Agent](./drucker.md) verbunden und übernommen.

| Betriebsart | Bestellung per QR-Code | Bezahlung |
|---|---|---|
| **Nur Bons** | nein – der Shop zeigt „Bestellungen nur vor Ort“, ohne Preise | – |
| **Bargeldlos** | ja | online vorab über SumUp |
| **Alle Funktionen** | ja | online vorab über SumUp; mit Cloud-TSE wird jede Online-Zahlung signiert, siehe [Online-Bestellungen](./betriebsarten.md#online) |

## 1. Tische anlegen {/* #tische */}

Lege deine Tische unter **Tische** an, am schnellsten mit **Serie anlegen** (zum Beispiel `A01` bis `A20`). Wie das geht, steht unter [Tische](./tische.md#tische-anlegen). Die Bezeichnung des Tisches steht später auf der Tischkarte und auf dem Bon.

## 2. Shop und „An den Tisch“ einschalten {/* #shop */}

1. Öffne **Veranstaltungen** und bearbeite deine Veranstaltung mit **Bearbeiten**.
2. Schalte **Online-Shop aktivieren** ein. Optional legst du **Öffnungszeiten** und eine **Servicegebühr** fest.
3. Lass **„An den Tisch“ anbieten** eingeschaltet (Standard).
4. Speichere die Veranstaltung.

![Veranstaltung – Shop mit „An den Tisch“ anbieten](/img/screens/de/qr-event-shop.png)

Schaltest du **„An den Tisch“ anbieten** aus, gibt es im Shop nur **Abholung (To Go)** – auch wer einen Tisch-QR-Code scannt, bestellt dann zur Abholung.

## 3. QR-Codes für deine Tische erstellen {/* #qr-codes */}

1. Öffne **Tische** und klicke oben auf **QR-Codes**.
2. Wähle unter **Gilt für**, wofür die Codes gelten:
   - **Jede laufende Veranstaltung mit Shop** (empfohlen): Du druckst die Karten einmal und nutzt sie bei jedem Fest wieder. Der Code führt immer in den Shop der Veranstaltung, die gerade läuft.
   - **Eine bestimmte Veranstaltung**: Der Code gilt nur für diese Veranstaltung.
3. Klicke auf **QR-Codes für … Tische erstellen**. Jeder Tisch bekommt seinen Code. Einzelne Tische ergänzt du in der Liste mit **QR-Code erstellen**.

![Tische – QR-Codes](/img/screens/de/qr-codes.png)

In der Liste siehst du je Tisch den Code und wie oft er gescannt wurde. Über die Aktionen lädst du einen Code als **Bild** herunter, kopierst den **Link** oder **löschst** ihn. Ein gelöschter Code funktioniert nicht mehr – auch nicht auf schon gedruckten Karten.

:::tip[Codes sind nicht zu erraten]
Im QR-Code steckt ein zufälliges Kürzel, nicht die Tischnummer. Wer an Tisch A07 sitzt, kann daraus nicht den Code von Tisch A08 ableiten. Benennst du einen Tisch um, nimmt die Bestellung automatisch die neue Bezeichnung.
:::

## 4. Tischkarten drucken {/* #drucken */}

1. Klicke unter **Tische → QR-Codes** auf **Druckbogen öffnen**.
2. Prüf die Karten: Tischnummer groß, darunter der QR-Code, oben der Name der Veranstaltung bzw. deines Vereins und unten „Scannen · Bestellen · Bezahlen“. Ganz unten steht klein „Kasse: OpenEOS · openeos.de“.
3. Klicke auf **Drucken / PDF**. Ein A4-Blatt trägt vier Karten im Format A6. Im Druckdialog kannst du auch **Als PDF speichern** wählen.
4. Schneid die Karten an den gestrichelten Linien aus und stell sie auf die Tische.
5. Scann eine Karte mit dem eigenen Handy, bevor das Fest losgeht.

![Druckbogen mit Tischkarten](/img/screens/de/qr-print-sheet.png)

## 5. Bon an den Bar-Drucker schicken {/* #drucker */}

Eine Bestellung aus dem Shop kommt von keiner Kasse. Der **Standarddrucker einer Kasse** greift deshalb nicht – OpenEOS druckt sie über die Einstellungen unter **Drucker → Bon-Workflows** und die Drucker deiner **Standorte**. Gedruckt wird, sobald die Online-Zahlung eingegangen ist.

**Alles an die Bar** – der einfachste Weg:

1. Öffne **Drucker** und dort den Reiter **Bon-Workflows**.
2. Schalte beim **Küchenbon** den Schalter ein.
3. Wähle unter **Drucker für Shop- und QR-Bestellungen** deinen Bar-Drucker und klicke auf **Speichern**.

![Bon-Workflows – Drucker für Shop- und QR-Bestellungen](/img/screens/de/qr-printer-workflow.png)

Dieser Drucker gilt **nur für Gastbestellungen** aus dem Shop und über Tisch-QR-Codes. Bestellungen deiner Kassen druckt OpenEOS weiter wie bisher (Standarddrucker der Kasse, sonst **Override-Drucker**). Lässt du das Feld auf **Wie andere Bestellungen**, gehen auch Gastbestellungen an den **Override-Drucker**.

**Getränke an die Bar, Essen in die Küche** – wenn du schon mit Standorten arbeitest:

1. Lege unter **Standorte** einen Standort **Bar** an und wähle als **Drucker** den Bar-Drucker (und entsprechend **Küche** mit dem Küchendrucker), siehe [Standorte](./standorte.md#standort-erstellen).
2. Ordne deine Getränke-Kategorien dem Standort **Bar** zu (im Dialog der [Kategorie](./kategorien.md) im Feld **Standort**).
3. Stell unter **Drucker → Bon-Workflows** beim **Küchenbon** den Modus **1 Bon pro Standort** ein.

Dann druckt jeder Standort nur seine Positionen. Standort-Drucker haben Vorrang. Positionen ohne Standort gehen an den **Drucker für Shop- und QR-Bestellungen**, sonst an den **Override-Drucker**; ist keiner gesetzt, wird für sie nichts gedruckt.

Zusätzlich kannst du einen **Bestellbon** einschalten, etwa für die Ausgabe. Er wird nur gedruckt, wenn du beim Bestellbon einen **Override-Drucker** wählst.

## 6. Tischnummer auf dem Bon {/* #tischnummer */}

Dafür musst du nichts einstellen. Auf dem eingebauten **Küchenbon** steht unter der Bestellnummer groß **TISCH A07**, auf dem **Bestellbon** die Zeile „Tisch: A07“. Die Zeile **Bedienung** fällt bei Shop-Bestellungen weg.

Arbeitest du mit einer eigenen [Vorlage](./drucker.md#vorlagen), zieh das Element **Tischnummer** hinein. Mit **Nur wenn Tischnummer vorhanden** erscheint es nur bei Bestellungen an den Tisch.

## 7. Ausprobieren {/* #testen */}

Solange deine Veranstaltung im Testmodus läuft, zeigt der Shop oben „Testmodus – kein echtes Geld“, und der Gast bezahlt mit einer **Testzahlung**. Die Bestellung geht trotzdem an Küche und Bar, der Bon trägt **TESTMODUS**. So prüfst du vor dem Fest einmal den ganzen Weg: Karte scannen, bestellen, Bon an der Bar.

## So sieht es für den Gast aus {/* #gast */}

1. Er scannt den QR-Code auf dem Tisch. Der Shop öffnet sich mit dem Hinweis **Du bestellst für Tisch A07**.
2. Er legt Produkte in den Warenkorb, wählt bei Bedarf Optionen und tippt auf **Zur Kasse**.
3. An der Kasse steht schon **An den Tisch A07** – auswählen oder eintippen muss er nichts. Er gibt E-Mail sowie Vor- und Nachname ein.
4. Er bestellt mit **Zahlungspflichtig bestellen** und bezahlt online. Die Bestellbestätigung kommt per E-Mail.

![Shop nach dem Scannen](/img/screens/de/qr-shop-table.png)

![Kasse mit festem Tisch](/img/screens/de/qr-shop-checkout.png)

Kommt ein Gast ohne Tisch-QR-Code in den Shop (etwa über den allgemeinen Shop-Link), wählt er wie gewohnt zwischen **Abholung (To Go)** und **An den Tisch** und tippt die Tischnummer ein. Steht die Veranstaltung auf Tischmodus **Vordefinierte Tische**, nimmt der Shop nur Nummern an, die es unter **Tische** gibt.

## Gut zu wissen {/* #gut-zu-wissen */}

- **Bestellungen finden:** Du siehst sie unter [Bestellungen](./bestellungen.md) mit Kanal **QR-Bestellung**, Ausgabe **am Tisch** und der Tischnummer. Bestellungen über den allgemeinen Shop-Link haben den Kanal **Online-Shop**.
- **Karte verloren oder beschädigt:** Unter **Tische → QR-Codes** druckst du sie einfach neu – der Code bleibt derselbe. Soll die alte Karte nicht mehr gelten, lösch den Code und erstelle einen neuen.
- **Tisch gelöscht oder ausgeschaltet:** Dann gilt sein QR-Code nicht mehr. Der Gast sieht beim Bezahlen einen Hinweis und kann zur Abholung bestellen.
- **Gerade keine Veranstaltung mit Shop:** Wer dann einen Code scannt, sieht „Gerade keine Bestellung möglich“.
- **Kein Bon?** Prüf, ob der Bar-Drucker **Online** ist und ob beim **Küchenbon** ein Drucker für Shop- und QR-Bestellungen, ein Override-Drucker oder ein Standort-Drucker passt. Hängen Bons fest, zeigen Dashboard und **Drucker** einen [Hinweis](./drucker.md#druckwarnung).
