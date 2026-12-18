---
sidebar_position: 6
title: Dauerbetrieb
description: Eine Veranstaltung ohne Ende für Vereinsheim, Kiosk, Kantine oder kleines Lokal – nur auf einer eigenen Installation.
---

# Dauerbetrieb

Nicht jeder verkauft nur am Festwochenende. Im **Vereinsheim**, am **Kiosk**,
in der **Kantine** oder im **kleinen Lokal** läuft die Kasse jeden Tag. Dafür
gibt es auf einer eigenen Installation den **Dauerbetrieb**: eine
Veranstaltung mit Startdatum, aber **ohne Ende**.

:::info[Nur auf einer eigenen Installation]
Den Dauerbetrieb gibt es nur im Einzelbetrieb (`DEPLOYMENT_MODE=selfhosted`).
Die gehostete Version auf [app.openeos.de](https://app.openeos.de) rechnet
pro Veranstaltungstag ab und bietet ihn nicht an; der Server lehnt ihn dort mit
`403 PERMANENT_EVENT_SELF_HOSTED_ONLY` ab.
:::

## Dauerbetrieb einschalten {/* #einschalten */}

Beim [Anlegen oder Bearbeiten einer Veranstaltung](../veranstaltungen.md#veranstaltung-erstellen)
wählst du zwischen:

| Auswahl | Angaben | Für |
|---|---|---|
| **Zeitraum** | Startdatum und Enddatum | Feste, Märkte, alles mit festem Ende |
| **Dauerbetrieb** | nur Startdatum | Vereinsheim, Kiosk, Kantine, kleines Lokal |

Alles andere – Karte, Kassiermodus, Tische, Shop – stellst du ein wie bei jeder
anderen Veranstaltung. Statt Öffnungszeiten je Tag stellst du für den Shop
Öffnungszeiten je Wochentag ein. In der Liste der Veranstaltungen trägt sie das
Abzeichen **Dauerbetrieb** und zeigt „seit …“ statt eines Zeitraums; oben in der
Seitenleiste steht **Dauerbetrieb läuft**.

Eine [Demo-Veranstaltung](../veranstaltungen.md#demo) kann nie im Dauerbetrieb
laufen. Den [Testmodus](../veranstaltungen.md#erst-testen-dann-bezahlen) gibt
es wie gewohnt.

## Geschäftstage {/* #geschaeftstage */}

Im Dauerbetrieb zählt OpenEOS in **Geschäftstagen**. Ein Geschäftstag wechselt
nicht um Mitternacht, sondern zur Stunde aus `BUSINESS_DAY_START_HOUR` –
Standard ist `6`, also 6 Uhr morgens. Ein Verkauf um 2 Uhr nachts gehört damit
noch zum Vortag.

- Die Stunde gilt für die ganze Installation, erlaubt sind `1` bis `23`.
- Phasen und Auswertungen rechnen in der Zeitzone deiner Organisation, die
  DSFinV-K-Kassenabschlüsse (nur mit TSE) in `Europe/Berlin`.
- In den Nächten der Zeitumstellung hat der Geschäftstag 23 bzw. 25 Stunden.
  Darum musst du dich nicht kümmern.

Die Stunde setzt du wie alle Einstellungen im `environment:`-Block des Dienstes
`api` (und in der `.env`):

```yaml
      BUSINESS_DAY_START_HOUR: '6'
```

Danach den API-Dienst neu starten
(`sudo docker compose up -d --force-recreate api`).

## Phasen {/* #phasen */}

Eine Veranstaltung im Dauerbetrieb durchläuft die [Phasen](../veranstaltungen.md#phasen)
wie jede andere – nur das Ende fehlt:

- **Geplant:** bis zum Verkaufsstart. Echte Verkäufe beginnen mit dem Vorlauf
  vor dem ersten Geschäftstag (Standard 12 Stunden, `EVENT_EARLY_START_HOURS`
  bzw. **Echter Verkauf beginnt vorher**), vorher bucht die Kasse
  Testbestellungen.
- **Aktiv:** ab dem Verkaufsstart, und zwar so lange, wie der Dauerbetrieb
  läuft.
- **Beendet:** erreicht sie erst, wenn du den [Dauerbetrieb beendest](#beenden).

## Dauerbetrieb beenden {/* #beenden */}

Schließt das Vereinsheim oder wechselt der Pächter, wählst du in der Liste der
Veranstaltungen im Menü **⋯** der Zeile **Dauerbetrieb beenden**. Vorgeschlagen
ist der heutige Geschäftstag als letzter; du kannst auch einen anderen Tag
wählen.

Danach verhält sich die Veranstaltung wie eine normale, die endet: Nach dem
letzten Geschäftstag läuft noch die [Kulanz](../veranstaltungen.md#verkaufsende)
(`EVENT_GRACE_HOURS`, Standard 6 Stunden), dann nimmt sie keine neuen
Bestellungen mehr an. Offene Tische kassierst du weiterhin ab, Erstatten geht
ebenfalls.

- **Wieder öffnen:** Mit **Dauerbetrieb wieder öffnen** im Menü **⋯** (oder
  **Wieder öffnen** unter **Bearbeiten**) entfernst du das Ende, der
  Dauerbetrieb läuft weiter.
- **Auf Zeitraum umstellen:** Unter **Bearbeiten** wählst du bei **Art** den
  **Zeitraum**; dann wird daraus eine normale Veranstaltung mit Enddatum.
- Die Kennzeichnung bleibt: Auch nach dem Beenden sieht man in den Listen,
  dass die Veranstaltung im Dauerbetrieb lief.

## Tagesabschluss, Kassenbuch und Abrechnung {/* #abschluss */}

Für den täglichen Ablauf ändert sich nichts:

- **[Kassenbuch](../kassenbuch.md)** und **Kassensturz** arbeiten wie immer je
  Geschäftstag. Sie gelten für die ganze Organisation, nicht für eine
  Veranstaltung.
- **[DSFinV-K-Kassenabschluss](../kassen-nachschau.md#abschluss) (nur mit TSE):** Der stündliche Lauf
  schließt jeden abgelaufenen Geschäftstag automatisch ab.
- **[Kellnerabrechnung](../bedienungen.md#abrechnung):** wie bisher je Schicht.
- **[Schichtpläne](../schichtplaene.md)** hängen an festen Tagen und
  funktionieren ganz normal.

## Auswertung {/* #auswertung */}

„Die ganze Veranstaltung“ ist im Dauerbetrieb selten die Frage, die du hast.
Für eine Veranstaltung im Dauerbetrieb bietet die [Auswertung](../auswertung.md)
deshalb als Zeitraum **Heute**, **Gestern**, **Diese Woche**, **Dieser Monat**
und einen eigenen Zeitraum an – jeweils in Geschäftstagen, also zum Beispiel
von Montag 6 Uhr bis Dienstag 6 Uhr.

Über die [API](../api-zugaenge.md) bekommst du dasselbe mit `businessDays=true`: Dann liest
der Bericht reine Daten (`YYYY-MM-DD`) in `startDate` und `endDate` als
Geschäftstage. Werte mit Uhrzeit bleiben unverändert.

```bash
# Umsatz im Dezember, nach Geschäftstagen
curl "https://kasse.mein-verein.de/api/organizations/ORGANISATIONS-ID/reports/sales?eventId=VERANSTALTUNGS-ID&startDate=2026-12-01&endDate=2026-12-31&businessDays=true" \
  -H "Authorization: Bearer oeos_…"
```

## Benachrichtigungen {/* #benachrichtigungen */}

Für eine Veranstaltung im Dauerbetrieb verschickt OpenEOS **keine**
[Erinnerungen](../einstellungen.md#benachrichtigungen) („Dein Fest rückt
näher“, „Morgen geht's los“) und auch keinen Rückblick nach dem Fest – auch
nicht, nachdem du den Dauerbetrieb beendet hast.

## Online-Shop {/* #shop */}

Nutze für den Shop die **Öffnungszeiten nach Wochentagen**. Sie laufen im
Dauerbetrieb von selbst weiter: OpenEOS plant immer die nächsten 31 Tage.
Ohne Öffnungszeiten ist der Shop rund um die Uhr offen, solange die
Veranstaltung aktiv ist.

## Cloud-TSE {/* #tse */}

Auf einer eigenen Installation ist die Cloud-TSE nicht eingerichtet; der
Betreiber muss sie selbst konfigurieren (siehe
[Gehostet oder selbst betreiben](./gehostet-oder-selbst.md#cloud-tse)). Ist
sie eingerichtet, legt `TSE_LIFECYCLE` fest, wie lange eine TSE läuft:

| `TSE_LIFECYCLE` | Mit Dauerbetrieb |
|---|---|
| `persistent` | Die TSE bleibt einfach aktiv. **Empfohlen für den Dauerbetrieb.** |
| `monthly` (Standard) | Ein laufender Dauerbetrieb zählt als „Veranstaltung läuft zum Monatsende“. Die [Abmeldung zum Monatsende](../integrationen/cloud-tse.md#laufzeit) wird darum jeden Monat verschoben (mit einem Eintrag im Audit-Log), die TSE bleibt praktisch aktiv. Beendest du den Dauerbetrieb, gilt wieder der normale Monatsrhythmus. |

Auch die automatische Einrichtung der TSE behandelt einen laufenden
Dauerbetrieb wie eine Veranstaltung, die eine TSE braucht.

```yaml
      TSE_LIFECYCLE: persistent
```

## Gästedaten {/* #gaestedaten */}

Hast du die [automatische Löschung](./betrieb.md#aufbewahrung-und-löschung)
eingeschaltet, zählt bei einer Veranstaltung ohne Ende das Datum der
Bestellung: Gästedaten werden `RETENTION_GUEST_DATA_DAYS` Tage nach der
Bestellung gelöscht – wie bisher bei Veranstaltungen ohne Ende.

## Die Einstellungen im Überblick {/* #variablen */}

| Variable | Bedeutung | Standard |
|---|---|---|
| `BUSINESS_DAY_START_HOUR` | Tageswechsel der Geschäftstage (Stunde 1–23) | `6` |
| `EVENT_EARLY_START_HOURS` | Echte Verkäufe beginnen so viele Stunden vor dem ersten Geschäftstag | `12` |
| `EVENT_GRACE_HOURS` | Kulanz nach dem letzten Geschäftstag, wenn der Dauerbetrieb beendet ist | `6` |
| `TSE_LIFECYCLE` | `monthly` oder `persistent` (nur mit eingerichteter Cloud-TSE) | `monthly` |
| `RETENTION_GUEST_DATA_DAYS` | Frist für Gästedaten, gerechnet ab der Bestellung | `30` |
