---
sidebar_position: 1
title: Überblick
description: OpenEOS auf dem eigenen Server betreiben — kostenlos, ohne Abrechnung, mit einer Organisation.
---

# OpenEOS selbst betreiben

OpenEOS lässt sich auf einem eigenen Server betreiben. Diese Betriebsart
heißt **Einzelbetrieb** (`DEPLOYMENT_MODE=selfhosted`) und ist **kostenlos
und unbegrenzt**: keine Freischaltung je Veranstaltung, keine Obergrenze für
Bestellungen, kein Stripe, keine Rechnungen.

Du bekommst **alle Funktionen der Software – ohne Cloud-TSE und ohne
automatische Kassenmeldung ans Finanzamt**; Assistent, SumUp und E-Mail
laufen mit deinen eigenen Zugangsdaten. Den genauen Vergleich findest du
unter [Gehostet oder selbst betreiben](./gehostet-oder-selbst.md).

:::warning[Bargeld in Deutschland nur mit TSE]
In Deutschland braucht eine Kasse, mit der sich Bargeld erfassen lässt, eine
zertifizierte TSE (§ 146a AO). Die Cloud-TSE von OpenEOS gibt es nur in der
gehosteten Version. Ohne TSE nutzt du „Bargeldlos“ oder „Nur Bons“ – die
Verantwortung liegt beim Betreiber bzw. Verein. Mehr unter
[Bargeld und TSE](./gehostet-oder-selbst.md#bargeld-und-tse). Das ist keine
Steuerberatung.
:::

Der Quelltext steht unter der [AGPL-3.0][agpl] auf
[GitHub](https://github.com/OpenEOS-Project). Es gibt **keinen Lizenzschlüssel,
keine Telemetrie und keinen Rückkanal** zu openeos.de — die Installation
funktioniert dauerhaft ohne Internetverbindung nach außen.

:::info Wenn du OpenEOS veränderst
Die AGPL verlangt in § 13: Wer eine **geänderte** Fassung über ein Netzwerk
anbietet, muss allen Nutzer:innen den Quellcode dieser Fassung zugänglich
machen. Setze in diesem Fall `SOURCE_URL` bei `openeos-web` und
`openeos-shop` auf dein eigenes Repository. Dann zeigen auch Kasse, Shop und
die öffentlichen Seiten den Link „Quellcode (AGPL-3.0)“. Ohne Änderungen lass
den Standard (`https://github.com/OpenEOS-Project`) stehen; der Link steht
dann nur auf der Anmeldeseite und unter **Einstellungen → Über OpenEOS**.
:::

[agpl]: https://www.gnu.org/licenses/agpl-3.0.de.html

## Was du dafür brauchst

| Was | Anforderung |
|---|---|
| **Server** | Linux mit Docker und Docker Compose. 2 CPU-Kerne, 4 GB RAM und 20 GB Platte reichen für ein Vereinsfest. |
| **Vorkenntnisse** | Du solltest eine Textdatei bearbeiten und Befehle in einer Konsole ausführen können. |
| **Netz** | Die Kassen müssen den Server erreichen — im WLAN des Festplatzes oder über das Internet. |
| **E-Mail** | Optional. Ohne Mailserver funktioniert alles, siehe [Benutzer anlegen](./benutzer.md). |

## Was der Einzelbetrieb kann — und was nicht

**Enthalten:** Kassen, Betriebsarten, Bestellungen, Tische,
Produkte und Kategorien, Standorte, Pfand, Rabatt-Bons, Kassenbuch, Inventur,
Schichtpläne, Mitglieder mit Berechtigungen, Bedienungen mit PIN, Bondruck
über ESC/POS-Drucker, Kunden- und Küchendisplays, Auswertungen, der
Online-Shop, Webhooks sowie API-Zugänge und KI-Agenten.

**Mit eigenen Zugangsdaten:** der [Assistent](./assistent.md) mit einem
Schlüssel für einen KI-Anbieter, [SumUp](../integrationen/sumup.md) mit deinem
SumUp-Konto und E-Mail mit deinem Mailserver (SMTP).

**Nur mit eigenem Vertrag bzw. eigener Registrierung:** Die Cloud-TSE von
OpenEOS gibt es nur gehostet; die Anbindung an den TSE-Anbieter ist ein
geschlossenes Plugin und nicht Teil des Open-Source-Codes. Eine eigene
Installation hat deshalb keine TSE, solange du kein eigenes TSE-Plugin
bereitstellst (eigener Vertrag mit einem Anbieter und eigene Entwicklung
nach dem
[Plugin-Protokoll](https://github.com/OpenEOS-Project/openeos-api/blob/dev/docs/plugins.md);
Laufzeit mit `TSE_KEEP_WINDOW_MONTHS`, siehe
[Cloud-TSE: Laufzeit](../integrationen/cloud-tse.md#laufzeit)). Die
automatische Kassenmeldung ans Finanzamt braucht eine eigene Registrierung
als Softwarehersteller bei ELSTER (siehe
[Kassenmeldung](./gehostet-oder-selbst.md#kassenmeldung)).

**Nicht enthalten**, weil es zum gehosteten Angebot gehört:

- Abrechnung, Stripe, Rechnungen — es gibt schlicht nichts zu bezahlen
- Mehrere Organisationen nebeneinander (genau eine je Installation)
- Support-Anfragen an uns (Menüpunkt **Hilfe & Support**) und unser Notfall-Support
- Selbstregistrierung — Konten legt die Mitgliederverwaltung an
- Die Cloud-TSE von OpenEOS und die automatische Kassenmeldung ans
  Finanzamt (siehe oben)
- Die Herstellerbescheinigung zu den Betriebsarten — du bist selbst Betreiber
- Die Rechtstexte von openeos.de (AGB, AVV) — sie gelten hier nicht, die
  Variablen `LEGAL_*` brauchst du nicht

Diese Bereiche sind in der Oberfläche ausgeblendet; die Schnittstellen für
Abrechnung und Rechnungen antworten mit `404`.

## Die Bestandteile

| Dienst | Zweck | Pflicht |
|---|---|---|
| `openeos-api` | Server: Schnittstelle, WebSocket, Datenbankzugriff | ja |
| PostgreSQL 16 | Datenbank | ja |
| Redis 7 | Sitzungen, Zwischenspeicher, WebSocket-Verteilung | ja |
| `openeos-web` | Dashboard, Kassen-Oberfläche, Displays | ja |
| `openeos-shop` | Öffentlicher Online-Shop je Veranstaltung | nein |
| `openeos-printer-agent` | Drucker-Agent auf dem PC an den Bondruckern (Windows/Linux) | nur mit Bondruck |

Redis ist **nicht** optional: der Server startet ohne erreichbaren Redis nicht.

## Der Weg durch diese Anleitung

1. [Gehostet oder selbst betreiben](./gehostet-oder-selbst.md) — was eine eigene Installation kann, Bargeld und TSE
2. [Installation](./installation.md) — Server aufsetzen und starten
3. [Ersteinrichtung](./ersteinrichtung.md) — Administrator und Organisation anlegen
4. [Benutzer anlegen](./benutzer.md) — weitere Konten, mit und ohne Mailserver
5. [Drucker-Agent für die eigene Installation](./drucker.md) — Bondruck einrichten
6. [Betrieb](./betrieb.md) — Sicherung, Aktualisierung, Fehlersuche
7. [Assistent einrichten](./assistent.md) — optional: Speisekarten-Import und Icon-Vorschläge mit eigenem Schlüssel

:::tip[Lieber ohne eigenen Server?]
Unter [app.openeos.de](https://app.openeos.de) betreiben wir OpenEOS für dich —
ohne Installation und mit Support. Die Abrechnung erfolgt dort je
Veranstaltung. Das übrige Handbuch beschreibt diese Variante.
:::
