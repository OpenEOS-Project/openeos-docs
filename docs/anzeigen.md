---
sidebar_position: 21
title: Anzeigen einrichten
description: Kundenanzeige und Küchen-/Thekenanzeige verbinden, gestalten und im Betrieb nutzen.
---

# Anzeigen einrichten

Eine **Anzeige** ist ein Bildschirm ohne eigene Bedienung: ein Fernseher, ein Tablet oder ein alter Monitor mit Mini-Rechner. OpenEOS kennt zwei Arten:

| Art | Steht wo | Zeigt |
|---|---|---|
| **Kundenanzeige** | zum Gast gedreht, neben der Kasse | den laufenden Warenkorb der Kasse |
| **Küchen- bzw. Thekenanzeige** | in der Küche oder hinter der Theke | offene Bestellungen der Station |

Beide brauchen nur einen Browser und Strom. Tastatur, Zugangsdaten oder eine Installation sind nicht nötig.

## Anzeige verbinden

![Kopplung: Zahl und QR-Code](/img/screens/de/device-pair.png)

Der Weg ist derselbe wie bei einer Kasse — das Gerät zeigt eine Zahl, verknüpft wird sie in deinem Konto.

1. Öffne auf dem Bildschirm **app.openeos.de** und wähle unten **Als Anzeige verwenden (Monitor)**.
2. Der Bildschirm zeigt eine **achtstellige Zahl** am Stück und darunter einen QR-Code. Die Zahl gilt 15 Minuten, danach erscheint von selbst eine neue.
3. Melde dich an einem anderen Gerät bei OpenEOS an, geh auf **Geräte** und klick in der Karte **Neues Gerät registrieren** auf **Gerät verbinden**.
4. Gib die Zahl als **Verifizierungscode** ein und klick auf **Gerät suchen**. Wer ein Telefon zur Hand hat, scannt stattdessen den QR-Code.

![Die Zahl vom Gerät eintragen und das Gerät verknüpfen](/img/screens/de/device-verify.png)

5. Vergib einen **Gerätenamen** (zum Beispiel *Küche* oder *Theke Nord*), wähle als **Gerätetyp** **Display** und klick auf **Verknüpfen**.

Danach wechselt der Bildschirm von selbst in die Anzeige. Du musst an ihm nichts mehr tun. Eine neue Anzeige startet als Kundendisplay; ob sie stattdessen Bestellungen einer Station zeigt, stellst du danach in den Einstellungen ein (siehe unten).

:::note[Warum eine Zahl statt Zugangsdaten]
An einem Fernseher hängt selten eine Tastatur, und das Kürzel der Organisation hat vor Ort niemand im Kopf. Die Zahl lässt sich aus einigen Metern ablesen und eintippen — mehr braucht es nicht.
:::

## Aussehen festlegen

Jede Anzeige wird einzeln eingestellt: **Geräte → Anzeige anklicken → Einstellungen**. In der Gruppe **Anzeige** wählst du den **Anzeigemodus**. Direkt darunter erscheint, was dazugehört:

- **Kundendisplay** — die **Kasse**, deren Warenkorb gezeigt wird.
- **Stationsanzeige** — der **Standort** aus der aktiven Veranstaltung und **Erledigte ausblenden**: nach 10, 30 oder 60 Sekunden, oder **Stehen lassen**.

Welche Kasse bzw. welcher Standort zugeordnet ist, siehst du auch in der **Übersicht** des Geräts in der Kachel **Verknüpft mit** bzw. **Standort**. Darunter folgt die Gruppe **Aussehen & Inhalt**:

| Einstellung | Wirkung |
|---|---|
| **Farbgebung** | **Dunkel** für abends im Zelt, **Hell** bei Tageslicht, **Nach Tageszeit** wechselt von selbst |
| **Schriftgröße** | *Groß* für Monitore, die weiter weg hängen |
| **Kopfzeile** | Eigener Text in der Kopfzeile; leer bleibt der Name deines Vereins |
| **Text im Ruhezustand** | Was im Leerlauf steht, etwa „Herzlich willkommen!“ |
| **Logo anzeigen** | Blendet das Vereinslogo in der Kopfzeile ein oder aus |

