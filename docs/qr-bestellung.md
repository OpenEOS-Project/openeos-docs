---
sidebar_position: 14
title: QR-Bestellung am Tisch
description: QR-Code auf die Tische stellen, Gäste bestellen und bezahlen am Handy, der Bon kommt mit Tischnummer am Drucker der Bar heraus.
---

# QR-Bestellung am Tisch

Deine Gäste scannen am Tisch einen QR-Code, stellen sich am Handy ihre Bestellung zusammen und bezahlen gleich online. An der Bar (oder in der Küche) druckt OpenEOS den Bon automatisch aus – mit der **Tischnummer** groß darauf. Deine Leute bringen die Bestellung an den Tisch.

Bestellt wird über den [Online-Shop](./veranstaltungen.md#shop-gaeste) deiner Veranstaltung: Der Gast wählt beim Bestellen **An den Tisch** und gibt seine Tischnummer ein.

:::note[Ein QR-Code für alle Tische]
Der QR-Code führt auf den Shop deiner Veranstaltung. Das ist **ein Link für alle Tische** – die Tischnummer trägt der Gast beim Bestellen selbst ein. Eigene QR-Codes je Tisch, die die Tischnummer schon mitbringen, und einen Druckbogen mit QR-Codes bietet die Web-App noch nicht an. Schreib deshalb die Tischnummer gut lesbar neben den QR-Code.
:::

## Was du brauchst {/* #voraussetzungen */}

- **Betriebsart Bargeldlos oder Alle Funktionen.** Bestellt und bezahlt der Gast selbst, läuft das immer über Online-Vorkasse. In der Betriebsart **Nur Bons** gibt es keine Bestellung per QR-Code: Der Shop zeigt dann nur „Bestellungen nur vor Ort“, ohne Speisekarte, ohne Preise und ohne Warenkorb. Siehe [Betriebsarten](./betriebsarten.md#vergleich).
- **SumUp** mit API-Key und Merchant Code für die [Online-Zahlung](./integrationen/sumup.md#online). Der Gast zahlt mit Karte, Google Pay oder Apple Pay. Einen Kartenleser brauchst du dafür nicht.
- **Impressum und Datenschutzhinweis** unter **Einstellungen → Organisation → Rechtliche Angaben**. Ohne beides nimmt der Shop keine Bestellungen an, auch im Testmodus nicht, siehe [Shop und QR-Bestellung](./veranstaltungen.md#shop-rechtliches).
- Einen **Bondrucker an der Bar**, über den [Drucker-Agent](./drucker.md) verbunden und übernommen.

| Betriebsart | Bestellung per QR-Code | Bezahlung |
|---|---|---|
| **Nur Bons** | nein – der Shop zeigt „Bestellungen nur vor Ort“, ohne Preise | – |
| **Bargeldlos** | ja | online vorab über SumUp |
| **Alle Funktionen** | ja | online vorab über SumUp; mit Cloud-TSE wird jede Online-Zahlung signiert, siehe [Online-Bestellungen](./betriebsarten.md#online) |

## 1. Tische anlegen {/* #tische */}

Damit Tischschilder, Kasse und Bons dieselben Nummern zeigen, legst du deine Tische unter **Tische** an, am schnellsten mit **Serie anlegen** (zum Beispiel `A01` bis `A20`). Wie das geht, steht unter [Tische](./tische.md#tische-anlegen).

Für die QR-Bestellung selbst ist das kein Muss: Der Gast tippt die Nummer frei ein, OpenEOS prüft sie nicht gegen deine Tischliste.

## 2. Shop einschalten und Link kopieren {/* #shop */}

1. Öffne **Veranstaltungen** und bearbeite deine Veranstaltung mit **Bearbeiten**.
2. Schalte **Online-Shop aktivieren** ein. Optional legst du **Öffnungszeiten** und eine **Servicegebühr** fest.
3. Unter dem Schalter steht der Link deines Shops. Mit **Link kopieren** übernimmst du ihn.
4. Speichere die Veranstaltung.

Prüfen kannst du den Shop jederzeit in der Liste der Veranstaltungen über **⋯ → Shop öffnen**.

## 3. QR-Code erstellen und Tischschilder drucken {/* #qr-code */}

1. Mach aus dem kopierten Shop-Link einen QR-Code, zum Beispiel mit einem QR-Code-Generator deiner Wahl.
2. Gestalte ein Tischschild: QR-Code, darunter groß die **Tischnummer** (genau wie unter **Tische**, etwa `A07`) und ein kurzer Satz wie „Scannen, bestellen, bezahlen – wir bringen's an deinen Tisch.“
3. Druck die Schilder aus und stell sie auf die Tische.
4. Scann ein Schild mit dem eigenen Handy, bevor das Fest losgeht.

:::tip[Der Link bleibt gleich]
Der Link gehört zur Veranstaltung. Legst du nächstes Jahr eine neue Veranstaltung an, hat sie einen neuen Link – dann brauchst du neue QR-Codes.
:::

## 4. Bon an den Bar-Drucker schicken {/* #drucker */}

Eine Bestellung aus dem Shop kommt von keiner Kasse. Der **Standarddrucker einer Kasse** greift deshalb nicht – OpenEOS druckt sie über die Einstellungen unter **Drucker → Bon-Workflows** und die Drucker deiner **Standorte**. Gedruckt wird, sobald die Online-Zahlung eingegangen ist.

![Drucker – Bon-Workflows](/img/screens/de/printers-workflows.png)

**Alles an die Bar** – der einfachste Weg:

1. Öffne **Drucker** und dort den Reiter **Bon-Workflows**.
2. Schalte beim **Küchenbon** den Schalter ein und wähle als **Modus** **1 Bon pro Bestellung**.
3. Wähle unter **Override-Drucker** deinen Bar-Drucker und klicke auf **Speichern**.

Der Override-Drucker gilt auch für Kassen, die keinen eigenen **Standarddrucker** haben (Reiter **Drucker** eines [Geräts](./geraete.md#drucker)). Sollen deren Bons woanders landen, gib den Kassen einen eigenen Standarddrucker.

**Getränke an die Bar, Essen in die Küche** – wenn du schon mit Standorten arbeitest:

1. Lege unter **Standorte** einen Standort **Bar** an und wähle als **Drucker** den Bar-Drucker (und entsprechend **Küche** mit dem Küchendrucker), siehe [Standorte](./standorte.md#standort-erstellen).
2. Ordne deine Getränke-Kategorien dem Standort **Bar** zu (im Dialog der [Kategorie](./kategorien.md) im Feld **Standort**).
3. Stell unter **Drucker → Bon-Workflows** beim **Küchenbon** den Modus **1 Bon pro Standort** ein.

Dann druckt jeder Standort nur seine Positionen. Positionen ohne Standort gehen an den **Override-Drucker**; ist keiner gesetzt, wird für sie nichts gedruckt.

Zusätzlich kannst du einen **Bestellbon** einschalten, etwa für die Ausgabe. Er wird nur gedruckt, wenn du beim Bestellbon einen **Override-Drucker** wählst.

## 5. Tischnummer auf dem Bon {/* #tischnummer */}

Dafür musst du nichts einstellen. Wählt der Gast **An den Tisch**, steht auf dem eingebauten **Küchenbon** unter der Bestellnummer groß **TISCH A07**, auf dem **Bestellbon** die Zeile „Tisch: A07“. Die Zeile **Bedienung** fällt bei Shop-Bestellungen weg.

Arbeitest du mit einer eigenen [Vorlage](./drucker.md#vorlagen), zieh das Element **Tischnummer** hinein. Mit **Nur wenn Tischnummer vorhanden** erscheint es nur bei Bestellungen an den Tisch.

## 6. Ausprobieren {/* #testen */}

Solange deine Veranstaltung im Testmodus läuft, zeigt der Shop oben „Testmodus – kein echtes Geld“, und der Gast bezahlt mit einer **Testzahlung**. Die Bestellung geht trotzdem an Küche und Bar, der Bon trägt **TESTMODUS**. So prüfst du vor dem Fest einmal den ganzen Weg: Schild scannen, bestellen, Bon an der Bar.

## So sieht es für den Gast aus {/* #gast */}

1. Er scannt den QR-Code und sieht die Speisekarte deiner Veranstaltung mit Preisen.
2. Er legt Produkte in den Warenkorb, wählt bei Bedarf Optionen und tippt auf **Zur Kasse**.
3. Unter „Wie möchtest du deine Bestellung erhalten?“ wählt er **An den Tisch** und gibt die **Tischnummer** vom Schild ein. Dazu E-Mail sowie Vor- und Nachname.
4. Er bestellt mit **Zahlungspflichtig bestellen** und bezahlt online. Die Bestellbestätigung kommt per E-Mail.

Wählt der Gast stattdessen **Abholung (To Go)**, steht keine Tischnummer auf dem Bon.

## Gut zu wissen {/* #gut-zu-wissen */}

- **Tippfehler:** Die Tischnummer ist Freitext. Vertippt sich der Gast, steht die falsche Nummer auf dem Bon. Name und Bestellnummer auf dem Bon helfen beim Zuordnen.
- **Bestellungen finden:** Du siehst sie unter [Bestellungen](./bestellungen.md) mit Kanal **Online-Shop**, Ausgabe **am Tisch** und der Tischnummer.
- **Kein Bon?** Prüf, ob der Bar-Drucker **Online** ist und ob beim **Küchenbon** ein Override-Drucker oder ein Standort-Drucker passt. Hängen Bons fest, zeigen Dashboard und **Drucker** einen [Hinweis](./drucker.md#druckwarnung).
