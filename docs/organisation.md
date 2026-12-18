---
sidebar_position: 4
title: Organisation
description: Die Organisation als zentrale Klammer für Veranstaltungen, Produkte und Team.
---

# Organisation

In OpenEOS gehört alles zu einer **Organisation** – deinem Verein, Veranstalter oder Betrieb. Die Organisation ist die zentrale Klammer für deine Veranstaltungen, Produkte, Mitglieder, Geräte und Auswertungen.

Oben links in der Seitenleiste siehst du den Namen deiner aktiven Organisation sowie deine Rolle (z. B. **Administrator**).

![Organisationseinstellungen](/img/screens/de/settings-organisation.png)

## Organisationsdaten pflegen

Den Namen und weitere Stammdaten deiner Organisation verwalten Admins unter **Einstellungen → Organisation**, verteilt auf die Unterreiter **Allgemein**, **Kontakt**, **Steuerangaben**, **Betriebsart** und weitere (siehe [Einstellungen](./einstellungen.md#organisation)). Der Organisationsname erscheint u. a. auf Rechnungen und Bons und kann jederzeit unter **Allgemein** geändert werden.

### Steuerangaben {/* #steuerangaben */}

Unter **Einstellungen → Organisation → Steuerangaben** trägst du die **Steuernummer** und/oder die **USt-IdNr.** deiner Organisation ein und – falls er vom Namen in OpenEOS abweicht – unter **Offizieller Name** den Namen, wie er beim Finanzamt oder im Vereinsregister steht (z. B. „Turn- und Sportverein Musterdorf 1920 e. V.“). Die Anschrift steht unter **Einstellungen → Organisation → Kontakt**. Für die [Cloud-TSE](./integrationen/cloud-tse.md) in Deutschland sind **Steuernummer** und Anschrift **Pflicht**: Sie stehen in jedem [Kassenabschluss](./kassen-nachschau.md) des DSFinV-K-Exports und in der [Mitteilung ans Finanzamt](./integrationen/cloud-tse.md#mitteilung); die USt-IdNr. ersetzt die Steuernummer dafür nicht. Steht die Steuernummer im Länderformat da (wie auf dem Steuerbescheid, z. B. `12/345/67890`), wählst du das **Bundesland** dazu; im 13-stelligen ELSTER-Format ergibt es sich selbst. Optional trägst du hier die **W-IdNr.** ein (`DE123456789-00001`). Fehlen offizieller Name, Rechnungsanschrift oder (mit Cloud-TSE) Steuernummer und Bundesland, fragt der Dialog sie beim nächsten [Kauf einer Veranstaltung](./veranstaltungen.md#pflichtangaben) ab.

Hier siehst du auch, ob dein Verein LUXCODE by Lukas Lukic-Spitznagel (Betreiber von OpenEOS) den **Auftrag zur Übermittlung** der Mitteilung ans Finanzamt erteilt hat, und kannst ihn **widerrufen** oder erneut erteilen. Nach einem Widerruf übermittelt OpenEOS nichts, bis du den Auftrag wieder erteilst – bis dahin machst du die Mitteilung selbst. Der nächste Kauf mit Cloud-TSE fragt den Auftrag wieder ab.

## Datenmodell auf einen Blick

OpenEOS ist hierarchisch aufgebaut. Dieses Modell hilft zu verstehen, warum manche Einstellungen pro Veranstaltung und andere für die ganze Organisation gelten:

```
Organisation (Musterverein e.V.)
├── Mitglieder & Berechtigungen
├── Geräte (Kassen, Anzeigen) & Drucker
├── Bereiche & Tische
├── Pfand-Typen & Rabatt-Bons
├── Schichtpläne
├── Integrationen (z. B. SumUp)
└── Veranstaltung (z. B. Sommerfest 2026)
    ├── Kategorien & Produkte
    ├── Standorte (Küche, Bar, Ausgabe)
    ├── Welche Tische genutzt werden
    ├── Bestellungen
    └── Inventur & Auswertung
```

:::tip
**Geräte, Drucker, Tische, Pfand-Typen, Rabatt-Bons und Mitglieder** gehören zur Organisation und stehen über alle Veranstaltungen hinweg zur Verfügung. **Produkte, Kategorien, Standorte und Bestellungen** beziehen sich dagegen jeweils auf eine konkrete Veranstaltung. Welche Bereiche mit Tischen eine Veranstaltung nutzt, stellst du in der [Veranstaltung](./veranstaltungen.md) ein.
:::

## Mehrere Organisationen

Über die Auswahl oben links kannst du – sofern du mehreren Organisationen angehörst – zwischen diesen wechseln. Dort legst du über **Neue Organisation** auch eine weitere an; dabei wählst du auch ihr [Land](./betriebsarten.md#land). Jede Organisation hat ihre eigenen Daten, Mitglieder und Auswertungen.

Im gehosteten Betrieb kann ein Konto in höchstens **5 Organisationen** Mitglied sein – egal ob als Administrator oder Mitglied, ob selbst angelegt oder per Einladung beigetreten. Ist die Höchstzahl erreicht, ist **Neue Organisation** ausgegraut und Einladungen lassen sich nicht mehr annehmen. Brauchst du mehr, wende dich an den Support – wir heben die Grenze für dein Konto an. Für die Zahl der Mitglieder je Organisation gilt Entsprechendes, siehe [Mitglieder & Berechtigungen](./mitglieder.md#plätze-und-höchstzahl).
