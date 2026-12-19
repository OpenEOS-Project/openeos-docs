---
sidebar_position: 3
title: Dashboard
description: Überblick über Bestellungen, Umsatz und aktuelle Aktivitäten.
---

# Dashboard

Das **Dashboard** ist deine Startseite nach der Anmeldung. Es gibt dir einen schnellen Überblick über die aktuelle Geschäftstätigkeit deiner Organisation.

![Dashboard](/img/screens/de/dashboard.png)

## Erste Schritte und Hinweise {/* #erste-schritte */}

Solange deine Einrichtung noch nicht fertig ist, steht oben die Karte **Erste Schritte** mit den Schritten **Veranstaltung anlegen**, **Verkauf freigeben**, **Kategorien anlegen**, **Produkte anlegen** und **Kasse freigeben**. **Los** führt jeweils zur passenden Seite, erledigte Schritte sind abgehakt. Mit **Ausblenden** schließt du die Karte.

Beim ersten Schritt kannst du statt **Eigene Veranstaltung anlegen** auch **Mit Beispieldaten ausprobieren** wählen: Dann entsteht eine [Demo-Veranstaltung](./veranstaltungen.md#demo), die nicht als eigene Veranstaltung zählt. Läuft die Demo, zeigt das Dashboard ihre Testbestellungen und darunter die Anleitung **So probierst du es aus**.

Darunter können Hinweise erscheinen:

- **Druckprobleme** – werden Bons gerade nicht gedruckt (Drucker-Agent offline, Bons warten oder sind fehlgeschlagen), steht das ganz oben, mit einem Link zu den [Druckern](./drucker.md).
- **Bargeld ohne TSE** (nur auf einer eigenen Installation) – hat der Betreiber Bargeld ohne TSE freigegeben, sehen Admins hier dauerhaft eine Warnung (siehe [Gehostet oder selbst betreiben](./selbst-betreiben/gehostet-oder-selbst.md#allow-cash-without-tse)).
- **Notfall-Support am Veranstaltungstag** – hat deine Organisation eine Veranstaltung gebucht, steht hier die Telefonnummer für kritische Störungen, solange die Veranstaltung **Geplant** oder **Aktiv** ist. Siehe [Support](./support.md#notfall-support).
- **Kleinunternehmergrenze** (nur für Organisationen in Deutschland, § 19 UStG) – weist deine Organisation keine Umsatzsteuer aus (Schalter unter **Einstellungen → Organisation → Allgemein**), warnt das Dashboard, wenn dein Umsatz in OpenEOS 80 % der Grenze von 100.000 € im laufenden Jahr erreicht oder eine Grenze (100.000 € im laufenden, 25.000 € im Vorjahr) überschritten ist. Gezählt wird nur der Umsatz in OpenEOS; Umsätze außerhalb zählen auch. Den Hinweis sehen alle mit dem Recht **Auswertung**, in [Nur Bons](./betriebsarten.md#nur-bons) erscheint er nicht.

## Zeitraum

Oben rechts wählst du, worauf sich die Zahlen beziehen: **Heute**, **7 Tage** oder **Veranstaltung** (die Tage der aktiven Veranstaltung). Alle Kacheln folgen dieser Auswahl.

## Kacheln

Das Dashboard besteht aus Kacheln. Von Haus aus siehst du:

| Kachel | Bedeutung |
| --- | --- |
| **Bestellungen** | Anzahl der Bestellungen im gewählten Zeitraum |
| **Umsatz** | Umsatz im gewählten Zeitraum |
| **Aktive Veranstaltungen** | Anzahl der laufenden Veranstaltungen |
| **Aktive Benutzer** | Aktuell angemeldete Benutzer |
| **Systemstatus** | Erreichbare Kassen, Drucker, Druck-Warteschlange und offene Bestellungen |

Weitere Kacheln fügst du über **Anpassen** hinzu: **Top-Produkte**, **Umsatz nach Stunde**, **Zahlungsmethoden**, **Niedriger Lagerbestand** und **Ereignisse** (Bestellungen, Zahlungen und Druck in Echtzeit).

## Letzte Aktivitäten

Darunter listet der Bereich **Letzte Aktivitäten** deine neuesten Bestellungen mit Uhrzeit, Betrag und Status auf. Solange noch keine Bestellungen erfasst wurden, erscheint hier ein Hinweis – starte eine Veranstaltung, um Bestellungen anzunehmen.

## Dashboard anpassen

Klicke oben rechts auf **Anpassen**. Die Kacheln bekommen einen Griff zum Verschieben, unten rechts eine Ecke zum Ändern der Größe und ein **×** zum Entfernen. Über **Kachel hinzufügen** holst du weitere Kacheln dazu. Mit **Fertig** beendest du die Bearbeitung; die Anordnung wird für dein Konto gespeichert.

![Dashboard anpassen](/img/screens/de/dashboard-customize.png)

## Aktive Veranstaltung

Links oben in der Seitenleiste, unter dem Namen deiner Organisation, siehst du die aktuell **aktive Veranstaltung** mit ihrer Phase: **Testmodus**, **Geplant · ab …** (mit dem Verkaufsstart), **Aktiv** oder **Beendet**. Im Testmodus und solange sie geplant ist, trägt sie zusätzlich den Hinweis **TEST**, die [Demo-Veranstaltung](./veranstaltungen.md#demo) den Hinweis **Demo**. Ein Klick darauf öffnet die [Veranstaltungen](./veranstaltungen.md#phasen). Viele Bereiche – etwa Produkte, Standorte und Inventur – beziehen sich immer auf die gerade aktive Veranstaltung. Ist keine aktiv, steht dort **Keine aktive Veranstaltung** – aktiviere zunächst eine (siehe [Veranstaltungen](./veranstaltungen.md#veranstaltung-aktivieren)).

Die Einträge der Seitenleiste stehen in Gruppen: oben **Dashboard** und **Veranstaltungen**, dann die Gruppe der gewählten Veranstaltung (Überschrift ist ihr Name) mit **Produkte**, **Standorte**, **Schichtpläne**, **Bestellungen**, **Inventur** und **Auswertung**, danach **Kasse & Geräte**, **Bezahlen** (fehlt in [Nur Bons](./betriebsarten.md#nur-bons)), **Organisation** und unten **Hilfe & Support** und **Dokumentation**. Du siehst nur, wofür du die Berechtigung hast. Mit einem Klick auf die Überschrift klappst du eine Gruppe zu oder wieder auf – am Computer genauso wie auf Telefon und Tablet. Dein Browser merkt sich, welche Gruppen zu sind. Die Gruppe mit der Seite, auf der du gerade bist, bleibt immer offen. In der eingeklappten Seitenleiste (nur Symbole) gibt es keine Überschriften; dort siehst du alle Einträge.
