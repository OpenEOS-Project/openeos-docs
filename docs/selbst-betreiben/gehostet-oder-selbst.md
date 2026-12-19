---
sidebar_position: 2
title: Gehostet oder selbst betreiben
description: Was die gehostete Version auf app.openeos.de kann und was eine eigene Installation – vor allem bei Cloud-TSE, Kassenmeldung und Bargeld.
---

# Gehostet oder selbst betreiben

Eine eigene Installation hat **alle Funktionen der Software – ohne Cloud-TSE
und ohne automatische Kassenmeldung ans Finanzamt**. Assistent, SumUp und
E-Mail laufen dort mit deinen eigenen Zugangsdaten.

:::warning[Update vom 19. Dezember 2026]
„Alle Funktionen (Bestand)“ entfällt: Organisationen in Deutschland ohne TSE nehmen nach dem Update kein Bargeld mehr an. Lies vor dem Update den [Upgrade-Hinweis](#ende-bestand).
:::

## Der Vergleich

| | Gehostet ([app.openeos.de](https://app.openeos.de)) | Eigene Installation |
|---|---|---|
| **Kasse, Bestellungen, Küche, Shop, Displays, Auswertungen, Webhooks, API** | ✓ | ✓ |
| **Kosten** | je Veranstaltung | kostenlos (eigener Server) |
| **[Dauerbetrieb](./dauerbetrieb.md)** (Veranstaltung ohne Ende, z. B. Vereinsheim oder Kiosk) | – | ✓ |
| **Zertifizierte Cloud-TSE** | ✓ über den Vertrag von OpenEOS | – nicht enthalten, siehe [unten](#cloud-tse) |
| **Bargeld in Deutschland** | mit aktiver Cloud-TSE | nur mit TSE – siehe [Bargeld und TSE](#bargeld-und-tse) |
| **Kassenmeldung ans Finanzamt (ELSTER)** | automatisch mit deinem Auftrag, siehe [Mitteilung ans Finanzamt](../integrationen/cloud-tse.md#mitteilung) | von Hand in Mein ELSTER, siehe [unten](#kassenmeldung) |
| **Assistent (KI)** | ✓ eingerichtet | mit eigenem Schlüssel für einen KI-Anbieter ([Assistent einrichten](./assistent.md)) |
| **SumUp (Karte, online)** | ✓ mit deinem SumUp-Konto | ✓ mit deinem SumUp-Konto |
| **E-Mail** | ✓ eingerichtet | mit eigenem Mailserver (SMTP), sonst ohne Mails ([Benutzer anlegen](./benutzer.md)) |
| **Herstellerbescheinigung (Betriebsarten)** | ✓ | – du bist selbst Betreiber |
| **Mehrere Organisationen, Support-Anfragen an uns, Notfall-Support** | ✓ | – |
| **Updates, Sicherung, Betrieb** | machen wir | machst du ([Betrieb](./betrieb.md)) |

## Cloud-TSE {/* #cloud-tse */}

Die zertifizierte Cloud-TSE gibt es nur in der gehosteten Version. OpenEOS
bezieht sie über einen eigenen Vertrag mit dem Anbieter der Cloud-TSE. Die
Anbindung an den Anbieter ist ein eigener, nicht quelloffener Baustein
(„Plugin“) des gehosteten Dienstes; sie ist nicht Teil des
Open-Source-Codes, und wir geben sie **nicht** an eigene Installationen
weiter. Auf einer eigenen Installation steht die Integration deshalb als
**Nicht verfügbar** im Katalog – es gibt dort keine TSE.

Im Open-Source-Code steckt nur der allgemeine Teil: Signieren der Vorgänge,
Ausfälle, Exporte, DSFinV-K und Belege. Die API spricht dafür über eine
offen beschriebene Schnittstelle mit einem TSE-Plugin
([Plugin-Protokoll](https://github.com/OpenEOS-Project/openeos-api/blob/dev/docs/plugins.md),
Einstellungen `TSE_PLUGIN_URL` und `TSE_PLUGIN_SECRET`). Wer selbst einen
Vertrag mit einem TSE-Anbieter hat, kann ein eigenes Plugin dafür
schreiben und betreiben. Das ist Entwicklungsarbeit: Wir liefern dafür
kein fertiges Plugin, vermitteln keinen Vertrag und prüfen eigene Plugins
nicht. Für die Zulässigkeit der Kasse bist du dann selbst verantwortlich.

Ohne TSE gibt es keine [Kassenabschlüsse nach DSFinV-K](../kassen-nachschau.md)
und keinen DSFinV-K-Export. Für die Buchhaltung lädst du die Bestellungen unter
**Bestellungen → Als CSV exportieren** herunter (siehe
[Als CSV exportieren](../bestellungen.md#als-csv-exportieren)).

## Kassenmeldung ans Finanzamt {/* #kassenmeldung */}

Die automatische Mitteilung nach § 146a Abs. 4 AO läuft über die
ELSTER-Schnittstelle (ERiC). ERiC darf laut Lizenz nicht weitergegeben werden.
Eine eigene Installation meldet deshalb nicht automatisch. Das ginge nur,
wenn der Betreiber **selbst bei ELSTER als Softwarehersteller registriert**
ist und ERiC mit eigener Hersteller-ID einbindet; eine fertige Einstellung
dafür gibt es derzeit nicht.

Sonst meldest du von Hand in [Mein ELSTER](https://www.elster.de/eportal/start):
Die Werte dafür stehen in OpenEOS auf der Seite **Angaben für die
Finanzamt-Meldung (ELSTER)** – mit Kopierknopf je Wert (siehe
[Selbst in Mein ELSTER melden](../integrationen/cloud-tse.md#mitteilung-manuell)).

## Bargeld und TSE {/* #bargeld-und-tse */}

In Deutschland braucht eine Kasse, mit der sich Bargeld erfassen lässt, eine
zertifizierte TSE (§ 146a AO). Ohne TSE nutzt du **Bargeldlos** (Karte und
online) oder **Nur Bons** (ohne Preise und Zahlungen), siehe
[Betriebsarten](../betriebsarten.md). Verantwortlich dafür ist der Betreiber
bzw. dein Verein. Das ist keine Steuerberatung.

**Neue Organisationen** starten auf einer eigenen Installation wie gehostet in
**Alle Funktionen**: In Deutschland nimmt die Kasse ohne aktive TSE kein
Bargeld an; Karte und Online-Zahlung (beides über SumUp) und im Testmodus die
Testzahlungen gehen.

### Upgrade-Hinweis: „Alle Funktionen (Bestand)“ entfällt {/* #ende-bestand */}

:::danger[Bargeld in Deutschland nach dem Update nur noch mit TSE]
Ab der Version vom **19. Dezember 2026** gibt es den Sonderstatus **Alle
Funktionen (Bestand)** nicht mehr. Beim Update stellt eine
Datenbank-Migration alle Organisationen, die vorher so liefen, auf die
normalen Regeln um: Die Betriebsart bleibt **Alle Funktionen**, im Verlauf
steht „Alle Funktionen (Bestand) → Alle Funktionen“.

**Für Organisationen in Deutschland heißt das: Ohne aktive TSE nimmt die
Kasse nach dem Update kein Bargeld mehr an.** Karte und Online-Zahlung gehen
weiter. Brauchst du Bargeld ohne TSE, musst du es als Betreiber vor dem
Update ausdrücklich mit `ALLOW_CASH_WITHOUT_TSE=true` freigeben (siehe
[unten](#allow-cash-without-tse)) – das verstößt in Deutschland gegen
§ 146a AO. Außerhalb Deutschlands ändert sich nichts.

Organisationen **ohne hinterlegtes Land** gelten weiter wie außerhalb
Deutschlands. Admins werden beim nächsten Anmelden einmal nach dem Land
gefragt; wählen sie Deutschland, gilt ab dann die TSE-Regel.
:::

### Bargeld ohne TSE bewusst freigeben {/* #allow-cash-without-tse */}

Als Betreiber kannst du Bargeld ohne TSE auf deiner Installation ausdrücklich
freigeben:

```bash
# .env der API – nur zusammen mit DEPLOYMENT_MODE=selfhosted
ALLOW_CASH_WITHOUT_TSE=true
```

Dann nimmt die Kasse in **Alle Funktionen** auch in Deutschland Bargeld ohne
TSE an. Admins sehen im Dashboard und unter **Einstellungen → Organisation →
Betriebsart** dauerhaft eine Warnung.

:::danger[Verstoß gegen § 146a AO]
Eine Kasse, die in Deutschland Bargeld ohne zertifizierte TSE erfasst,
verstößt gegen § 146a AO. Die Verantwortung liegt beim Betreiber bzw. Verein.
Das ist keine Steuerberatung – im Zweifel frag deine Steuerberatung.
:::

- Standard ist `false`. Auf der gehosteten Version (`DEPLOYMENT_MODE=saas`)
  startet die API mit `true` gar nicht.
- [Wertmarken](../wertmarken.md) bleiben in Deutschland an eine aktive TSE
  gebunden – auch mit dieser Freigabe.
- Eine Herstellerbescheinigung gibt es auf eigenen Installationen nicht: Du
  steuerst Server, Einstellungen und Code selbst, OpenEOS kann dort nicht
  bestätigen, dass kein Bargeld erfasst wird.