Mit **Speichern** übernimmst du die Einstellungen. Änderungen erscheinen **sofort** auf dem Bildschirm. Du musst nicht hingehen und nichts neu laden.

## Die Kundenanzeige im Betrieb

![Kundenanzeige im Leerlauf](/img/screens/de/display-customer.png)

Solange nichts kassiert wird, steht der Text im Ruhezustand da. Sobald an der zugeordneten Kasse ein Produkt hinzugefügt wird, erscheint der Warenkorb mit Positionen und Gesamtsumme — der Gast liest mit, was gebucht wurde. Nach dem Bezahlen wechselt der Bildschirm zurück in den Leerlauf. In der Betriebsart [Nur Bons](./betriebsarten.md#nur-bons) zeigt die Kundenanzeige nur Artikel und Mengen, keine Preise. Unten rechts steht klein „Kasse: OpenEOS · openeos.de“.

## Die Küchen- und Thekenanzeige im Betrieb

![Stationsanzeige mit offenen und erledigten Bestellungen](/img/screens/de/display-station.png)

Neue Bestellungen erscheinen, sobald sie an Küche und Theke gehen: beim [Kassiermodus](./veranstaltungen.md#kassiermodus) **Sofort kassieren** mit der Zahlung, bei **Auf Deckel buchen** mit **Senden**. Gezeigt wird nur, was die jeweilige Station betrifft — die Küche sieht keine Getränke, wenn diese der Theke zugeordnet sind. Welches Produkt zu welcher Station gehört, legst du unter [Standorte](./standorte.md) fest.

Die Bestellungen stehen in zwei Spalten: **Am Tisch** (wird an den Tisch gebracht) und **Abholung**. Jede Karte ist gleich aufgebaut: oben die Nummer, bei Bedarf **Eilt** oder **Hoch**, und wie lange die Bestellung schon wartet; darunter, wohin sie geht — **Tisch A11**, **Abholung**, **To-go** oder **Theke**, dazu gegebenenfalls der Name des Gasts. Darunter folgen die Positionen mit den gewählten Optionen (etwa „ohne Zwiebeln“ oder „+ Käse“) und Notizen.

Bei einem **Touchscreen** tippt die Küche bei jeder Position auf **Fertig**, sobald sie raus kann:

- Die Position wird sofort abgehakt und durchgestrichen; nur sie wartet kurz auf die Bestätigung, die anderen bleiben bedienbar.
- Sind alle Positionen einer Karte fertig, wird die Karte grün und bekommt das Zeichen **Erledigt**.
- Was danach passiert, legt **Erledigte ausblenden** fest: Nach der eingestellten Zeit verschwindet die Karte. Mit **Stehen lassen** rutscht sie nach fünf Sekunden in einen abgeschwächten Bereich **Erledigt** am Ende der Spalte; dort bleiben die letzten sechs stehen.
- Klappt die Fertigmeldung nicht, etwa ohne Verbindung, erscheint oben ein Hinweis „Position nicht als fertig gemeldet“. Tippe dann noch einmal.

Eine Fertigmeldung lässt sich an der Anzeige nicht zurücknehmen. Fertige Positionen erscheinen an der Kasse unter [Serviert](./kasse.md#serviert).

## Verbindung prüfen

Oben rechts steht, ob die Anzeige **Verbunden** ist. **Getrennt** (an der Stationsanzeige „Verbindung getrennt – wird wiederhergestellt …“) heißt: Der Bildschirm zeigt vielleicht noch alte Inhalte, bekommt aber nichts Neues mehr.

Wenn das dauerhaft dasteht:

1. Prüfe WLAN und Empfang am Standort des Bildschirms — das ist mit Abstand der häufigste Grund.
2. Lade die Seite auf dem Bildschirm neu.
3. Prüfe unter **Geräte**, ob die Anzeige dort als freigegeben geführt wird.

## Anzeige entfernen

Unter **Geräte** lässt sich eine Anzeige entfernen. Der Bildschirm fällt dann auf die Kopplung zurück und zeigt wieder eine Zahl — so gibst du ein geliehenes Tablet weiter, ohne deine Daten mitzugeben.
