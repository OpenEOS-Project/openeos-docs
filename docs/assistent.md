---
sidebar_position: 17
title: Assistent
description: Speisekarte importieren und Icon-Vorschläge – was der Assistent kann, wie du ihn einschaltest und was mit deinen Daten passiert.
---

# Assistent

Der **Assistent** nimmt dir beim Einrichten einer Veranstaltung Arbeit ab. Er ist je Organisation ausgeschaltet, bis ein Admin ihn einschaltet, und taucht danach nur dort auf, wo er hilft: bei den Produkten.

## Was der Assistent kann

- **Speisekarte importieren** – Du lädst Fotos oder eine PDF deiner Speisekarte hoch oder fügst sie als Text ein. Daraus entsteht ein Vorschlag für Kategorien und Produkte mit Preis, Mehrwertsteuer, Pfand, Größenvarianten und Icon, den du in einer Tabelle prüfst, anpasst und erst dann anlegst. Schritt für Schritt beschrieben unter [Produkte → Aus Speisekarte importieren](./produkte.md#aus-speisekarte-importieren).
- **Icon-Vorschläge** – Im Produktformular steht neben dem Icon-Feld der Knopf **Vorschlag**. Er schlägt zum Produktnamen bis zu drei passende [Produkt-Icons](./produkte.md#icons) vor; ein Tipp übernimmt eines. Beim Speisekarten-Import bekommt jede Zeile automatisch solche Vorschläge.

Mehr macht der Assistent nicht. Er bestellt nichts, kassiert nichts und ändert nichts, was du nicht vorher in einer Vorschau bestätigt hast.

Wer einen eigenen Agenten wie Claude oder Cursor an OpenEOS anbinden möchte, findet das unter [KI-Agenten verbinden](./ki-agenten.md) – das läuft über einen API-Zugang und ist vom Assistenten unabhängig.

:::info[Vorschläge können Fehler enthalten]
Preise, Steuersätze oder Zuordnungen können danebenliegen – vor allem bei schlecht lesbaren Fotos. Prüfe die Vorschau, bevor du Produkte anlegst. Zeilen, bei denen sich der Assistent nicht sicher ist, sind in der Vorschau markiert.
:::

### Kennzeichnung „KI-generierter Vorschlag“

Alles, was der Assistent mit dem Sprachmodell erzeugt, trägt bis zur Übernahme die Kennzeichnung **KI-generierter Vorschlag** – oben in der Vorschau des Speisekarten-Imports und bei den Icon-Vorschlägen im Produktformular, sobald ein Vorschlag vom Sprachmodell stammt. Vorschläge, die OpenEOS ohne Sprachmodell aus dem Icon-Verzeichnis findet, haben keine Kennzeichnung. So verlangt es die KI-Verordnung der EU (Art. 50) ab dem 2. Dezember 2026.

Übernommen wird nichts von allein: Produkte entstehen erst, wenn du in der Vorschau auf **… Produkte anlegen** tippst, ein Icon erst mit deinem Tipp und dem Speichern. In den angelegten Produkten steht keine Kennzeichnung – ab dann sind es deine Angaben, für die du verantwortlich bist.

## Einschalten

Der Assistent ist ausgeschaltet, bis ein Admin ihn einschaltet. Das geht mit einem Klick direkt dort, wo du ihn brauchst – oder in den Einstellungen:

- **Produktseite:** Über der Produktliste (auch in der leeren Liste) steht „Speisekarte importieren? Mit den Assistent-Funktionen wird aus Foto, PDF oder Text ein Vorschlag für Kategorien und Produkte.“ mit dem Knopf **Einschalten**.
- **Importieren:** Im Fenster **Importieren** gibt es den Reiter **Speisekarte** auch bei ausgeschaltetem Assistenten. Er erklärt kurz, was der Import macht, und bietet **Einschalten** an; danach kannst du sofort Fotos, PDF oder Text einlesen.
- **Produktformular:** Unter dem Icon-Feld weist eine kleine Zeile auf die Icon-Vorschläge hin, ebenfalls mit **Einschalten**.
- **Einstellungen:** Unter **Einstellungen → Organisation → Assistent** schaltest du **Assistent-Funktionen** ein oder wieder aus.

Neben jedem **Einschalten** steht in einem Satz, dass die Inhalte (Speisekarten, Produktnamen) an den Anbieter des Sprachmodells gehen, mit Link zur Datenschutzerklärung (siehe [Datenschutz](#datenschutz)). Ein- und ausschalten können nur **Admins** der Organisation; jeder Wechsel wird im Protokoll festgehalten, egal wo du ihn auslöst. Andere Mitglieder sehen an diesen Stellen statt des Knopfs „Frag eine Admin-Person deiner Organisation, ob sie die Assistent-Funktionen einschaltet.“

Ist der Assistent an, sehen alle, die Produkte bearbeiten dürfen, im Fenster **Importieren** den Reiter **Speisekarte** (neben **CSV**) und im Produktformular den Knopf **Vorschlag**; die Hinweise zum Einschalten verschwinden. Ist auf dem Server kein Anbieter eingerichtet (siehe unten), erscheinen sie gar nicht.

![Einstellungen – Assistent mit Tageskontingent](/img/screens/de/settings-assistant.png)

:::note[„Nicht eingerichtet“]
Steht in den Einstellungen statt des Schalters der Hinweis **Nicht eingerichtet**, ist auf diesem Server kein Anbieter für den Assistenten hinterlegt. Auf [app.openeos.de](https://app.openeos.de) ist das erledigt; wer OpenEOS selbst betreibt, richtet ihn nach [Assistent einrichten](./selbst-betreiben/assistent.md) ein.
:::

## Tageskontingent

Damit der Assistent für alle bezahlbar bleibt, gibt es je Organisation und Kalendertag ein Kontingent:

| Funktion | Standard je Tag |
|---|---|
| Speisekarten-Importe | 5 |
| Icon-Vorschläge | 500 |

Wie viel heute noch übrig ist, zeigt der Abschnitt **Tageskontingent** in den Einstellungen („Heute noch 4 von 5 Importen“) und – beim Import – der Fuß des Dialogs („Heute noch 3 Importe“). Um Mitternacht (deutsche Zeit) beginnt der Zähler von vorn. Ein Import, der fehlschlägt, kostet kein Kontingent. Die meisten Icon-Vorschläge kommen ohne Anfrage an den Anbieter aus und zählen gar nicht erst.

Wer OpenEOS selbst betreibt, legt die Grenzen selbst fest.

## Datenschutz

Für diese Funktionen werden die hochgeladenen Inhalte – Speisekarten als Foto, PDF oder Text sowie Produktnamen – an den Anbieter des Sprachmodells übertragen und dort verarbeitet. Auf [app.openeos.de](https://app.openeos.de) ist das der **IONOS AI Model Hub** der IONOS SE: Das Sprachmodell läuft in einem Rechenzentrum von IONOS in Berlin, die Daten verlassen Deutschland nicht. Die Karte **Assistent** in den Einstellungen verlinkt dazu auf die Datenschutzerklärung. Dabei gilt:

- Übertragen wird nur, was für die jeweilige Funktion nötig ist: die Speisekarte beziehungsweise die Produktnamen. Keine Bestellungen, keine Umsätze, keine Mitgliederdaten.
- Nach Angaben von IONOS liegen die Inhalte nur während der Verarbeitung im Arbeitsspeicher. Sie werden weder protokolliert noch gespeichert und **nicht zum Trainieren** von Modellen genutzt.
- Auf dem OpenEOS-Server liegen hochgeladene Dateien nur, bis du den Vorschlag übernimmst oder verwirfst – spätestens **nach 24 Stunden** werden sie gelöscht. Der Vorschlag selbst (die erkannte Liste) bleibt 30 Tage, falls du ihn noch einmal brauchst. Die Dateien sind nicht öffentlich erreichbar.

Die Einzelheiten stehen in der [Datenschutzerklärung](https://openeos.de/datenschutz). Auf einem selbst betriebenen Server wählt der Betreiber den Anbieter ([Assistent einrichten](./selbst-betreiben/assistent.md)); dann gelten dessen Bedingungen. Wer den Assistenten nicht nutzen möchte, lässt ihn einfach ausgeschaltet – alles andere in OpenEOS funktioniert unverändert.
