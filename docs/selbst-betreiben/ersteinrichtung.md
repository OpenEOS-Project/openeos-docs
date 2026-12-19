---
sidebar_position: 3
title: Ersteinrichtung
description: Administrator und Organisation anlegen und die erste Veranstaltung freigeben.
---

# Ersteinrichtung

Nach dem ersten Start ist die Installation leer. Der Einrichtungsassistent legt
in einem Schritt den Administrator und die Organisation an.

## Den Assistenten aufrufen

Öffne das Dashboard im Browser — bei der Beispielkonfiguration aus der
[Installation](./installation.md) also `http://192.168.1.50:3001`. Du landest
automatisch auf der Einrichtungsseite.

Der Assistent zeigt im Einzelbetrieb direkt das Formular **Einzelbetrieb**;
eine Auswahl zwischen Betriebsarten gibt es nicht, weil es hier nur eine gibt.

### Einrichtungscode

Damit niemand anderes die frische Installation übernimmt, der zufällig ihre
Adresse kennt, fragt der Assistent nach einem **Einrichtungscode**. Den
schreibt der Server beim Start ins Protokoll, solange die Einrichtung offen
ist:

```bash
docker compose logs api | grep Einrichtungscode
```

Die Zeile sieht so aus: `Ersteinrichtung offen. Einrichtungscode: K7QM-2XRT-9HCP`.
Groß- und Kleinschreibung, Leerzeichen und Bindestriche spielen beim Eintippen
keine Rolle. Alternativ legst du den Code selbst über die Umgebungsvariable
`SETUP_TOKEN` fest (siehe [Installation](./installation.md)); dann steht er
nicht im Protokoll.

Nach der Einrichtung ist der Assistent dauerhaft geschlossen — auch wenn
später alle Benutzer gelöscht würden.

### Formular

Trage ein:

- **Einrichtungscode** — siehe oben
- **Vorname, Nachname, E-Mail-Adresse** des Administrators
- **Passwort** — mindestens 8 Zeichen, mit Groß-, Kleinbuchstabe und Ziffer —
  und dasselbe noch einmal unter **Passwort bestätigen**
- **Name der Organisation** — dein Verein, z. B. „Musikverein Testdorf“

Ein Klick auf **Einrichtung abschließen**, und das Konto steht.

:::info[Die E-Mail-Adresse muss nicht existieren]
Dieses erste Konto gilt sofort als bestätigt — es wird keine Mail versendet und
keine erwartet. Eine Adresse wie `admin@verein.local` ist in Ordnung, solange
du sie dir merkst: Sie ist dein Anmeldename.
:::

## Anmelden

Danach wirst du zur Anmeldung geleitet. Im Einzelbetrieb zeigt die Maske
direkt die Passwort-Anmeldung, weil der Weg über einen zugesandten Link einen
Mailserver voraussetzt.

## Was dieses Konto darf

Der so angelegte Administrator verwaltet die Installation **vollständig**: die
Organisation, alle Veranstaltungen, Geräte, Drucker, Mitglieder — und
zusätzlich die technischen Bereiche (Geräteliste aufräumen, Drucker zuordnen,
gesperrte Benutzer entsperren, Protokoll einsehen).

Es gibt bewusst **keine zweite Ebene darüber**. In der gehosteten Variante
existiert eine Betreiberrolle über den Kunden; im Einzelbetrieb wärst du das
selbst, also fällt die Trennung weg.

Die technischen Seiten stehen deshalb nicht in der Seitenleiste. Die
Benutzerliste mit **Entsperren** öffnest du direkt über die Adresse
`/users`, also z. B. `http://192.168.1.50:3001/users`.

## Land und Betriebsart

Die Organisation startet in **Alle Funktionen**: mit Karte und
Online-Zahlung, Bargeld je nach Land. Im Dashboard bittet OpenEOS dich, das
Land deiner Organisation festzulegen:

1. Wähle im Hinweis **Land deiner Organisation** dein Land.
2. Klicke auf **Land festlegen** und bestätige mit **Festlegen**.

