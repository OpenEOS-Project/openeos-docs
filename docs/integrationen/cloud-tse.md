---
title: Cloud-TSE
description: Cloud-TSE für Bargeld in Deutschland — Voraussetzungen, automatische Einrichtung, Laufzeit im Monat der Veranstaltung, TSE-Angaben auf dem Bon, Ausfälle, Exporte für die Kassen-Nachschau und Deaktivieren.
---

import TseComingSoon from '@site/src/components/TseComingSoon';
import KassenmeldungComingSoon from '@site/src/components/KassenmeldungComingSoon';

# Cloud-TSE

<TseComingSoon />

Eine Kasse, mit der du Bargeld annimmst, braucht in Deutschland eine zertifizierte **technische Sicherheitseinrichtung (TSE)** nach der Kassensicherungsverordnung (KassenSichV). Die TSE signiert jeden Kassenvorgang, damit sich die Aufzeichnungen später nicht unbemerkt ändern lassen.

OpenEOS bindet dafür eine **nach BSI zertifizierte Cloud-TSE** an. Du brauchst keine Hardware: Deine Organisation bekommt **eine** TSE, und alle Geräte (Tablets, Handys) sind Eingabegeräte **einer** gemeinsamen Kasse. Mit aktiver TSE kannst du die [Betriebsart](../betriebsarten.md) **Alle Funktionen** mit Bargeld wählen.

