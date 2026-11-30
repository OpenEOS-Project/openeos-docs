---
sidebar_position: 1
title: Überblick
description: OpenEOS auf dem eigenen Server betreiben — kostenlos, ohne Abrechnung, mit einer Organisation.
---

# OpenEOS selbst betreiben

OpenEOS lässt sich vollständig auf einem eigenen Server betreiben. Diese
Betriebsart heißt **Einzelbetrieb** (`DEPLOYMENT_MODE=selfhosted`) und ist
**kostenlos und unbegrenzt**: keine Freischaltung je Veranstaltung, keine
Obergrenze für Bestellungen, kein Stripe, keine Rechnungen.

Der Quelltext steht unter der [AGPL-3.0][agpl] auf
[GitHub](https://github.com/OpenEOS-Project). Es gibt **keinen Lizenzschlüssel,
keine Telemetrie und keinen Rückkanal** zu openeos.de — die Installation
funktioniert dauerhaft ohne Internetverbindung nach außen.

:::info Wenn du OpenEOS veränderst
Die AGPL verlangt in § 13: Wer eine **geänderte** Fassung über ein Netzwerk
anbietet, muss allen Nutzer:innen den Quellcode dieser Fassung zugänglich
machen. Verwaltung, Kasse und Shop zeigen dafür einen Link „Quellcode
(AGPL-3.0)“. Setze in diesem Fall `SOURCE_URL` bei `openeos-web` und
`openeos-shop` auf dein eigenes Repository. Ohne Änderungen kannst du den
Standard (`https://github.com/OpenEOS-Project`) stehen lassen.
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

**Vollständig enthalten:** Kassen, Betriebsarten, Bestellungen, Tische,
Produkte und Kategorien, Standorte, Pfand, Rabatt-Bons, Kassenbuch, Inventur,
Schichtpläne, Mitglieder mit Berechtigungen, Bedienungen mit PIN, Bondruck
über ESC/POS-Drucker, Kunden- und Küchendisplays, Auswertungen, der
Online-Shop, Webhooks sowie API-Zugänge und KI-Agenten.

**Optional, mit eigenem Zugang:** der [Assistent](./assistent.md) mit einem
Schlüssel für einen KI-Anbieter und die Cloud-TSE mit einem eigenen
Swissbit-Zugang (`TSE_PROVIDER=swissbit`, siehe README der API, Abschnitt
„Cloud-TSE“). Wie viele Monate eine TSE bis zur nächsten Veranstaltung
aktiv bleibt, statt abgemeldet zu werden, legst du mit
`TSE_KEEP_WINDOW_MONTHS` fest (Standard `3`, siehe
[Cloud-TSE: Laufzeit](../integrationen/cloud-tse.md#laufzeit)).

**Nicht enthalten**, weil es zum gehosteten Angebot gehört:

- Abrechnung, Stripe, Rechnungen — es gibt schlicht nichts zu bezahlen
- Mehrere Organisationen nebeneinander (genau eine je Installation)
- Der Support-Chat zu uns und unser Notfall-Support
- Selbstregistrierung — Konten legt die Mitgliederverwaltung an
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

1. [Installation](./installation.md) — Server aufsetzen und starten
2. [Ersteinrichtung](./ersteinrichtung.md) — Administrator und Organisation anlegen
3. [Benutzer anlegen](./benutzer.md) — weitere Konten, mit und ohne Mailserver
4. [Drucker-Agent für die eigene Installation](./drucker.md) — Bondruck einrichten
5. [Betrieb](./betrieb.md) — Sicherung, Aktualisierung, Fehlersuche
6. [Assistent einrichten](./assistent.md) — optional: Speisekarten-Import und Icon-Vorschläge mit eigenem Schlüssel

:::tip[Lieber ohne eigenen Server?]
Unter [app.openeos.de](https://app.openeos.de) betreiben wir OpenEOS für dich —
ohne Installation und mit Support. Die Abrechnung erfolgt dort je
Veranstaltung. Das übrige Handbuch beschreibt diese Variante.
:::
