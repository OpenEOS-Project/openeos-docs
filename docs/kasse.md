---
sidebar_position: 20
title: An der Kasse verkaufen
description: Tisch öffnen, bestellen, senden, kassieren — der Ablauf an der Kasse am Festtag.
---

# An der Kasse verkaufen

Diese Seite beschreibt die Kasse selbst — also das, was dein Team am Festtag tut. Wie ein Gerät zur Kasse wird, steht unter [Geräte verbinden](./geraete.md); wie Tische und Tischplan entstehen, unter [Tische](./tische.md).

:::tip[Vorher ausprobieren]
Solange die Veranstaltung im **Testmodus** steht, kannst du den gesamten Ablauf durchspielen: bis zu 25 Bestellungen kosten nichts. Die Kasse zeigt dann unter dem Kopf einen schmalen Warnstreifen „Testmodus – Buchungen zählen nicht und werden beim Aktivieren gelöscht“; er lässt sich nicht wegklicken und bleibt auf dem Telefon beim Scrollen stehen. Kassiert wird dabei mit **Bar (Test)** und **Karte (Test)** – Simulationen ohne Geld, auch ohne TSE und ohne Kartenleser (siehe [Testzahlungen im Testmodus](./betriebsarten.md#testzahlungen)). Beim Freischalten werden die Testbestellungen gelöscht, deine Einrichtung bleibt. Bis zum Verkaufsstart ist die freigeschaltete Veranstaltung **Geplant**: Die Kasse bucht weiter Testbestellungen und zeigt „Testbetrieb – Buchungen zählen nicht. Echte Verkäufe ab … um … Uhr“; nach dem Ende steht „Veranstaltung beendet – nur noch offene Bestellungen kassieren“ (siehe [Phasen](./veranstaltungen.md#phasen)).
:::

## Wie die Kasse startet {/* #start */}

Was du nach dem Einschalten siehst, hängt an zwei Einstellungen: am **Betriebsmodus** des Geräts ([Geräte](./geraete.md#betriebsmodus)) und am **Tischmodus** der Veranstaltung ([Veranstaltungen](./veranstaltungen.md#tische)).

| Gerät | Tischmodus der Veranstaltung | Die Kasse startet mit … |
|---|---|---|
| **Feste Kasse** | egal | der Bestellansicht — alles wird an der Theke gebucht |
| **Bedienung** | Keine Tische (Thekenbetrieb) | der Bestellansicht — alles wird an der Theke gebucht |
| **Bedienung** | Tischnummer frei eingeben | **Tisch öffnen** mit Ziffernblock |
| **Bedienung** | Vordefinierte Tische | **Tisch öffnen** mit der Tischwahl des Geräts: Nummer, Liste oder Karte |

Steht die Kasse auf **Gemeinsame Kasse**, kommt davor der PIN-Bildschirm „Wer bedient?“ — siehe [Anmelden und sperren](#pin-und-sperre).

## Der Kopf {/* #kopf */}

Oben steht immer dasselbe:

- **Links** der Name der Kasse und — wenn das Gerät einen [Standardbereich](./geraete.md#standardbereich) hat — der Bereich, etwa „Kasse 3 · Zelt A“. Darunter Organisation und laufende Veranstaltung. Am Telefon steht das Logo kleiner und die Veranstaltung entfällt; was nicht passt, endet mit „…“.
- **Tisch** — in der Bestellansicht zeigt eine grüne Pille, für wen du gerade buchst: „Tisch A10“, „Theke“ oder „To-go“. Ein Tipp darauf öffnet [Tisch wählen](#tisch-wechseln).
- **Status** — ein Punkt: grün **Online**, gelb **Verbinde …** oder **Keine Live-Daten**, rot mit durchgestrichenem WLAN-Symbol **Offline**. Daneben der Bondrucker der Kasse, etwa „Drucker Theke“ (bzw. „Drucker Theke offline“), sofern einer zugewiesen ist, und die Uhrzeit. Auf schmaleren Bildschirmen bleibt nur der Punkt.
- **Druckwarnung** — warten Bons länger als 30 Sekunden auf den Druck oder sind welche fehlgeschlagen, erscheint neben dem Status ein Druckersymbol mit Zahl, etwa „2 Bons warten“ oder „1 Bon nicht gedruckt“. Ein Tipp darauf öffnet den [Bestellverlauf](#bestellverlauf), wo du Bons nachdruckst. Ist nur der Drucker oder der Drucker-Agent offline, kommen wartende Bons von selbst, sobald er wieder läuft (siehe [Drucker](./drucker.md#druckwarnung)).
- **Menü** (die drei Striche) — **Bestellverlauf**, **Offene Bestellungen**, **Pfand-Rückgabe**, [Kassenbuch](#kassenbuch), **Kassenlade öffnen**, [Tisch übergeben](#tisch-uebergeben), [Notfall-Support](#notfall-support), [Darstellung](#darstellung), **Quellcode (AGPL-3.0)** und **Gerät abmelden**. Es erscheint nur, was an dieser Kasse eingerichtet ist und was die angemeldete Person darf.
- **Bedienung** — an einer Gemeinsamen Kasse oder mit fester Bedienung ein Chip mit Farbe und Kurzname der angemeldeten Person. Ein Tipp darauf öffnet [Mein Zwischenstand](./bedienungen.md#zwischenstand), für eine Schichtleitung dazu [Abrechnen](./bedienungen.md#abrechnen). An einer Gemeinsamen Kasse stehen dort außerdem **Wechseln**, **Sperren** und **Abmelden**.

Unter dem Kopf steht höchstens **ein** Hinweis, der wichtigste zuerst:

1. „Veranstaltung beendet – nur noch offene Bestellungen kassieren“ nach dem Verkaufsende,
2. „Testbetrieb – Buchungen zählen nicht. Echte Verkäufe ab … um … Uhr“, solange die Veranstaltung **Geplant** ist, bzw. „Testmodus – Buchungen zählen nicht und werden beim Aktivieren gelöscht“ im Testmodus (am Telefon gekürzt); in der [Demo-Veranstaltung](./veranstaltungen.md#demo) steht stattdessen „Demo-Veranstaltung im Testmodus – Beispieldaten, Buchungen zählen nicht“,
3. „Keine Verbindung – Senden und Kassieren gehen erst wieder, wenn die Kasse online ist.“,
4. „TSE nicht erreichbar – du kannst weiter kassieren, der Bon wird als „Beleg ohne Signatur“ gekennzeichnet.“,
5. „Bargeld gesperrt – ohne aktive TSE nimmt diese Kasse kein Bargeld an. Karte und online gehen weiter.“, wenn in Deutschland in „Alle Funktionen“ die Cloud-TSE fehlt,
6. „Nur Bons – hier wird nicht kassiert. Bezahlt wird außerhalb von OpenEOS.“ in der Betriebsart [Nur Bons](./betriebsarten.md#nur-bons).

Ganz unten steht eine schmale Zeile mit Copyright, Version, Impressum und Datenschutz; am Telefon und auf hochkant gehaltenen Tablets steht sie am Ende der Seite, über der Warenkorb-Leiste.

### Hell oder dunkel {/* #darstellung */}

Im **Menü** wählst du unter **Darstellung** zwischen **Hell**, **Dunkel** und **System** (folgt der Einstellung des Geräts). Die Wahl gilt nur für diese Kasse und wirkt sofort — abends im Zelt ist Dunkel angenehmer, in der Sonne Hell besser lesbar. Kundendisplay und Stationsanzeige stellst du getrennt unter [Anzeigen](./anzeigen.md) ein.

## Tisch öffnen {/* #tisch-oeffnen */}

![Startansicht: Tisch öffnen mit Ziffernblock und offenen Tischen](/img/screens/de/pos-start.png)

Im Tischbetrieb beginnt jede Bestellung mit der Frage: Für welchen Tisch? Wie du den Tisch findest — per **Nummer**, aus der **Liste** oder auf der **Karte** —, ist für jedes Gerät fest eingestellt: unter **Geräte → Gerät → Einstellungen** bei [Tischwahl an der Kasse](./geraete.md#tischwahl). An der Kasse selbst gibt es keinen Umschalter; sie zeigt immer genau diese Ansicht, beim Öffnen und unter [Tisch wählen](#tisch-wechseln). So kann die Bedienung im Zelt mit der Karte arbeiten und die Theke mit dem Ziffernblock.

Arbeitet die Veranstaltung mit frei eingegebenen Tischnummern, zeigt jede Kasse den Ziffernblock.

### Nummer

Tippe die Tischnummer ein — am Bildschirm oder mit einer Tastatur — und dann auf **Tisch … öffnen** oder den grünen Pfeil.

- Bei **frei eingegebenen** Nummern nimmt die Kasse jede Eingabe bis fünf Zeichen.
- Bei **vordefinierten** Tischen sucht sie den passenden Tisch: `5` findet `A05`. Passen mehrere (etwa `A05` und `B05`), erscheinen sie als Auswahl darunter. Gibt es keinen, steht dort „Kein Tisch „…““, und Öffnen geht nicht.

### Liste

![Alle Tische des Bereichs mit Status und Betrag](/img/screens/de/pos-tables.png)

Alle freigegebenen Tische nach Bereichen, der Standardbereich der Kasse zuerst. Jeder Tisch zeigt seinen Zustand:

| Farbe | Bedeutung |
|---|---|
| hell | **frei** |
| grün | **offen** — es gibt Bestellungen, die noch nicht bezahlt sind, oder einen Warenkorb an dieser Kasse; dazu der offene Betrag |
| gelb | **wartet auf Bedienung** — siehe [Offene Tische](#offene-tische) |

### Karte {/* #karte */}

![Der Tischplan an der Kasse, Farben nach Status](/img/screens/de/pos-floor.png)

Der [Tischplan aus der Verwaltung](./tische.md#tischplan) mit denselben Farben, dazu Wände, Zonen und die Raumform zur Orientierung. Tippe den Tisch an, der geöffnet werden soll. Gibt es mehrere Bereiche, wählst du sie über Reiter oberhalb der Karte. Auf dem Telefon lässt sich die Karte seitlich wischen.

Die Karte gibt es, sobald ein Bereich einen Tischplan hat. Steht die Tischwahl des Geräts auf **Automatisch**, zeigt die Kasse die Karte, wenn ihr Standardbereich einen Plan hat, sonst die Liste.

### Ohne Tisch: Theke und To-go

Unter dem Ziffernblock (bzw. unter Liste und Karte) stehen **Theke** und **To-go**. Damit buchst du ohne Tisch, etwa für jemanden, der direkt an der Theke kauft. To-go-Bestellungen bekommen den Vermerk „To-go“, damit Küche und Ausgabe sie erkennen.

### Offene Tische {/* #offene-tische */}

Rechts (am Telefon unter der Tischwahl) stehen alle Tische, an denen etwas offen ist — zuerst die wartenden, die ältesten oben. Jede Zeile zeigt den Betrag und den Grund:

- „2 Bestellungen offen“ — gesendet, aber noch nicht kassiert
- „3 Artikel nicht gesendet“ — ein [geparkter Warenkorb](#tisch-wechseln) an dieser Kasse
- **Gastbestellung** · „wartet seit 4 Min.“ — ein Gast hat selbst bestellt (Online-Bestellung). Wer den Tisch öffnet, bestätigt damit, dass sich jemand kümmert; der Tisch ist danach nicht mehr gelb.
- **Fertig zum Servieren** — Küche oder Theke haben Positionen als fertig gemeldet; sie müssen an den Tisch. Siehe [Serviert](#serviert).

Ein Tipp auf die Zeile öffnet den Tisch.

Arbeitet die Kasse mit [Bedienungen](./bedienungen.md), zeigt jeder Tisch Kurzname und Farbe der verantwortlichen Bedienung — das ist, wer dort die erste Bestellung aufgenommen oder die Gastbestellung bestätigt hat. An einer **Gemeinsamen Kasse** steht über der Liste außerdem der Filter **Meine / Alle**. **Meine** ist voreingestellt: deine Tische und Tische, die noch niemandem gehören. Öffnest du einen fremden Tisch, zeigt die Kasse zum Beispiel „Tisch von Anna“ (sofern das unter [Fremde Tische](./bedienungen.md#einstellungen) nicht abgeschaltet ist). Buchen und kassieren darfst du trotzdem; das Geld zählt für dich.

## Bestellen

![Bestellansicht mit Kategorien, Artikeln und Warenkorb](/img/screens/de/pos-order.png)

1. **Kategorie wählen** — links, jede mit ihrer Farbe und ihrem Icon aus der Verwaltung ([Kategorien](./kategorien.md)). Ganz oben stehen die **Favoriten**, sofern in der Verwaltung welche markiert sind ([Produkte](./produkte.md#favoriten)).
2. **Artikel antippen** — jeder Tipp legt einen weiteren in den Warenkorb; die Zahl auf der Kachel zeigt, wie viele es sind. Die Lupe oben rechts **sucht** über alle Artikel.
3. **Menge ändern** — im Warenkorb mit **−** und **+**. Bei einem Stück wird aus dem Minus ein Papierkorb.

Auf den Kacheln steht unter dem Namen die erste Zeile der Beschreibung (etwa „0,5 l“), rechts das Produktbild bzw. das Icon der Kategorie. Kleine Zeichen unten rechts sagen: Der Artikel hat **Optionen**, oder es kommt **Pfand** dazu. Wird der Bestand knapp, steht „noch 3“ auf der Kachel; ausverkaufte Artikel sind ausgegraut.

### Optionen und Notizen

![Optionen eines Artikels mit Notiz für die Küche](/img/screens/de/pos-options.png)

Hat ein Artikel Optionen, öffnet sich beim Antippen ein Fenster:

- Optionen wählst du als Schaltflächen; Aufpreise stehen dabei. „mehrere möglich“ erlaubt mehrere, **Pflicht** muss gewählt sein, bevor es weitergeht.
- Bei **Zutaten** sind alle vorausgewählt; was abgewählt wird, kommt als „ohne …“ auf den Bon.
- **Notiz für die Küche** — zum Beispiel „gut durch“.
- Unten Menge und **Hinzufügen** mit dem Preis.

Tippst du später auf eine noch nicht gesendete Zeile im Warenkorb, öffnet sich dasselbe Fenster zum Ändern.

### Der Warenkorb

Der Warenkorb rechts gehört zum geöffneten Tisch. Er hat bis zu zwei Abschnitte:

- **Gesendet** — was für diesen Tisch schon an Küche und Theke ging, mit Zustand: *gesendet*, *fertig* oder *serviert*. Diese Zeilen kannst du hier nicht mehr ändern; stornieren geht über den [Bestellverlauf](#bestellverlauf).
- **Neu** — was du gerade eintippst.

Darunter die Summen, eine Zeile je Pfandart (etwa „Becherpfand (3 à 2,00 €)“) und **Gesamt**. Wird Pfand berechnet, zeigt ein grünes Feld, wie viele **Pfandmarken** du ausgeben musst. Der Papierkorb oben leert nur die neuen Zeilen; ab drei Zeilen fragt die Kasse vorher nach.

## Senden oder kassieren {/* #senden-oder-kassieren */}

Unten im Warenkorb stehen ein oder zwei Knöpfe. Welche, entscheidet der **Kassiermodus** der [Veranstaltung](./veranstaltungen.md#kassiermodus):

| Kassiermodus | Knöpfe | So läuft es |
|---|---|---|
| **Sofort kassieren** | **Kassieren** | Bestellen und bezahlen in einem Schritt. Erst mit dem Bezahlen entsteht die Bestellung und geht an Küche und Theke. Einen Knopf **Senden** gibt es nicht. |
| **Auf Deckel buchen** | **Senden** und **Kassieren** | **Senden** schickt die neuen Artikel an Küche und Theke, ohne zu kassieren; sie stehen danach unter *Gesendet*, und der Tisch ist offen. Später, oft nach mehreren Runden, kassierst du alles auf einmal. |

**Kassieren** rechnet immer alles ab, was am Tisch offen ist: alle gesendeten, noch nicht bezahlten Bestellungen und die neuen Artikel. Neue Artikel und Zahlung werden **gemeinsam** gebucht: Bricht die Zahlung ab oder wird die Karte abgelehnt, entsteht keine Bestellung, und Küche und Theke bekommen nichts, was nicht bezahlt ist.

Nach dem Senden bleibt der Tisch geöffnet, damit du weiter bestellen kannst. Nach dem Kassieren geht es zurück zu **Tisch öffnen**; an der Theke bleibt die leere Bestellansicht stehen.

Mit [Cloud-TSE](./integrationen/cloud-tse.md) bekommen Küche und Theke ihren Bon erst, wenn der Vorgang in der TSE abgesichert ist – siehe [Bon und Cloud-TSE](#tse).

### Offene Bestellungen an der Theke

Wird **auf Deckel gebucht** und ohne Tisch verkauft (Feste Kasse oder Thekenbetrieb), gibt es keine Tische, unter denen offene Bestellungen stehen. Dafür gibt es im Menü und am Warenkorb **Offene Bestellungen**: eine Liste aller offenen Bestellungen ohne Tisch. Du wählst eine oder mehrere aus und kassierst sie zusammen.

## Serviert {/* #serviert */}

Meldet die Küche oder die Theke Positionen eines Tisches als **fertig**, wird der Tisch gelb („wartet auf Bedienung“). Öffnest du ihn, steht über dem Warenkorb zum Beispiel „2 Artikel fertig zum Servieren“. Wenn das Essen am Tisch steht, tippst du auf **Serviert** — die Positionen gelten dann als ausgeliefert, und der Tisch ist wieder grün oder frei.

## Kassieren {/* #kassieren */}

![Kassieren: Betrag, Zahlart, Gegeben und Rückgeld](/img/screens/de/pos-pay.png)

**Kassieren** öffnet das Kassieren-Blatt. Links steht, was **zu zahlen** ist (mit dem enthaltenen Pfand), darunter die **Zahlart**.

Welche Zahlarten es gibt, hängt von der [Betriebsart](./betriebsarten.md) deiner Organisation ab. In **Nur Bons** gibt es kein Kassieren: Die Kasse zeigt keine Preise, und du schließt Bestellungen mit **Abgeholt** bzw. **Tisch abschließen** ab, siehe [Bestellungen abschließen](./betriebsarten.md#abschliessen).

### Bar

- **Gegeben** über den Ziffernblock eintippen oder eine **Schnellwahl** antippen: **Passend** oder die nächsten runden Beträge.
- Die Kasse zeigt das **Rückgeld** — oder in Rot, was noch fehlt.
- Ist dem Gerät eine [Kassenlade](./geraete.md#drucker) zugewiesen, öffnet sie sich, sobald Bar gewählt ist und ein Betrag offen ist – je Vorgang einmal.
- **Zahlung abschließen** bucht die Zahlung.

In der Betriebsart [Bargeldlos](./betriebsarten.md#bargeldlos) fehlt **Bar** ganz; die Kasse startet mit **Karte**.

### Karte {/* #kartenzahlung */}

Mit einem zugewiesenen SumUp-Kartenleser erscheint **Karte**. Du wählst ein **Trinkgeld** (kein, aufrunden, feste Beträge oder ein eigener Betrag) und tippst auf **Kartenzahlung starten**. Der Gast legt die Karte an den Leser; die Kasse wartet auf die Bestätigung. Mehr dazu unter [SumUp](./integrationen/sumup.md).

Im Testmodus und solange die Veranstaltung **Geplant** ist, spricht die Kasse den Leser nie an. Statt **Bar** und **Karte** bietet sie dann **Bar (Test)** und **Karte (Test)** an: **Bar (Test)** hat den Rückgeldrechner, öffnet aber nie die Kassenlade; **Karte (Test)** bucht eine simulierte Kartenzahlung ohne Leser und ohne Abbuchung. Auf dem Bon steht „Bar (Test – kein Geld)“ bzw. „Karte (Test – kein Geld)“. Mehr unter [Testzahlungen im Testmodus](./betriebsarten.md#testzahlungen).

:::warning[Karte bezahlt, Bestellung nicht gespeichert]
Erst wird das Geld abgebucht, dann die Bestellung gespeichert. Scheitert das Speichern (etwa weil die Verbindung abreißt), zeigt die Kasse „Kartenzahlung erfolgreich, Bestellung nicht gespeichert“ mit der Vorgangsnummer. Tippe dann **Erneut speichern** — und **kassiere nicht noch einmal**. Der Hinweis bleibt auch nach einem Neuladen stehen.
:::

### Rabatt

Sind [Rabatt-Bons](./rabatt-bons.md) eingerichtet, erscheint **Rabatt**. Du wählst einen Bon — feste Bons ziehen ihren Betrag ab, bei „Betrag eingeben“ tippst du ihn ein. Angewandte Bons stehen links unter dem Betrag und lassen sich dort wieder entfernen. Danach wählst du Bar oder Karte für den Rest. Deckt der Rabatt alles, heißt der Knopf **Ohne Zahlung abschließen**.

### Wertmarken {/* #wertmarken */}

Hat deine Organisation [Wertmarken](./wertmarken.md) eingerichtet (nur in **Alle Funktionen**, in Deutschland mit aktiver Cloud-TSE), gibt es beim Kassieren den Bereich **Wertmarken**: Du tippst je Markentyp ein, wie viele Marken der Gast gibt, und kassierst den Rest bar oder mit Karte. Wechselgeld in Marken gibt es nicht; sind die Marken mehr wert als offen ist, bestätigst du **Rest als Trinkgeld** oder nimmst weniger Marken. Im Menü stehen außerdem **Wertmarken verkaufen** und **Wertmarken zurücktauschen**. Einzelheiten stehen unter [Wertmarken](./wertmarken.md).

### Rechnung teilen {/* #rechnung-teilen */}

Am Tisch gibt es unter den Zahlarten **Rechnung teilen**. Du wählst die Positionen aus, die ein Gast bezahlt — nach Bestellung oder nach Kategorie sortiert — und kassierst sie bar oder mit Karte. Das wiederholst du, bis nichts mehr offen ist. Beim Kassiermodus **Auf Deckel buchen** werden neue, noch nicht gesendete Artikel vorher gesendet. Bei **Sofort kassieren** gibt es *Rechnung teilen* nur für Bestellungen, die schon offen sind (etwa Gastbestellungen), und nicht, solange neue Artikel im Warenkorb liegen.

Ohne SumUp-Leser bieten *Rechnung teilen* und *Offene Bestellungen* die Zahlart „Karte“ mit dem Zusatz *ext. Terminal* an: Du kassierst am eigenen Kartenterminal und buchst die Zahlung hier.

### Abschluss

![Abschluss mit Rückgeld und Bon](/img/screens/de/pos-done.png)

Nach dem Bezahlen zeigt die Kasse **Bezahlt** mit Betrag, Zahlart und Rückgeld, darunter den Bon und den **Beleg** als QR-Code (siehe [Beleg ausgeben](#beleg)). **Nächster Bon** geht weiter. Druckt die Kasse bei jeder Zahlung automatisch einen Bon, schließt sich das Fenster ohne Rückgeld nach fünf Sekunden von selbst. Sonst bleibt es stehen, bis du **Kein Beleg** oder **Nächster Bon** tippst – der Gast soll den Beleg in Ruhe scannen können. Mit Rückgeld bleibt es immer stehen, bis du das Geld herausgegeben hast.

## Beleg ausgeben {/* #beleg */}

Nach jeder Zahlung muss der Gast einen Beleg angeboten bekommen (Belegausgabepflicht, § 146a Abs. 2 AO). Den Weg wählt der Gast:

- **QR-Code** – steht nach dem Bezahlen sofort da. Der Gast scannt ihn mit dem Handy und sieht seinen Beleg als Seite mit **Als PDF herunterladen**. Der Link gilt 90 Tage.
- **E-Mail** – du tippst die Adresse des Gastes ein, er bekommt den Beleg als Mail mit PDF-Anhang. Absender ist dein Verein; Antworten gehen an die Kontaktadresse deiner Organisation (Einstellungen → Organisation). Die Adresse wird nur für den Versand verwendet und nicht gespeichert.
- **Bon drucken** – druckt den Kassenbon auf dem Bondrucker der Kasse, auch wenn der automatische Kassenbon aus ist. Druckt die Kasse ohnehin bei jeder Zahlung, heißt der Knopf **Bon erneut drucken** und der Bon trägt „NACHDRUCK“.
- **Bewirtungsbeleg** – für Gäste, die geschäftlich bewirten (siehe [Bewirtungsbeleg](./bewirtungsbeleg.md)).
- **Kein Beleg** – der Gast möchte keinen; das schließt nur das Fenster.

Der digitale Beleg zeigt dasselbe wie der gedruckte Bon: Verein mit Anschrift, Positionen, Pfand, enthaltene MwSt je Satz (bei steuerbefreiten Vereinen ohne MwSt), Summe, Zahlart und – mit Cloud-TSE – die TSE-Angaben mit QR-Code. Testbestellungen tragen „TESTMODUS“, Trainingsbuchungen „TRAININGSBUCHUNG – KEIN VERKAUF“; war die TSE nicht erreichbar, steht das auf dem Beleg wie auf dem Bon. Namen von Gästen und Notizen zu Positionen stehen nicht darauf. Ganz unten steht klein „Kasse: OpenEOS · openeos.de“ (auf dem gedruckten Bon [abschaltbar](./drucker.md#openeos-hinweis)). Der Beleg entsteht erst nach dem Bezahlen (und, mit Cloud-TSE, nach der Signatur).

:::info[Warum der QR-Code sofort erscheint]
Ein elektronischer Beleg ist erlaubt, wenn der Gast zustimmt – das darf auch stillschweigend sein, etwa indem er den QR-Code scannt. Er gilt als bereitgestellt, sobald der Gast die Möglichkeit hat, ihn entgegenzunehmen. Den Beleg nur auf dem Bildschirm der Kasse zu zeigen, reicht dagegen nicht (AEAO zu § 146a Nr. 2.5.3, 2.5.4 und 2.5.6). Annehmen muss der Gast den Beleg nicht; „Kein Beleg“ ist also in Ordnung, nachdem er angeboten wurde.
:::

**Später noch einmal:** Im [Bestellverlauf](#bestellverlauf) öffnet **Beleg** bei jeder bezahlten Bestellung dieselben Wege. Der Beleg wird jedes Mal neu aus den gespeicherten Kassendaten erzeugt – auch wenn ein alter Link abgelaufen ist.

In der Betriebsart **Nur Bons** gibt es keine Kassenbelege (die Kasse kassiert dort nicht), also auch keinen digitalen Beleg. Bei **Ohne Zahlung abschließen** gibt es ebenfalls keinen.

## Tisch wechseln und parken {/* #tisch-wechseln */}

![Tisch wählen mit allen Tischen und „Warenkorb mitnehmen“](/img/screens/de/pos-switch.png)

Ein Tipp auf die Tisch-Pille im Kopf öffnet **Tisch wählen**: dieselbe Ansicht wie beim Öffnen (Nummer, Liste oder Karte, je nach Gerät), der aktuelle Tisch umrandet, dazu Theke und To-go.

Wechselst du den Tisch, **parkt** die Kasse den Warenkorb des alten Tisches. Kommst du zurück, ist er wieder da. Geparkte Warenkörbe stehen unter **Offene Tische** mit „… Artikel nicht gesendet“. Hast du Artikel am falschen Tisch eingetippt, setzt du vor dem Wechsel den Haken bei **Warenkorb mitnehmen** — dann ziehen die neuen Artikel mit um. **Zur Tischübersicht** führt zurück zu **Tisch öffnen**.

:::note[Geparkt heißt: nur an dieser Kasse]
Nicht gesendete Artikel liegen nur auf dem Gerät, an dem sie eingetippt wurden. Was andere Kassen sehen sollen, sendest du. Gesendete Bestellungen sind an jeder Kasse sichtbar und lassen sich dort kassieren.
:::

### Tisch übergeben {/* #tisch-uebergeben */}

Arbeitet die Kasse mit [Bedienungen](./bedienungen.md) und geht jemand nach Hause, übernimmt eine andere Bedienung den Tisch:

1. Den Tisch öffnen. Er braucht mindestens eine gesendete, noch offene Bestellung.
2. Im **Menü** auf **Tisch übergeben** tippen.
3. Bei „Wer übernimmt?“ die neue Bedienung antippen. Alle offenen Bestellungen des Tisches gehen mit.

Eigene Tische übergibt jede Bedienung selbst, fremde nur eine Schichtleitung oder ein Admin. Mehr unter [Tischübergabe](./bedienungen.md#tischuebergabe).

## Anmelden und sperren {/* #pin-und-sperre */}

Steht das Gerät auf **Gemeinsame Kasse** ([Geräte](./geraete.md#pin-und-sperre)), meldet sich vor dem Buchen jede Person mit ihrer PIN an. So ist bei jeder Bestellung und Zahlung klar, wer sie gebucht hat. Die PINs gehören zu [Bedienungen](./bedienungen.md) oder zu [Mitgliedern](./mitglieder.md).

- **Anmelden** — Der PIN-Bildschirm fragt „Wer bedient?“. Die PIN allein reicht. Ist es eingestellt, stehen darüber Namenskacheln mit Kurzname und Farbe.
- **Der Chip** — Oben rechts stehen dann Farbe und Kurzname. Ein Tipp darauf öffnet **Wechseln** (die nächste Person meldet sich an), **Sperren** und **Abmelden**.
- **Warenkorb je Bedienung** — Beim Wechseln oder Sperren merkt sich die Kasse den nicht gesendeten Warenkorb und die geparkten Tische der Person. Die Kasse zeigt dazu einen Hinweis, etwa „Der Warenkorb wird für Anna gemerkt.“ Meldet sich dieselbe Person wieder an, ist alles zurück. Das gilt nur auf diesem Gerät und nur bis zum Neuladen.
- **Automatisch sperren** — nach einer Zeit ohne Berührung (Standard 2 Minuten), aber nie während einer laufenden Zahlung. Optional sperrt die Kasse nach jedem Kassieren.
- **Neuladen** — Danach fragt die Kasse die PIN erneut ab.
- **Offline** — Entsperren geht nicht: „Keine Verbindung – Entsperren ist erst wieder online möglich“. Ein kurzer Verbindungsabbruch meldet niemanden ab.
- **Falsche PINs** — Nach 5 Fehlversuchen in 30 Minuten ist die PIN-Eingabe 30 Sekunden gesperrt, jeder weitere verdoppelt die Sperre (höchstens 15 Minuten), nach 20 bleibt sie gesperrt, bis ein Admin sie freigibt ([Falsche PINs](./bedienungen.md#fehlversuche)).

Bei **Feste Bedienung** gibt es keinen PIN-Bildschirm; der Chip zeigt die Bedienung, der das Gerät gehört, und öffnet **Mein Zwischenstand**. Wechseln und Sperren gibt es dort nicht. Bei **Ohne Bedienung** gibt es weder Chip noch Sperre.

### Storno mit Freigabe {/* #freigabe */}

Wer das Recht **Stornieren & Erstatten** hat, storniert und erstattet im [Bestellverlauf](#bestellverlauf) direkt. Fehlt es, fragt die Kasse nach der PIN einer **Schichtleitung**, eines Mitglieds mit der Berechtigung **Bestellungen** oder eines Admins. OpenEOS hält fest, wer freigegeben hat. Mehr unter [Bedienungen](./bedienungen.md#storno).

## Bestellverlauf {/* #bestellverlauf */}

Im **Menü** öffnet **Bestellverlauf** die Bestellungen der laufenden Veranstaltung, nach Tagen gruppiert, die neuesten oben.

- **Suche** nach Nummer, Tisch oder Produkt.
- **Status:** **Alle**, **In Küche**, **Fertig**, **Offen – nicht bezahlt**, **Abgeschlossen**, **Storniert** und **Erstattet**.
- Unter **Filter**: **Zahlart**, **Kasse** (**Dieses Gerät** oder **Alle Kassen**) und **Zeitraum** (**Heute** oder **Veranstaltung**). **Filter zurücksetzen** hebt alles auf.

Ein Tipp auf eine Bestellung öffnet sie mit Positionen, Zahlungen und Verlauf. Je nach Stand gibt es dort:

- **Zahlung nachholen** für eine offene Bestellung,
- **Positionen stornieren**, **Stornieren & erstatten** und **Erstatten** (teilweise nach Positionen, als Betrag oder alles) – mit Grund und, je nach [Geräte-Einstellung](./geraete.md#storno-erstatten), nur mit Freigabe,
- **Beleg**, um den Kassenbeleg erneut als QR-Code, per E-Mail oder gedruckt auszugeben – auch als [Bewirtungsbeleg](./bewirtungsbeleg.md) (siehe [Beleg ausgeben](#beleg)),
- **Küchenbon** und bei Erstattungen **Gegenbeleg** zum Nachdrucken.

Ist schon eine Position in der Küche begonnen, fragt die Kasse vor dem Stornieren nach („Küche hat schon begonnen – trotzdem stornieren?“).

## Pfand {/* #pfand */}

Hat ein Artikel [Pfand](./pfand.md), rechnet die Kasse es automatisch dazu — je nach Einstellung an der Theke, am Tisch oder bei beidem. Lässt ein Gast nur nachfüllen, stellst du im Optionen-Fenster der Zeile **Nachfüllen** ein; dafür fällt kein neues Pfand an.

Für zurückgebrachte Becher oder Flaschen gibt es die **Pfand-Rückgabe** (Menü oder der Knopf oben im Warenkorb): Du zählst je Pfandart, wie viele zurückkommen, und wählst

- **Auszahlen** — der Gast bekommt das Geld bar zurück, die Kassenlade öffnet sich, oder
- **Verrechnen** — der Betrag wird vom aktuellen Warenkorb abgezogen (nur, wenn gerade etwas im Warenkorb liegt).

Nach dem **Auszahlen** zeigt die Kasse **Pfand ausgezahlt** mit dem Beleg „Pfandrückgabe“ und seiner Belegnummer. Er wird wie der Kassenbon gedruckt: automatisch, wenn Kassenbons nach der Zahlung gedruckt werden (dann gibt es **Bon erneut drucken**), sonst über **Bon drucken**. Wie beim Verkauf schließt sich das Fenster nach fünf Sekunden von selbst. Verrechnet wird nur Pfand mit demselben [Steuersatz](./pfand.md#umsatzsteuer) – ein zurückgegebener Becher (19 %) ersetzt kein Tellerpfand (7 %).

In der Betriebsart [Bargeldlos](./betriebsarten.md#bargeldlos) gibt es kein **Auszahlen**, nur **Verrechnen** mit neuem Pfand im selben Verkauf. In [Nur Bons](./betriebsarten.md#nur-bons) gibt es kein Pfand.

## Bon und Cloud-TSE {/* #tse */}

Hat deine Organisation eine aktive [Cloud-TSE](./integrationen/cloud-tse.md), sichert die Kasse jeden Vorgang in der TSE ab, bevor sie etwas druckt:

- **Erst die Signatur, dann der Beleg.** Den Kassenbon – gedruckt oder digital – gibt es erst, wenn die TSE den Vorgang abgeschlossen und signiert hat. Das dauert meist nur einen Augenblick.
- **TSE antwortet nicht.** Nach einer kurzen Wartezeit gibt die Kasse den Bon trotzdem aus, als Ausfallbeleg mit dem Vermerk **„TSE nicht erreichbar – Beleg ohne Signatur“**. Du kassierst normal weiter, siehe [Wenn die TSE ausfällt](./integrationen/cloud-tse.md#ausfall).
- **Küchenbons erst nach der Absicherung.** Beim **Sofort kassieren** signiert die TSE die Zahlung, bevor Küche und Theke ihren Bon bekommen. Beim **Senden** – am Tisch, an der Theke auf Deckel oder bei Bestellungen aus der Verwaltung – sichert die TSE zuerst die Bestellung ab, danach druckt die Küche.
- **Bestellbeginn.** Wurde vorher bestellt und später kassiert, steht auf dem Kassenbon zusätzlich der **Bestellbeginn**: der Zeitpunkt, zu dem die erste Bestellung in der TSE abgesichert wurde.
- **Nachdruck.** Den Kassenbon druckst du im [Bestellverlauf](#bestellverlauf) erneut aus, auch wenn der automatische Kassenbon aus ist. Wurde schon einer gedruckt, trägt der neue den Vermerk **NACHDRUCK** und dieselben TSE-Angaben wie das Original; eine neue Signatur entsteht nicht.
- **Signatur kommt nach dem Ausfallbeleg doch noch an.** Dann bleibt der Bon ein Ausfallbeleg. Ein Nachdruck zeigt die Signatur nur als gekennzeichneten Hinweis „Signatur nach Belegausgabe“, ohne QR-Code.

Ohne Cloud-TSE druckt die Kasse Kassen- und Küchenbons wie gewohnt sofort.

## Kassenbuch {/* #kassenbuch */}

Nimmt deine Organisation Bargeld an, öffnet **Kassenbuch** im Menü das Bargeld dieser Kasse: **Anfangsbestand**, **Einlage**, **Entnahme** und **Kassensturz**, dazu der Soll-Bestand der Kassenlade. Wie das geht, steht unter [Kassenbuch](./kassenbuch.md). In den Betriebsarten „Nur Bons“ und „Bargeldlos“ fehlt der Menüpunkt.

## Notfall-Support {/* #notfall-support */}

Hat deine Organisation die Veranstaltung gebucht, steht im Menü während des echten Verkaufs (Phase **Aktiv**) **Notfall-Support**. Das Fenster zeigt die Telefonnummer; auf Tablet und Telefon rufst du mit **Anrufen** direkt an. Die Nummer ist nur für Störungen, die deinen Verkauf stoppen. Im Testmodus und in **Geplant** gibt es den Menüpunkt nicht. Mehr unter [Support](./support.md#notfall-support).

![Notfall-Support im Kassenmenü](/img/screens/de/pos-emergency.png)

## Am Telefon und Tablet

<img src="/img/screens/de/pos-phone.png" alt="Die Kasse auf dem Telefon mit Warenkorb-Leiste" width="320" />

Die Kasse passt sich der Bildschirmbreite an:

- **Tablet quer und PC** — Kategorien links, Artikel in der Mitte, Warenkorb rechts.
- **Telefon und Tablet hochkant** — die Kategorien liegen als Leiste oben, der Warenkorb ist unten eine grüne **Leiste** mit Anzahl und Summe. Ein Tipp darauf öffnet ihn von unten. Blätter wie Kassieren, Optionen oder Tisch wählen öffnen sich ebenfalls von unten. Die Zeile mit Copyright, Version, Impressum und Datenschutz steht am Ende der Seite.

**Wischen zum Schließen:** Jedes Blatt — Warenkorb, Kassieren, Optionen, Tisch wählen — schließt du, indem du es am Griff oder Kopf nach unten ziehst (oder im Inhalt, wenn er ganz oben steht). Lässt du zu früh los, federt das Blatt zurück. Auf der Karte ist Wischen ausgeschaltet, damit du sie verschieben kannst.

## Wenn die Verbindung abreißt

Die Kasse braucht eine Verbindung. Wie es um sie steht, zeigt der Status oben rechts:

- **Verbinde …** — die Live-Verbindung ist kurz weg. Du kannst normal weiterarbeiten.
- **Keine Live-Daten** — die Live-Verbindung fehlt länger, die Kasse fragt den Server regelmäßig selbst ab. Die Zustände der Tische können etwas hinterherhinken; unter *Offene Tische* steht dann „Stand …“ mit der Uhrzeit.
- **Offline** — keine Verbindung. Unter dem Kopf steht „Keine Verbindung – Senden und Kassieren gehen erst wieder, wenn die Kasse online ist.“ Artikel eintippen, Tische wechseln und parken geht weiter; **Senden**, **Kassieren** und Pfand auszahlen sind gesperrt.

Bestellungen werden **nicht** zwischengespeichert und später nachgeschickt. Plane das ein: Ein Zelt am Rand der Funkabdeckung ist der häufigste Grund für einen Stillstand. Prüfe den Empfang **vor** dem Fest an jedem Ort, an dem eine Kasse stehen soll.

Kassieren zwei Geräte gleichzeitig denselben Tisch, gewinnt das erste; das zweite meldet „Der Tisch wurde gerade an einem anderen Gerät kassiert.“ und zeigt den neuen Stand.

## Kasse abmelden

**Gerät abmelden** im Menü trennt das Gerät nach einer Rückfrage von der Organisation. Es muss danach [neu verbunden](./geraete.md) werden — das ist nichts für zwischendurch. Um die Kasse kurz zu verlassen, nutze [Sperren](#pin-und-sperre).