:::info[Nur Deutschland]
Die Cloud-TSE gibt es nur für Organisationen in Deutschland. In anderen Ländern steht die Integration als **Nur für Deutschland** im Katalog. Was dort gilt, steht unter [Österreich, Schweiz und andere Länder](../betriebsarten.md#andere-laender).
:::

## Bald verfügbar {/* #bald-verfuegbar */}

Solange die Cloud-TSE angekündigt, aber auf deinem Server noch nicht freigeschaltet ist, siehst du in der App Folgendes:

- Im Katalog unter **Integrationen** steht die Cloud-TSE als **Bald verfügbar**. Das Fenster zeigt statt **Aktivieren** den Hinweis „Die Cloud-TSE für Barzahlungen in Deutschland kommt in Kürze. Bis dahin kassierst du in „Alle Funktionen“ mit Karte und online.“
- Unter **Einstellungen → Organisation → Betriebsart** ist **Alle Funktionen** nicht mehr ausgegraut: Du kannst die Betriebsart wählen, Bargeld wartet aber auf die Cloud-TSE. Karte und online gehen.
- Im Bezahldialog einer Veranstaltung gibt es keine Frage nach der Cloud-TSE, nur einen Hinweis **Bald verfügbar**.

Bis dahin kassierst du in [„Alle Funktionen“](../betriebsarten.md#alle-funktionen) mit Karte und online (oder nutzt [„Nur Bons“](../betriebsarten.md#nur-bons)/[„Bargeldlos“](../betriebsarten.md#bargeldlos)). Alles Weitere auf dieser Seite gilt, sobald die Cloud-TSE verfügbar ist.

Auf einer [eigenen Installation](../selbst-betreiben/intro.md) ohne Vertrag mit einem TSE-Anbieter steht die Integration dagegen als **Nicht verfügbar** im Katalog: „Auf diesem Server ist keine Cloud-TSE eingerichtet. Frag den Betreiber deiner Installation.“

## Was du brauchst

- eine Organisation in **Deutschland**,
- eine **bezahlte Veranstaltung**: Eine TSE kostet für jeden Monat, in dem sie läuft. OpenEOS legt sie deshalb erst an, wenn eine bezahlte Veranstaltung ansteht – frühestens im **Kalendermonat ihres Beginns** und nicht, solange du ihre Freischaltung noch [kostenlos stornieren](../veranstaltungen.md#stornieren) kannst – und meldet sie zum Monatsende wieder ab (siehe [Laufzeit](#laufzeit)),
- **Internet** an den Kassen. Fällt die TSE einmal aus, kassierst du trotzdem weiter (siehe [Ausfall](#ausfall)),
- die **Steuernummer** und die **Anschrift** deiner Organisation ([Steuerangaben](../organisation.md#steuerangaben)). Sie gehören in jeden Kassenabschluss und in die [Mitteilung ans Finanzamt](#mitteilung). Die USt-IdNr. ersetzt die Steuernummer dafür nicht. Bei der Registrierung fragen wir sie nicht ab: Fehlen sie, fragt der **Bezahldialog** sie beim Kauf der Veranstaltung ab (siehe [Angaben beim ersten Kauf](../veranstaltungen.md#pflichtangaben)), sonst die Seite Cloud-TSE vor dem Einrichten.

## Beim Kauf einer Veranstaltung dazunehmen {/* #automatisch */}

Die Cloud-TSE nimmst du beim Kauf einer Veranstaltung ausdrücklich dazu: In der Betriebsart **Alle Funktionen** fragt der Bezahldialog *Mit Cloud-TSE (Bargeld rechtssicher)?* – vorausgewählt ist **Nein, ohne Cloud-TSE**. Nur mit **Ja, mit Cloud-TSE** schaltet OpenEOS beim Freischalten (bezahlt oder vom Support erlassen) die Integration **Cloud-TSE** selbst ein; auf der Seite **Cloud-TSE** steht danach *Automatisch eingeschaltet beim Kauf von „…“*. Ohne „Ja“ gibt es keine TSE und keinen Aufschlag – deine Kassen nehmen dann Karte und online, aber kein Bargeld. Die TSE selbst wird zum ersten Veranstaltungstag eingerichtet (siehe [Einrichtung](#einrichtung)) – sofort, wenn die Veranstaltung schon läuft.

- **Alle Funktionen (Bestand):** Dieselbe Frage. Mit **Ja** wird deine Betriebsart beim Freischalten zu **Alle Funktionen** und die TSE folgt automatisch. Mit **Nein** bleibt alles, wie es ist.
- **Bargeldlos:** Zu **Alle Funktionen** wechselst du jederzeit. Steht eine Veranstaltung an, die du **mit Cloud-TSE** gekauft hast, schaltet OpenEOS die Integration dabei selbst ein (siehe [Betriebsarten](../betriebsarten.md#alle-funktionen)).
- **Nur Bons** und Organisationen außerhalb Deutschlands bekommen keine TSE.

**Kosten:** Die Cloud-TSE ist derzeit im Preis der Veranstaltung **inklusive** – es gibt keinen Aufschlag.

## Laufzeit: der Monat deiner Veranstaltung {/* #laufzeit */}

**Die TSE läuft für den Monat deiner Veranstaltung und wird zum Monatsende automatisch abgemeldet.** So zahlst du keinen Monat ohne Veranstaltung.

- Hast du im selben Monat **mehrere Veranstaltungen**, nutzen alle dieselbe TSE.
- Am **letzten Tag des Monats um 20:00 Uhr** meldet OpenEOS die TSE ab. Vorher holt es den Abschlussexport ab und schließt die abgelaufenen Geschäftstage ab (Kassenabschluss). Den Rest exportiert die TSE beim Abmelden selbst; OpenEOS holt ihn ab und archiviert ihn.
- Die Seite **Cloud-TSE** zeigt den Termin unter **Automatische Abmeldung**. Die Admins bekommen nach dem Abmelden eine E-Mail.
- Danach nehmen deine Kassen in Deutschland **kein Bargeld** an, bis die nächste bezahlte Veranstaltung beginnt. Für sie richtet OpenEOS automatisch eine **neue TSE** mit neuer Seriennummer ein. Bons und Exporte der alten TSE bleiben abrufbar.
- **Nächste Veranstaltung in den nächsten 3 Monaten:** Beginnt deine nächste **bezahlte Veranstaltung** in einem der **nächsten drei Kalendermonate**, bleibt die TSE einfach aktiv, statt abgemeldet und neu eingerichtet zu werden. Seriennummer und Kasse bleiben gleich.
  - **Warum:** Ein oder zwei Monate ohne Veranstaltung zu überbrücken ist günstiger, als eine neue TSE einzurichten. Diese Leermonate trägt OpenEOS – **dir wird dafür nichts berechnet**.
  - **Beispiele** (Fest im November): nächste Veranstaltung im Dezember, Januar oder Februar → die TSE bleibt bis dahin aktiv. Nächste Veranstaltung erst im März → die TSE wird Ende November abgemeldet, für März richtet OpenEOS eine neue ein.
  - Entschieden wird **jeden Monat neu** am Monatsletzten um 20:00 Uhr. Buchst du die Veranstaltung erst an diesem Tag, zählt sie noch, wenn sie bis dahin bezahlt bzw. freigeschaltet ist.
  - Stornierst du die Veranstaltung, wegen der die TSE bleibt, gilt [Freischaltung storniert](#storno): Steht keine andere bezahlte Veranstaltung in den nächsten drei Monaten an, meldet OpenEOS die TSE ab.
  - Auf der Seite **Cloud-TSE** steht dann zum Beispiel *Bleibt im Dezember aktiv, weil „Weihnachtsmarkt“ schon gebucht ist* oder *Bleibt bis zum Fest „Fasching“ im Februar aktiv – günstiger als eine neue TSE.* und darüber der neue Termin der Abmeldung.
  - Kassenabschlüsse laufen wie immer, die Exporte holt OpenEOS weiter jede Nacht ab. Ein Abschlussexport ist nicht nötig, weil die TSE weiterläuft.
- **Ausnahme:** Läuft zum Abmeldetermin gerade eine bezahlte Veranstaltung – auch nur ihr Geschäftstag (6 bis 6 Uhr), etwa ein Fest am Monatsletzten oder über den Monatswechsel –, bleibt die TSE bis zum Ende des **nächsten** Monats. Den zusätzlichen Monat trägt OpenEOS, dir wird dafür nichts berechnet; auf der Seite steht dann *Verschoben, weil „…“ über das Monatsende läuft*.

:::note[Eigene Installation]
Auf einer [eigenen Installation](../selbst-betreiben/intro.md) legt der Betreiber das Fenster mit `TSE_KEEP_WINDOW_MONTHS` fest: Standard `3`, erlaubt `0` bis `12`. `1` heißt: nur eine Veranstaltung im direkt folgenden Monat hält die TSE, `0`: nie (nur die Ausnahme unten gilt). Mit `TSE_LIFECYCLE=persistent` bleibt die TSE ohne Monatsrhythmus aktiv – empfohlen für den [Dauerbetrieb](../selbst-betreiben/dauerbetrieb.md#tse).
:::

### Freischaltung storniert {/* #storno */}

Stornierst du die [Freischaltung einer Veranstaltung](../veranstaltungen.md#stornieren) (oder hebt der Support sie auf), schaut OpenEOS, ob eine andere bezahlte Veranstaltung die TSE noch braucht: eine weitere Veranstaltung **später im selben Monat** oder die nächste in den **nächsten drei Monaten** (wie oben). Gibt es keine, meldet OpenEOS die TSE **sofort** ab, nicht erst zum Monatsende:

- Zuerst holt OpenEOS den Abschlussexport ab und schließt die abgelaufenen Geschäftstage ab, dann meldet es die TSE ab. Klappt das nicht gleich, versucht OpenEOS es automatisch weiter.
- Wird die TSE beim Stornieren gerade erst eingerichtet, meldet OpenEOS sie ab, sobald sie fertig ist.
- Die Admins bekommen eine E-Mail (*Cloud-TSE nach Stornierung abgemeldet*). Der Storno-Dialog sagt dir schon vorher, dass die TSE abgemeldet wird.
- Die Integration bleibt eingeschaltet. Für deine nächste bezahlte Veranstaltung richtet OpenEOS automatisch eine neue TSE ein.

Deine Erstattung hängt nicht an der TSE: Selbst wenn das Abmelden einmal hakt, bleibt der Storno gültig. Eine Kulanzerstattung, bei der die Freischaltung bestehen bleibt, ändert an der TSE nichts.

## 1. Integration selbst aktivieren

Du kannst die Integration auch vorab selbst einschalten:

1. In der Seitenleiste **Integrationen** öffnen und auf **Cloud-TSE** klicken.
2. Im Fenster auf **Aktivieren** klicken.

In der Seitenleiste erscheint jetzt der Eintrag **Cloud-TSE**. Das Aktivieren kostet noch nichts – es sagt nur, dass deine Organisation eine TSE möchte.

## 2. Einrichtung – meist automatisch {/* #einrichtung */}

Auf der Seite **Cloud-TSE** siehst du, welche Voraussetzungen erfüllt sind: Organisation in Deutschland, bezahlte Veranstaltung und der früheste Tag der Einrichtung.

![Einrichtung der Cloud-TSE](/img/screens/de/integrations-tse-setup.png)

- **Automatisch:** Rechtzeitig vor dem [Verkaufsstart](../veranstaltungen.md#verkaufsstart) – etwa 12 Stunden vorher, nie vor dem Monat der Veranstaltung – richtet OpenEOS die TSE selbst ein. Du musst nichts weiter tun.
- **Selbst:** Willst du vorher testen, klickst du auf **Jetzt einrichten**. Das geht im Monat der Veranstaltung, frühestens **7 Tage vor Beginn**, also erst, wenn du die Freischaltung nicht mehr kostenlos stornieren kannst. Bis dahin ist der Knopf gesperrt, und die Seite zeigt Datum und Uhrzeit, ab wann es geht. So entstehen keine TSE-Kosten für eine Veranstaltung, die du kostenlos stornierst. Hast du die Veranstaltung erst in den letzten 7 Tagen gekauft oder hat der Support sie erlassen, geht es sofort. Das Einrichten dauert meist nur wenige Sekunden; die Seite aktualisiert sich von selbst.

Ist die TSE aktiv, wird aus **Bargeldlos** automatisch **Alle Funktionen**: Deine Kassen nehmen ab sofort Bargeld an. Der Wechsel steht im Verlauf der Betriebsart.

:::tip[Die Einrichtung ist fehlgeschlagen?]
Dann steht auf der Seite **Einrichtung fehlgeschlagen** mit dem Fehler. Mit **Erneut versuchen** startest du sie noch einmal. Hilft das nicht, melde dich beim Support.
:::

## Die Seite Cloud-TSE

![Cloud-TSE aktiv](/img/screens/de/integrations-tse.png)

- **Cloud-TSE**: Zustand (**Aktiv** oder **Gestört**), Seriennummer (gekürzt, mit Kopierknopf), die Kasse (Client-ID `OEOS-…`), Produkt, die **automatische Abmeldung** zum Monatsende, Speicher, Signaturen im Monat, Ablauf des Zertifikats und der letzte Export.
- **Ausfallprotokoll**: Zeiträume, in denen die TSE nicht signiert hat.
- **Vorgänge**: alle signierten, ausgefallenen und Trainingsbuchungen. Ein Klick zeigt die TSE-Angaben mit QR-Code, so wie auf dem Bon.
- **Kassen-Nachschau**: DSFinV-K- und TSE-Export für einen Zeitraum und wie Trinkgeld im Export steht; darunter die **Kassenabschlüsse** – siehe [Kassen-Nachschau und DSFinV-K](../kassen-nachschau.md).
- **Exporte**: die archivierten TSE-Daten zum Herunterladen.
- **Gefahrenzone**: die TSE endgültig deaktivieren.

## Was auf dem Bon steht {/* #bon */}

Bei aktiver TSE stehen auf jedem Kassenbon und Gegenbeleg die TSE-Angaben – gedruckt und in der Bon-Vorschau an der Kasse:

- **Kassen-ID** (die Seriennummer der Kasse, `OEOS-…`),
- **TSE-Seriennummer** und **Signatur**, vollständig,
- **Beleg-Nr.** (fortlaufend je Kasse), **Transaktionsnummer** und **Signaturzähler**,
- **Start** und **Ende** des Vorgangs (UTC, so wie die TSE sie liefert),
- der **Bestellbeginn**, wenn vorher bestellt und später kassiert wurde (Tischbetrieb, auf Deckel),
- Signatur-Algorithmus und Zeitformat,
- ein **QR-Code** mit allen Angaben nach DSFinV-K. Prüfer können ihn mit einer Prüf-App einlesen.

![Bon-Vorschau mit TSE-Angaben](/img/screens/de/pos-tse-receipt.png)

Die TSE-Angaben lassen sich nicht abwählen. Hast du eine eigene Bon-Vorlage gestaltet, hängt OpenEOS sie automatisch an. Ein **Nachdruck** trägt den Vermerk **NACHDRUCK** und dieselbe Signatur wie der erste Bon; eine neue Transaktion entsteht nicht.

Ist deine Organisation **ohne Umsatzsteuer** (Kleinunternehmer), steht auf jedem Bon „Steuerfrei nach § 19 Abs. 1 UStG (Kleinunternehmer)“ statt der MwSt-Zeilen, siehe [Kleinunternehmer](#kleinunternehmer).

Im **Testmodus** einer Veranstaltung werden Buchungen als **Training** signiert. Auf dem Bon steht dann **TRAININGSBUCHUNG – KEIN VERKAUF**. Trainingsbuchungen bleiben gespeichert, auch wenn die Testbestellungen beim Aktivieren der Veranstaltung gelöscht werden. Die [Testzahlungen](../betriebsarten.md#testzahlungen) „Bar (Test)“ und „Karte (Test)“ sind Simulationen ohne Geld; die TSE signiert sie nicht.

Unter **Bestellungen** siehst du als Admin in jeder Bestellung den Abschnitt **Cloud-TSE** mit den Vorgängen dieser Bestellung und dem QR-Code.

## Was die TSE absichert {/* #vorgaenge */}

Mit aktiver Cloud-TSE signiert OpenEOS jeden Vorgang, der in die Kasse gehört:

- **Zahlungen** an der Kasse und in der Verwaltung, auch geteilte und gesammelte Zahlungen, mit Trinkgeld,
- **Bestellungen ohne sofortige Zahlung** (Tischbetrieb, Theke auf Deckel, Verwaltung) – vor dem Küchenbon, siehe [Bon und Cloud-TSE](../kasse.md#tse),
- **Online-Zahlungen** im Online-Shop und bei der Bestellung per QR-Code, sobald die Zahlung eingegangen ist, siehe [Online-Bestellungen](../betriebsarten.md#online),
- **Erstattungen und Stornos** mit Verweis auf den ursprünglichen Beleg,
- **Verkauf und Rücktausch von [Wertmarken](../wertmarken.md)** (die Annahme als Zahlung steckt in der Zahlung),
- **Pfand-Auszahlungen**, **Buchungen im [Kassenbuch](../kassenbuch.md)** und **Trinkgeld-Auszahlungen** an angestellte Bedienungen ([Trinkgeld](../trinkgeld.md#auszahlung)),
- **Kellnerabrechnungen** mit Soll, Ist und Differenz ([Bedienungen](../bedienungen.md#abrechnung-tse)),
- **Trainingsbuchungen** im Testmodus.

## Erst die Signatur, dann der Bon {/* #reihenfolge */}

Ein Bon gilt nur als signiert, wenn die TSE-Transaktion vor der Ausgabe des Belegs abgeschlossen ist (AEAO zu § 146a Nr. 2.2.3.3 und 2.5.2). OpenEOS druckt bzw. zeigt den Beleg deshalb erst, wenn die Signatur da ist – auch den digitalen Beleg. Damit es an der Kasse nicht hakt, wartet OpenEOS nur wenige Sekunden auf die TSE.

## Wenn die TSE ausfällt {/* #ausfall */}

Antwortet die TSE nicht rechtzeitig (z. B. kein Internet oder eine Störung beim Anbieter), **kassierst du weiter**. Der Bon ist dann ein **Ausfallbeleg**: Statt der Signatur steht darauf **„TSE nicht erreichbar – Beleg ohne Signatur“**, und die Kasse zeigt oben einen Hinweis:

> TSE ausgefallen – du kannst weiter kassieren, der Bon wird gekennzeichnet.

OpenEOS trägt den Ausfall ins **Ausfallprotokoll** ein und schickt den Admins einmal eine E-Mail. Sobald der nächste Vorgang wieder signiert ist, endet der Ausfall und der Hinweis an der Kasse verschwindet. Nachträglich signiert wird nicht – das ist so vorgesehen: Ausfallzeiten werden dokumentiert, der Bon ist gekennzeichnet, und es geht weiter (AEAO zu § 146a Nr. 1.14).

**Küchenbons während eines Ausfalls:** Solange der Ausfall andauert, wartet die Kasse vor dem Küchenbon höchstens anderthalb Sekunden auf die Absicherung der Bestellung statt der üblichen Wartezeit. Kommt keine Antwort, druckt der Küchenbon trotzdem, mit dem Vermerk **TSE-AUSFALL**. So staut sich in der Küche nichts. Kassenbons warten weiter die volle Zeit; sobald einer wieder signiert ist, gilt auch für Bestellungen wieder das normale Zeitlimit.

### Signatur nach Belegausgabe {/* #spaete-signatur */}

Manchmal hat die TSE einen Vorgang doch signiert, die Antwort kam aber erst nach dem Druck an – etwa weil die Verbindung im falschen Moment abriss. OpenEOS gleicht das regelmäßig ab und speichert die Signatur dann trotzdem. Der Bon **bleibt ein Ausfallbeleg**:

- Im DSFinV-K-Export steht der Vorgang mit den echten Signaturdaten **und** dem Vermerk „Signatur nach Belegausgabe“.
- Ein Nachdruck zeigt den Ausfallvermerk und darunter „Signatur nach Belegausgabe“ mit Transaktionsnummer, Signaturzähler und Ende – **ohne QR-Code**, damit er nicht mit einem regulär signierten Bon verwechselt wird.

Halte in deiner [Verfahrensdokumentation](../verfahrensdokumentation.md#ausfall) fest, wie ihr mit Ausfällen umgeht; das Ausfallprotokoll auf dieser Seite liefert die Zeiträume dafür.

## Mitteilung ans Finanzamt {/* #mitteilung */}

Wer eine elektronische Kasse mit TSE einsetzt, teilt das dem Finanzamt mit (§ 146a Abs. 4 AO) – je **Betriebsstätte** eine Mitteilung, mit der **Steuernummer** als Ordnungsbegriff (AEAO zu § 146a Nr. 1.16.2). Auch die Außerbetriebnahme wird mitgeteilt. Damit das möglichst wenig Arbeit macht, fragt OpenEOS beim [Kauf einer Veranstaltung mit Cloud-TSE](../veranstaltungen.md#pflichtangaben) alles Nötige ab.

Die Mitteilung übermittelt LUXCODE by Lukas Lukic-Spitznagel (Betreiber von OpenEOS) **automatisch** über die offizielle ELSTER-Schnittstelle (ERiC) – im Auftrag deines Vereins, ohne zusätzliche Kosten und ohne Zusatzprodukt. Grundlage sind § 146a Abs. 4 AO und AEAO zu § 146a Nr. 1.16.

<KassenmeldungComingSoon />

### Ablauf und Fristen {/* #mitteilung-ablauf */}

- **Anmeldung:** innerhalb eines Monats nach Beginn der Nutzung. OpenEOS meldet, sobald deine Kasse mit der Cloud-TSE in Betrieb geht (siehe [Einrichtung](#einrichtung)).
- **Abmeldung:** innerhalb eines Monats nach dem Ende der Nutzung (Außerbetriebnahme), wenn dein Verein die Kasse nicht mehr nutzt.
- **Korrektur:** Ändern sich gemeldete Angaben – etwa ein anderer Festort oder eine neue Anschrift –, übermittelt OpenEOS eine Korrektur.
- **TSE-Wechsel:** Ein reiner Wechsel der TSE ist derzeit nicht meldepflichtig. Ändert sich das, passt OpenEOS die Meldung an. Steht die nächste bezahlte Veranstaltung innerhalb von drei Monaten an, behält OpenEOS die TSE ohnehin (siehe [Laufzeit](#laufzeit)).
- **Je Betriebsstätte eine Mitteilung** mit allen Kassen dieser Betriebsstätte. Bei OpenEOS sind alle Geräte einer Organisation **eine** Kasse; findet ein Fest an einem anderen Ort statt, gehört es zu dessen Betriebsstätte (siehe [Betriebsstätte](#mitteilung-angaben)). Ein Festort wird angemeldet, sobald das Fest dort beginnt, und nach dem letzten Fest an diesem Ort wieder abgemeldet.
- **Außerbetriebnahme:** Schaltest du die Integration **Cloud-TSE** ab und läuft keine TSE mehr, meldet OpenEOS die Kasse mit dem Tag der letzten Abmeldung der TSE ab. Der monatliche Wechsel der TSE ist keine Außerbetriebnahme.
- **Ohne Wartezeit für den Verkauf:** Die Übermittlung läuft im Hintergrund. Ist ELSTER kurz nicht erreichbar, versucht OpenEOS es automatisch wieder; dein Fest merkt davon nichts.

### Die Seite Kassenmeldung {/* #kassenmeldung-seite */}

Unter **Rechtliches → Kassenmeldung** (nur für Admins) siehst du, wo deine Meldung steht:

- **Bevor OpenEOS meldet** – vier Punkte, die erledigt sein müssen:
  1. der **Auftrag zur Übermittlung** (siehe [Auftrag und Widerruf](#mitteilung-auftrag)),
  2. die **Rechtsform** deiner Organisation (z. B. *Eingetragener Verein*) – das Finanzamt fragt danach,
  3. **Steuernummer und Anschrift** (siehe [Was OpenEOS abfragt](#mitteilung-angaben)),
  4. die **Datenschutz-Hinweise der Steuerverwaltung**: Die Steuerverwaltung verlangt, dass du ihre Datenschutz-Informationen vor der ersten Übermittlung liest und das bestätigst. Dazu kommen ihr Datenschutzhinweis und ein Hinweis zu den Protokolldateien der Übermittlung, die auf dem Server von OpenEOS bleiben. Die Bestätigung gilt für deine Organisation; OpenEOS speichert, wer sie wann gegeben hat.

  Fehlt etwas, wartet die Mitteilung („Wartet auf dich“) – verkauft wird trotzdem.
- **Was gemeldet wird** – je Betriebsstätte die Angaben, die übermittelt werden: Steuerpflichtiger, Rechtsform, Steuernummer, Kasse (Software, Modell, Seriennummer `OEOS-…`), Anschaffung, Inbetriebnahme, ggf. Außerbetriebnahme und die aktuelle TSE. Mit **Angaben prüfen** lässt du sie vorab von der Steuerverwaltungs-Software prüfen, **Vorschau (PDF)** zeigt die Mitteilung, wie sie übermittelt würde.
- **Verlauf** – jede Mitteilung mit Art (Anmeldung, Änderung, Abmeldung), Frist und Stand: *Geplant*, *Wartet auf dich*, *Übermittelt* (mit Datum, **Transferticket** und Finanzamt) oder *Fehler* (mit dem Grund und **Erneut senden**). Bei jeder übermittelten Mitteilung lädst du das **Übertragungsprotokoll** als PDF herunter.

Steht oben **Testbetrieb**, gehen Mitteilungen nur als Testfall an die Steuerverwaltung und werden dort verworfen (Testumgebung von OpenEOS); sie zählen nicht als Meldung.

Die Mitteilung ist **kein Antrag**: Es gibt keine Genehmigung und keinen Bescheid, und du musst auf keine Antwort des Finanzamts warten. Das Finanzamt nutzt die Angaben zum Beispiel bei einer [Kassen-Nachschau](../kassen-nachschau.md).

### Was OpenEOS abfragt {/* #mitteilung-angaben */}

- **Steuernummer** (Pflicht). Die **USt-IdNr. ersetzt sie nicht.** Du kannst sie so eintragen, wie sie auf deinem Steuerbescheid steht (Länderformat, 10 oder 11 Ziffern, z. B. `12/345/67890`) – dann brauchen wir zusätzlich das **Bundesland**, weil dieselbe Ziffernfolge in mehreren Ländern vorkommt. Oder du trägst sie im **13-stelligen ELSTER-Format** ein (z. B. `2812034567890`); dann ergibt sich das Bundesland von selbst. OpenEOS rechnet das Länderformat ins ELSTER-Format um (siehe [Steuernummer-Formate](#steuernummer-formate)).
- **W-IdNr.** (optional): die Wirtschafts-Identifikationsnummer nach § 139c AO, Format `DE123456789-00001`. Hast du schon eine, trag sie ein – sie wird mit übermittelt, sobald sie vorliegt.
- **Betriebsstätte:** Standard ist die **Anschrift deiner Organisation**. Findet ein Fest woanders statt, fragt der Kaufdialog *Findet das Fest an der Vereinsanschrift statt?* – mit **Nein, an einem anderen Ort** trägst du **Name und Anschrift des Festorts** ein. Den Festort kannst du auch gleich beim [Anlegen der Veranstaltung](../veranstaltungen.md) angeben – dann ist er im Kaufdialog schon eingetragen – und später in den Einstellungen der Veranstaltung ändern. OpenEOS ordnet nur nach Anschrift zu; ob ein Festort steuerlich eine eigene Betriebsstätte ist, entscheidet nicht OpenEOS. Bist du unsicher, frag deine Steuerberatung oder dein Finanzamt.
- **Auftrag zur Übermittlung:** Beim ersten Kauf mit Cloud-TSE bestätigst du mit einem Häkchen:

  > LUXCODE by Lukas Lukic-Spitznagel (Betreiber von OpenEOS) übermittelt die Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Abs. 4 AO) in unserem Auftrag an das Finanzamt. Die Verantwortung für die Angaben bleibt beim Verein.

  OpenEOS speichert dazu, wer den Auftrag wann erteilt hat, IP-Adresse, Browser und die Fassung des Textes. Widerrufen kannst du ihn jederzeit unter **Einstellungen → Organisation → Steuerangaben**. Bis du ihn wieder erteilst, übermittelt OpenEOS nichts für deinen Verein – die Mitteilung machst du dann selbst. Der Auftrag ist für jeden Kauf mit Cloud-TSE Pflicht: Hast du ihn widerrufen, fragt der nächste Kauf mit Cloud-TSE ihn wieder ab.

**Bestehende Organisationen** müssen nichts nachtragen: Fehlt etwas (etwa das Bundesland oder der Auftrag), fragt der Dialog es beim nächsten Kauf mit Cloud-TSE ab.

### Angaben für die Finanzamt-Meldung {/* #angaben-finanzamt */}

Unter **Rechtliches → Angaben für die Finanzamt-Meldung** (nur für Admins, siehe [Rechtliches](../einstellungen.md#rechtliches)) siehst du:

- Software, Hersteller, Version und Seriennummer der Kasse (`OEOS-…`),
- die Steuernummer, auch im 13-stelligen ELSTER-Format mit Bundesland und Finanzamtsnummer, und die W-IdNr.,
- die **Betriebsstätten**: die Anschrift deiner Organisation und jeden abweichenden Festort, jeweils mit den Veranstaltungen und den TSEs, die dabei aktiv waren,
- je TSE Seriennummer, Zertifizierungs-ID, Inbetriebnahme und Außerbetriebnahme,
- den Stand des **Auftrags zur Übermittlung**,
- was **noch fehlt** – mit Link zu der Stelle, wo du es nachträgst.

Jeder Wert hat einen Kopierknopf, damit du ihn bei Bedarf selbst in „Mein ELSTER“ eintragen kannst.

### Eingangsnachweis {/* #mitteilung-nachweis */}

ELSTER bestätigt den Eingang jeder Mitteilung **sofort elektronisch** mit einem **Transferticket**. Hat OpenEOS die Mitteilung übermittelt, stehen **Datum und Transferticket** auf der Seite [**Kassenmeldung**](#kassenmeldung-seite) – das ist dein Nachweis. Dort lädst du auch das **Übertragungsprotokoll** (PDF) herunter; leg es zu deiner [Verfahrensdokumentation](../verfahrensdokumentation.md). Mehr kommt vom Finanzamt nicht; auf einen Bescheid musst du nicht warten.

### Auftrag und Widerruf {/* #mitteilung-auftrag */}

LUXCODE by Lukas Lukic-Spitznagel (Betreiber von OpenEOS) meldet nur mit deinem **Auftrag**: dem Häkchen beim Kauf einer Veranstaltung mit Cloud-TSE (Wortlaut unter [Was OpenEOS abfragt](#mitteilung-angaben)). Die Verantwortung für die Angaben bleibt beim Verein. Widerrufen kannst du den Auftrag jederzeit unter **Einstellungen → Organisation → [Steuerangaben](../organisation.md#steuerangaben)**; danach übermittelt OpenEOS nichts mehr, und du meldest selbst (siehe unten).

### Selbst in Mein ELSTER melden {/* #mitteilung-manuell */}

Solange die automatische Meldung noch nicht verfügbar ist – oder wenn du den Auftrag widerrufen hast –, trägst du die Mitteilung selbst ein. Du brauchst dafür ein Benutzerkonto bei [Mein ELSTER](https://www.elster.de/eportal/start).

1. In OpenEOS **Rechtliches → Angaben für die Finanzamt-Meldung (ELSTER)** öffnen. Fehlt oben noch etwas, zuerst nachtragen.
2. In Mein ELSTER **Formulare & Leistungen → Alle Formulare → Sonstige Formulare** öffnen und das Formular **„Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Absatz 4 AO)“** wählen ([direkt zum Formular](https://www.elster.de/eportal/formulare-leistungen/alleformulare/aufzeichnung146a)).
3. Je **Betriebsstätte** eine Mitteilung ausfüllen: Steuernummer, Anschrift der Betriebsstätte, dann die Kasse (Software, Hersteller, Seriennummer `OEOS-…`) mit der TSE (Seriennummer, Zertifizierungs-ID) und dem Datum der Inbetriebnahme bzw. Außerbetriebnahme – jeweils mit dem Kopierknopf aus OpenEOS.
4. Absenden. ELSTER zeigt dir sofort die Eingangsbestätigung mit dem Transferticket; leg sie zu deiner [Verfahrensdokumentation](../verfahrensdokumentation.md).

### Eigene Installation {/* #mitteilung-selbst-betrieben */}

Eine [eigene Installation](../selbst-betreiben/intro.md) meldet nicht automatisch: Die Übermittlung macht bei openeos.de ein eigener Dienst, der nicht Teil von OpenEOS ist – die ELSTER-Schnittstelle (ERiC) darf nicht weitergegeben werden, und der Betreiber bräuchte eine **eigene Registrierung bei ELSTER als Softwarehersteller**. Du meldest deshalb [selbst in Mein ELSTER](#mitteilung-manuell); die Seite **Kassenmeldung** zeigt dir dort die Schritte und die Vorschau der Angaben, die Seite **Angaben für die Finanzamt-Meldung (ELSTER)** alle Werte zum Kopieren.

Wer selbst bei ELSTER registriert ist, kann einen eigenen Übermittlungsdienst nach der offenen Plugin-Schnittstelle von OpenEOS anbinden (`KASSENMELDUNG_PLUGIN_URL`, `KASSENMELDUNG_PLUGIN_SECRET`, siehe `docs/plugins.md` im Repository `openeos-api`).

### Steuernummer-Formate {/* #steuernummer-formate */}

F = Finanzamt, B = Bezirk, U = Unterscheidungsnummer, P = Prüfziffer. Das ELSTER-Format beginnt mit der vierstelligen Finanzamtsnummer, danach folgt eine `0`.

| Bundesland | Länderformat | ELSTER-Format (13 Ziffern) |
| --- | --- | --- |
| Baden-Württemberg | FF/BBB/UUUUP | 28FF0BBBUUUUP |
| Bayern | FFF/BBB/UUUUP | 9FFF0BBBUUUUP |
| Berlin | FF/BBB/UUUUP | 11FF0BBBUUUUP |
| Brandenburg | 0FF/BBB/UUUUP | 30FF0BBBUUUUP |
| Bremen | FF/BBB/UUUUP | 24FF0BBBUUUUP |
| Hamburg | FF/BBB/UUUUP | 22FF0BBBUUUUP |
| Hessen | 0FF/BBB/UUUUP | 26FF0BBBUUUUP |
| Mecklenburg-Vorpommern | 0FF/BBB/UUUUP | 40FF0BBBUUUUP |
| Niedersachsen | FF/BBB/UUUUP | 23FF0BBBUUUUP |
| Nordrhein-Westfalen | FFF/BBBB/UUUP | 5FFF0BBBBUUUP |
| Rheinland-Pfalz | FF/BBB/UUUUP | 27FF0BBBUUUUP |
| Saarland | 0FF/BBB/UUUUP (auch FF/BBB/UUUUP) | 10FF0BBBUUUUP |
| Sachsen | 2FF/BBB/UUUUP | 32FF0BBBUUUUP |
| Sachsen-Anhalt | 1FF/BBB/UUUUP | 31FF0BBBUUUUP |
| Schleswig-Holstein | FF/BBB/UUUUP | 21FF0BBBUUUUP |
| Thüringen | 1FF/BBB/UUUUP | 41FF0BBBUUUUP |

Die Prüfziffer prüft OpenEOS nicht – das macht ELSTER bei der Übermittlung.

## Exporte und Kassen-Nachschau {/* #export */}

OpenEOS holt die Daten der TSE **jede Nacht** ab (TAR-Datei nach TR-03153) und archiviert sie **zehn Jahre** – ebenso die DSFinV-K-Exporte, Trainingsbuchungen und die Daten zu Ausfällen. Unter **Exporte** siehst du Zeitraum, Größe und Prüfsumme (SHA-256) jedes Exports. Zusätzlich entsteht für jeden Geschäftstag ein **Kassenabschluss** mit dem DSFinV-K-Export.

Kommt das Finanzamt zur **Kassen-Nachschau** oder Prüfung, lädst du im Abschnitt **Kassen-Nachschau** den **DSFinV-K-Export** und den **TSE-Export (ZIP mit TAR)** für den gewünschten Zeitraum herunter. Was genau du übergibst, steht unter [Kassen-Nachschau und DSFinV-K](../kassen-nachschau.md).

## Kleinunternehmer und Steuerstatus {/* #kleinunternehmer */}

Die TSE-Pflicht gilt auch für Kleinunternehmer und steuerbegünstigte Vereine, sobald Bargeld elektronisch erfasst wird. Für die Umsatzsteuer unterscheidet OpenEOS so:

- **Ohne Umsatzsteuer** (Kleinunternehmer nach § 19 UStG, Einstellung **Keine Umsatzsteuer** unter [Einstellungen](../einstellungen.md#allgemein)): Alle Umsätze, auch Pfand und Trinkgeld an den Verein, stehen im DSFinV-K-Export mit USt-Schlüssel **6** und der Beschreibung „steuerfrei – Kleinunternehmer § 19 UStG“. Seit 2025 sind Kleinunternehmerumsätze steuerfrei, nicht „nicht steuerbar“. Kassenbon, Erstattungsbeleg, Pfandrückgabe und digitaler Beleg tragen den Hinweis „Steuerfrei nach § 19 Abs. 1 UStG (Kleinunternehmer)“ und nie einen Steuerbetrag – sonst würde die ausgewiesene Steuer geschuldet (§ 14c UStG).
- **Nicht steuerbar** (Schlüssel 5) sind nur Kassenbuch-Buchungen, Trinkgeld angestellter Bedienungen und Pfandrückgaben gegen den [Altsaldo](../pfand.md#altsaldo).

**Grenzen:** Kleinunternehmer bist du, wenn der Umsatz im Vorjahr höchstens 25.000 € betrug und im laufenden Jahr 100.000 € nicht überschreitet. Schon der Umsatz, mit dem die 100.000 € überschritten werden, ist steuerpflichtig. Erreicht dein Umsatz in OpenEOS 80 % dieser Grenze, zeigt das [Dashboard](../dashboard.md) einen Hinweis. Das ist nur ein Anhaltspunkt: Umsätze außerhalb von OpenEOS kennt OpenEOS nicht.

**Steuerstatus wechseln:** Wirst du umsatzsteuerpflichtig (oder wieder Kleinunternehmer), wechselst du mit Cloud-TSE über **Steuerstatus ändern**. OpenEOS erstellt dann zuerst einen [Kassenabschluss](../kassen-nachschau.md#abschluss) bis jetzt, damit alle bisherigen Vorgänge noch mit dem alten Status abgeschlossen sind, und ändert danach die Stammdaten. Der Wechsel steht im Protokoll. Den einfachen Schalter **Keine Umsatzsteuer** lässt OpenEOS nicht mehr umstellen, sobald es Vorgänge mit der TSE gibt.

## Einsatzbedingungen {/* #einsatzbedingungen */}

Der Hersteller der Cloud-TSE legt in einem Umgebungsschutzkonzept fest, unter welchen Bedingungen die TSE eingesetzt werden darf. Du findest die **Einsatzbedingungen der Cloud-TSE** unter [Rechtliches](../einstellungen.md#rechtliches), sobald die Cloud-TSE verfügbar ist; bis der Hersteller sie bereitstellt, steht dort ein Hinweis. Halte sie beim Kassieren mit der Cloud-TSE ein.

## Deaktivieren {/* #deaktivieren */}

Zum Monatsende meldet OpenEOS die TSE selbst ab (siehe [Laufzeit](#laufzeit)), nach dem Storno einer Freischaltung auch schon früher (siehe [Freischaltung storniert](#storno)). Dafür musst du nichts tun. Eine Pause gibt es bei der TSE nicht. Unter **Gefahrenzone → TSE deaktivieren** nimmst du sie **endgültig** außer Betrieb, zum Beispiel wenn dein Verein OpenEOS nicht mehr mit Bargeld nutzt:

- Die TSE kann danach nie wieder signieren.
- Die restlichen Daten werden automatisch exportiert und archiviert (Abschlussexport).
- In Deutschland nehmen deine Kassen sofort kein Bargeld mehr an.
- Die Integration **Cloud-TSE** wird ausgeschaltet.
- Für eine spätere Veranstaltung richtest du eine **neue TSE** mit neuer Seriennummer ein.

Du bestätigst das Deaktivieren mit einem Häkchen. Bons und Exporte der alten TSE bleiben zehn Jahre abrufbar. Deaktiviere die TSE nicht, solange eine Veranstaltung läuft.

Solange eine TSE eingerichtet ist, lässt sich die Integration nicht einfach über **Deaktivieren** ausschalten – OpenEOS verweist dann auf die Gefahrenzone.

:::note
Das ist keine Steuerberatung. Im Einzelfall entscheidet dein Finanzamt; bist du unsicher, sprich mit deiner Steuerberatung.
:::

## Siehe auch

- [Betriebsarten](../betriebsarten.md)
- [An der Kasse verkaufen](../kasse.md)
- [Kassen-Nachschau und DSFinV-K](../kassen-nachschau.md)
- [Kassenbuch](../kassenbuch.md)
- [Verfahrensdokumentation – Vorlage](../verfahrensdokumentation.md)
- [FAQ auf openeos.de: Kasse, Bargeld und TSE](https://openeos.de/faq#tse)
- [FAQ auf openeos.de: Kassenmeldung ans Finanzamt](https://openeos.de/faq#kassenmeldung)
