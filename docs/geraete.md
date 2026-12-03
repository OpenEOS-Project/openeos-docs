---
sidebar_position: 11
title: Geräte (Kassen)
description: Smartphones und Tablets als Kassen registrieren und verwalten.
---

# Geräte (Kassen)

Als **Geräte** registrierst du die Smartphones und Tablets, die als Kasse (POS) dienen. OpenEOS benötigt keine spezielle Hardware – jedes moderne Gerät mit Browser kann zur mobilen Kasse werden. Geräte gehören zur **Organisation** und stehen damit für alle Veranstaltungen zur Verfügung.

Du erreichst den Bereich über **Geräte** in der Seitenleiste (Gruppe **Kasse & Geräte**).

![Geräteübersicht mit QR-Code](/img/screens/de/devices.png)

## Gerätetypen

Beim Verbinden eines Geräts legst du mit dem **Gerätetyp** fest, welche Rolle es einnimmt:

- **Kasse** – mobile Kasse (POS) zur Erfassung von Bestellungen.
- **Display** – Tablet oder Bildschirm, das entweder als [Kundendisplay](#kundendisplay) den Warenkorb einer Kasse spiegelt oder als [Stationsanzeige](#kundendisplay) Bestellungen für Küche, Bar oder Ausgabe anzeigt.

Der PC, an dem deine Bondrucker hängen, ist kein Gerät in diesem Sinn: Den **Drucker-Agent** verbindest du unter [Drucker](./drucker.md), und er erscheint nicht in dieser Geräteliste.

## Neues Gerät verbinden

![Das Gerät zeigt Zahl und QR-Code](/img/screens/de/device-pair.png)

Das Gerät zeigt eine Zahl, verknüpft wird sie in deinem Konto. Auf dem Gerät selbst brauchst du weder Zugangsdaten noch das Kürzel deiner Organisation.

1. **Auf dem Gerät** öffnest du `app.openeos.de` und wählst unten **Als Gerät verwenden (Kassen-Terminal)** — bei einem Bildschirm stattdessen **Als Anzeige verwenden (Monitor)**.
2. Das Gerät zeigt eine **achtstellige Zahl** am Stück (etwa `57308012`), darunter einen QR-Code als zweiten Weg. Die Zahl gilt **15 Minuten**; danach zeigt das Gerät von selbst eine neue.
3. **In der Verwaltung** gehst du auf **Geräte**, klickst in der Karte **Neues Gerät registrieren** auf **Gerät verbinden**, gibst die Zahl als **Verifizierungscode** ein und klickst auf **Gerät suchen**. Du kannst die Zahl auch einfügen, etwa aus einer Nachricht: Leerzeichen und Bindestriche lässt OpenEOS weg.

![Die Zahl vom Gerät eintragen und das Gerät verknüpfen](/img/screens/de/device-verify.png)
 Mit einem Telefon scannst du stattdessen den QR-Code — er führt direkt auf die Eingabemaske.
4. Bei „Gerät gefunden“ wählst du die **Organisation**, vergibst einen **Gerätenamen** (z. B. „Kasse Theke 1“), wählst den **Gerätetyp** (**Kasse** oder **Display**) und klickst auf **Verknüpfen**.

Danach wechselt das Gerät von selbst in die Kasse bzw. Anzeige.

:::note[Warum eine Zahl]
Am Tablet hat niemand das Kürzel der Organisation zur Hand, und an einem Fernseher hängt selten eine Tastatur. Eine achtstellige Zahl lässt sich ablesen und durchsagen — mehr ist nicht nötig.
:::

Damit niemand Codes durchprobiert, gibt es Grenzen: Nach zehn falschen Versuchen mit einem Code meldet OpenEOS „Mit diesem Code gab es zu viele Versuche“ – warte dann, bis das Gerät einen neuen Code zeigt. Warten von einem Anschluss aus sehr viele Geräte gleichzeitig auf die Kopplung, nimmt OpenEOS vorübergehend keine weiteren an; verknüpfe zuerst die wartenden Geräte. Ein Gerät, dessen Code abgelaufen ist, holt sich von selbst einen neuen.

Den Registrierungslink kannst du über **Kopieren** in die Zwischenablage übernehmen und z. B. per Nachricht an das Kassenpersonal verteilen.

Steht ein Gerät in der Liste noch auf **Ausstehend**, gibst du es mit **Freigeben** frei: Im Dialog **Gerät freigeben** wählst du den **Gerätetyp** (Kasse oder Display) und gibst den achtstelligen **Verifizierungscode** vom Gerät ein. Kassen starten im Betrieb „Bedienung“ (Tischservice), Displays als Kundendisplay. Beides passt du später jederzeit unter **Geräte → Gerät → Einstellungen** an.

## Geräte verwalten

Registrierte Geräte erscheinen in der Liste auf der Geräte-Seite mit Typ, Status (**Ausstehend**, **Verifiziert** oder **Gesperrt**) und wann sie zuletzt aktiv waren. Dort behältst du den Überblick, welche Kassen mit deiner Organisation verbunden sind, und kannst Geräte über ihr Menü **Bearbeiten**, **Sperren** bzw. **Entsperren** oder **Löschen**.

Mit **Nachricht senden** über der Liste schickst du allen verbundenen Geräten eine kurze Nachricht, etwa „Küche schließt in 15 Minuten“. Als **Typ** wählst du **Info**, **Warnung**, **Erfolg** oder **Fehler**.

:::warning[Freigabe erforderlich]
Ein Gerät wird erst zur Kasse, wenn du es mit dem angezeigten Code **freigibst**. So verhinderst du, dass unbefugte Geräte Bestellungen erfassen.
:::

Ein Klick auf ein Gerät öffnet seine Seite. Oben stehen Name, Status (**Online**/**Offline**) und rechts **Sperren** und **Löschen**, darunter die Reiter **Übersicht**, **Einstellungen** und — bei Kassen — **Drucker**.

## Übersicht {/* #uebersicht */}

Die Kacheln oben in der **Übersicht** zeigen auf einen Blick, wofür das Gerät eingerichtet ist:

- **Kasse** — **Betrieb** (*Bedienung* oder *Feste Kasse*), bei Bedienung darunter der Standardbereich und die Tischwahl, etwa „Bereich Zelt A · Tischwahl: Karte“. Daneben Bestellungen, Zahlungen und Umsatz des Geräts.
- **Kundendisplay** — **Verknüpft mit**: die Kasse, deren Warenkorb das Display spiegelt.
- **Stationsanzeige** — **Standort**: welche Station der Bildschirm zeigt.

Fehlt die Zuordnung, steht dort „nicht zugewiesen“ und darunter der Link **In den Einstellungen festlegen**.

## Einstellungen {/* #einstellungen */}

Unter **Einstellungen** sind die Optionen nach Themen gegliedert. Was von einer Wahl abhängt, steht direkt darunter und erscheint erst, wenn die Wahl getroffen ist. Mit **Speichern** übernimmst du alles; eine Kasse oder Anzeige übernimmt die Änderung sofort, ohne neu zu laden.

- **Allgemein** — **Gerätename** und **Gerätetyp** (**Kasse** oder **Display**). Der Typ bestimmt, welche Gruppen darunter erscheinen.

### Einstellungen einer Kasse

![Einstellungen einer Kasse: Betrieb mit Tischen, Zahlung sowie Bedienung & Sicherheit](/img/screens/de/device-settings.png)

| Gruppe | Was du einstellst |
|---|---|
| **Betrieb** | *Bedienung* oder *Feste Kasse*; bei Bedienung darunter **Tische** mit Standardbereich und Tischwahl |
| **Zahlung** | den SumUp-Kartenleser dieser Kasse (sobald [SumUp](./integrationen/sumup.md) eingerichtet ist) |
| **Bedienung & Sicherheit** | wer an der Kasse bucht (**Ohne Bedienung**, **Gemeinsame Kasse**, **Feste Bedienung**), die Sperre und **Stornieren & Erstatten** |

#### Betrieb {/* #betriebsmodus */}

- **Bedienung** — die Kasse fragt vor jeder Bestellung nach dem Tisch, sofern die Veranstaltung mit Tischen arbeitet. Für Bedienungen, die mit Tablet oder Telefon von Tisch zu Tisch gehen.
- **Feste Kasse** — keine Tischabfrage; alles wird an der Theke gebucht. Für Theke, Imbiss und Ausschank.

Ob tatsächlich nach einem Tisch gefragt wird, entscheidet zusätzlich der Tischmodus der [Veranstaltung](./veranstaltungen.md#tische). Die Übersicht steht unter [Kasse](./kasse.md#start).

#### Standardbereich {/* #standardbereich */}

Bei **Bedienung** erscheint unter der Wahl der Block **Tische**. Dort gibst du der Kasse einen **Standardbereich**, etwa *Zelt A*. Die Kasse zeigt den Bereich dann im Kopf („Kasse 3 · Zelt A“) und öffnet ihn in der Tischliste und auf dem Tischplan zuerst. Ohne Standardbereich stehen die Bereiche in ihrer normalen Reihenfolge. Bereiche legst du unter [Tische](./tische.md) an.

#### Tischwahl an der Kasse {/* #tischwahl */}

Ebenfalls im Block **Tische** legst du fest, wie diese Kasse einen Tisch öffnet:

| Tischwahl | Die Kasse zeigt beim Öffnen und unter „Tisch wählen“ … |
|---|---|
| **Automatisch** | die Karte, wenn der Standardbereich einen Tischplan hat, sonst die Liste |
| **Nummer eingeben** | den Ziffernblock |
| **Liste** | alle Tische als Kacheln, nach Bereichen |
| **Karte** | den Tischplan (erst wählbar, wenn ein Bereich einen Tischplan hat) |

An der Kasse gibt es dafür keinen Umschalter: Jede Kasse zeigt genau ihre Ansicht. So kann die Bedienung im Zelt mit der Karte arbeiten und die Theke mit dem Ziffernblock. Arbeitet die Veranstaltung mit **frei eingegebenen** Tischnummern, zeigt jede Kasse den Ziffernblock.

#### Bedienung & Sicherheit {/* #pin-und-sperre */}

Hier legst du fest, wer an dieser Kasse bucht und was dafür nötig ist. Unter **Bedienungen** wählst du einen von drei Modi:

- **Ohne Bedienung** — wie bisher: Niemand meldet sich an, Buchungen zählen für das Gerät. Die Kasse ist für jeden bedienbar, der das Gerät in der Hand hat.
- **Gemeinsame Kasse** — vor dem Buchen meldet sich eine Bedienung mit ihrer PIN an („Wer bedient?“). Wechseln und Sperren gehen mit einem Tipp. Für Kassen, an denen mehrere Leute arbeiten.
- **Feste Bedienung** — das Gerät gehört einer Bedienung, etwa ihr Handy. Darunter wählst du die **Bedienung**; alle Buchungen des Geräts zählen für sie. Eine PIN-Eingabe gibt es nicht. Wird diese Bedienung deaktiviert, zeigt die Kasse „Gerät ist keiner Bedienung zugeordnet“, bis du eine andere wählst.

Bei **Gemeinsame Kasse** erscheint darunter der Block **Sperre**:

| Einstellung | Was sie bewirkt |
|---|---|
| **Automatisch sperren nach** | **Nie**, **30 Sekunden**, **1**, **2**, **5** oder **10 Minuten** ohne Berührung. Standard: 2 Minuten. Während einer laufenden Zahlung sperrt die Kasse nie. |
| **Nach jedem Kassieren sperren** | Für die Theke: Jede Person kassiert unter ihrem eigenen Namen. |
| **Namenskacheln auf dem PIN-Bildschirm** | Zeigt Kurzname und Farbe der Bedienungen. Standard aus, damit keine Namen sichtbar sind. |

Beim Sperren merkt sich die Kasse den Warenkorb je Bedienung auf diesem Gerät. Wie das an der Kasse aussieht, steht unter [Kasse](./kasse.md#pin-und-sperre). Die Bedienungen selbst und ihre PINs verwaltest du unter [Bedienungen](./bedienungen.md).

:::note[Früher „PIN erforderlich“]
Den Schalter **PIN erforderlich** gibt es nicht mehr. Kassen, bei denen er an war, stehen automatisch auf **Gemeinsame Kasse**; alle anderen auf **Ohne Bedienung**. Mitglieder melden sich dort weiter mit ihrer Mitglieds-PIN an.
:::

**PIN-Eingabe freigeben:** Nach 20 falschen PINs sperrt das Gerät die PIN-Eingabe, bis ein Admin sie freigibt. Oben im Block steht dann „Die PIN-Eingabe an diesem Gerät ist nach zu vielen Fehlversuchen gesperrt.“ Mit **PIN-Eingabe freigeben** geht es weiter. Kürzere Sperren ab 5 Fehlversuchen laufen von selbst ab; die Freigabe hebt auch eine noch laufende kürzere Sperre auf, siehe [Falsche PINs](./bedienungen.md#fehlversuche).

#### Stornieren & Erstatten {/* #storno-erstatten */}

Im selben Block legst du fest, wer an dieser Kasse Positionen stornieren und Bestellungen erstatten darf:

| Auswahl | Was gilt |
|---|---|
| **Erlaubt** (Standard) | Alle an der Kasse dürfen stornieren und erstatten. |
| **Nur mit PIN** | Die Kasse fragt jedes Mal eine PIN ab: die einer Schichtleitung, eines Mitglieds mit der Berechtigung **Bestellungen** oder eines Admins. Rechte vergibst du unter [Mitglieder](./mitglieder.md#modulbasierte-berechtigungen). |
| **Aus** | An dieser Kasse nicht möglich. Nachdruck und Zahlung nachholen gehen weiter. |

Ist eine Bedienung angemeldet, zählt ihr Recht **Stornieren & Erstatten**: Hat sie es, storniert sie direkt. Fehlt es, fragt die Kasse nach der PIN einer **Schichtleitung**, eines Mitglieds mit der Berechtigung **Bestellungen** oder eines Admins (siehe [Bedienungen](./bedienungen.md#storno)). **Aus** gilt für alle.

### Einstellungen einer Anzeige {/* #kundendisplay */}

| Gruppe | Was du einstellst |
|---|---|
| **Anzeige** | den **Anzeigemodus** und darunter, was dazugehört |
| **Aussehen & Inhalt** | Farbgebung, Schriftgröße, Kopfzeile, Text im Ruhezustand, Logo |

Unter **Anzeige** wählst du den **Anzeigemodus**:

- **Kundendisplay** — ein Tablet, das dem Gast zugewandt ist und live den Warenkorb einer Kasse spiegelt. Darunter wählst du die **Kasse**; Positionen, Mengen und Summen erscheinen dann in Echtzeit, sobald an der Kasse eingegeben wird.
- **Stationsanzeige** — zeigt die Bestellungen eines [Standorts](./standorte.md), etwa Küche oder Ausgabe. Darunter wählst du den **Standort** aus der aktiven Veranstaltung und mit **Erledigte ausblenden**, wann fertige Bestellungen verschwinden.

Neu registrierte Anzeigen starten als Kundendisplay. Mehr zu beiden Arten und zu **Aussehen & Inhalt** steht unter [Anzeigen einrichten](./anzeigen.md).

## Drucker {/* #drucker */}

Den Reiter **Drucker** gibt es nur bei Kassen. Hier verbindest du die Kasse mit den Druckern, die du unter [Drucker](./drucker.md) übernommen hast:

- **Standarddrucker** — der Bondrucker dieser Kasse. Auf ihm landen Kassenbons und alle Bons, für die kein Standort zuständig ist. Mit **Testdruck** prüfst du ihn direkt von hier aus.
- **Druck-Routing** — **Fester Drucker**: alle Bons gehen auf den Standarddrucker, ohne Rücksicht auf Standorte; für eine Kasse, die direkt an ihrem Drucker hängt. **Dynamisches Routing**: die Routing-Kette — Drucker des Produkt-Standorts, sonst des Kategorie-Standorts, sonst der Standarddrucker; wenn mehrere Standorte eigene Drucker haben.
- **Kassenlade** — der Drucker, an dem die Lade hängt; sie öffnet sich bei Barzahlung. Zur Auswahl stehen nur Drucker, bei denen beim Übernehmen die Kassenlade angekreuzt wurde. In den [Betriebsarten](./betriebsarten.md) „Nur Bons“ und „Bargeldlos“ bleibt die Lade zu.

Mit **Speichern** übernimmst du die Auswahl. Ohne Standarddrucker nimmt die Kasse Bestellungen trotzdem an — sie druckt nur keine Kassenbons.

## Von der Kasse zur Bestellung

Sobald ein Gerät freigegeben und eine [Veranstaltung aktiv](./veranstaltungen.md) ist, zeigt die Kasse die Produkte der aktiven Veranstaltung an. Aufgenommene Bestellungen erscheinen in Echtzeit unter [Bestellungen](./bestellungen.md) und – sofern eingerichtet – an den zugeordneten [Standorten](./standorte.md) und Druckern.