Das Land legst du einmal fest. Musst du es später korrigieren, geht das nur
mit dem Konto aus der Ersteinrichtung: unter **Einstellungen → Organisation →
Betriebsart** mit **Land ändern** und einem Grund (mindestens 5 Zeichen). Die
Änderung steht im Verlauf und im Protokoll; andere Admins können ein
festgelegtes Land nicht ändern.

Die Betriebsart wählst du unter
**Einstellungen → Organisation → Betriebsart**. In Deutschland nimmt die
Kasse Bargeld nur mit aktiver TSE an (§ 146a AO); die Cloud-TSE von OpenEOS
gibt es auf einer eigenen Installation nicht. Ohne TSE kassierst du mit Karte
und online oder arbeitest in **Nur Bons**. Bargeld ohne TSE kann nur der
Betreiber mit `ALLOW_CASH_WITHOUT_TSE=true` bewusst freigeben – das verstößt
gegen § 146a AO, die Verantwortung liegt bei Betreiber bzw. Verein. Mehr unter
[Bargeld und TSE](./gehostet-oder-selbst.md#bargeld-und-tse) und
[Betriebsarten](../betriebsarten.md#selbst-betreiben).

:::warning[Deutschland ohne TSE und ohne SumUp: keine Zahlart]
Bleibst du in Deutschland ohne TSE und ohne SumUp bei **Alle Funktionen**,
haben die Kassen keine nutzbare Zahlart: Bargeld ist ohne TSE gesperrt, Karte
braucht SumUp. Wähle dann **Nur Bons** – oder richte [SumUp](../integrationen/sumup.md) unter
**Integrationen → SumUp** ein und nimm **Bargeldlos**.
:::

## Die erste Veranstaltung

Lege unter **Veranstaltungen** eine Veranstaltung an und klicke auf
**Aktivieren**. Eine Freischaltung brauchst du nicht — keine Kosten, keine
Obergrenze für Bestellungen.

Hat die Veranstaltung ein Datum, gelten wie im gehosteten Angebot die
[Phasen](../veranstaltungen.md#phasen): Bis 12 Stunden vor dem ersten
Veranstaltungstag ist sie **Geplant** und die Kasse bucht Testbestellungen,
hier ohne Obergrenze. Danach wird echt verkauft, und 6 Stunden nach dem
letzten Veranstaltungstag ist sie **Beendet**. Willst du länger verkaufen,
verlängere einfach das Ende. Die 12 Stunden Vorlauf sind fest; die Kulanz
stellst du mit `EVENT_GRACE_HOURS` im `environment:`-Block des Dienstes `api` ein; mit
`EVENT_DATE_PHASES=false` ist eine aktive Veranstaltung sofort und ohne Ende
echt aktiv.

Verkaufst du jeden Tag – im Vereinsheim, am Kiosk, in der Kantine –, wähle
beim Anlegen **Dauerbetrieb** statt **Zeitraum**. Die Veranstaltung hat dann
nur ein Startdatum und läuft, bis du sie beendest; abgerechnet und
ausgewertet wird je Geschäftstag. Mehr unter [Dauerbetrieb](./dauerbetrieb.md).

Den **Testmodus** gibt es weiterhin, aber er hat hier eine andere Bedeutung:
Er ist keine begrenzte Kostprobe, sondern ein Probelauf. Beim Aktivieren und
noch einmal zum Verkaufsstart werden die Testbestellungen gelöscht — so übst
du mit dem Team, ohne dass Übungsbuchungen in der Auswertung landen.

:::warning[Verlangt OpenEOS Geld?]
Erscheint beim Aktivieren ein Kauf-Dialog oder die Meldung *„Die
Veranstaltung ist noch nicht freigeschaltet. Bitte bestelle zuerst die
Freischaltung.“*, läuft die Installation nicht im Einzelbetrieb.
Prüfe:

```bash
curl http://localhost:3000/api/setup/status
```

Dort muss `"mode":"selfhosted"` stehen. Sonst fehlt `DEPLOYMENT_MODE` — siehe
[Installation, Schritt 4](./installation.md#4-prüfen-ob-es-läuft).
:::

## Weiter

- [Benutzer anlegen](./benutzer.md) — Team aufnehmen
- Alles Weitere — Produkte, Kassen, Displays — steht im
  [Handbuch](../intro.md) und gilt unverändert.
