---
sidebar_position: 1
title: Overview
description: Run OpenEOS on your own server — free of charge, without billing, with one organization.
---

# Self-hosting OpenEOS

OpenEOS can be run entirely on your own server. This deployment mode is called
**Single Organization** (`DEPLOYMENT_MODE=selfhosted`) and is
**free and unlimited**: no unlocking per event, no cap on orders, no Stripe,
no invoices.

The source code is available under the [AGPL-3.0][agpl] on
[GitHub](https://github.com/OpenEOS-Project). There is **no license key,
no telemetry and no phoning home** to openeos.de — the installation keeps
working permanently without any outbound internet connection.

:::info If you modify OpenEOS
Section 13 of the AGPL requires that anyone offering a **modified** version
over a network gives all users access to the source code of that version.
The admin app, the POS and the shop show a "Source code (AGPL-3.0)" link for
this. In that case, set `SOURCE_URL` for `openeos-web` and `openeos-shop` to
your own repository. Without changes you can keep the default
(`https://github.com/OpenEOS-Project`).
:::

[agpl]: https://www.gnu.org/licenses/agpl-3.0.html

## What you need

| What | Requirement |
|---|---|
| **Server** | Linux with Docker and Docker Compose. 2 CPU cores, 4 GB RAM and 20 GB of disk are enough for a club festival. |
| **Prior knowledge** | You should be able to edit a text file and run commands in a console. |
| **Network** | The tills must be able to reach the server — over the Wi-Fi at the festival site or over the internet. |
| **Email** | Optional. Everything works without a mail server, see [Creating users](./benutzer.md). |

## What Single Organization mode can do — and what it cannot

**Fully included:** tills, operating modes, orders, tables, products and
categories, stations, deposit, discount vouchers, cash book, inventory, shift
plans, members with permissions, servers with a PIN, receipt printing via
ESC/POS printers, customer and kitchen displays, reports, the online shop,
webhooks, and API access and AI agents.

**Optional, with your own access:** the [assistant](./assistent.md) with a
key for an AI provider, and the Cloud TSE with your own Swissbit access
(`TSE_PROVIDER=swissbit`, see the API README, section "Cloud-TSE").
How many months a TSE stays active until the next event, instead of being
deactivated, is set with `TSE_KEEP_WINDOW_MONTHS` (default `3`, see
[Cloud TSE: duration](../integrationen/cloud-tse.md#laufzeit)).

**Not included**, because it belongs to the hosted service:

- Billing, Stripe, invoices — there is simply nothing to pay
- Several organizations side by side (exactly one per installation)
- The support chat with us and our emergency support
- Self-registration — accounts are created via member management
- The manufacturer's certificate for the operating modes — you are the
  operator yourself
- The legal texts of openeos.de (terms, data processing agreement) — they do
  not apply here, and you do not need the `LEGAL_*` variables

These areas are hidden in the interface; the API endpoints for billing and
invoices respond with `404`.

## The components

| Service | Purpose | Required |
|---|---|---|
| `openeos-api` | Server: API, WebSocket, database access | yes |
| PostgreSQL 16 | Database | yes |
| Redis 7 | Sessions, cache, WebSocket distribution | yes |
| `openeos-web` | Dashboard, till interface, displays | yes |
| `openeos-shop` | Public online shop per event | no |
| `openeos-printer-agent` | Printer agent on the PC next to the receipt printers (Windows/Linux) | only with receipt printing |

Redis is **not** optional: the server does not start without a reachable Redis.

## Your path through this guide

1. [Installation](./installation.md) — set up and start the server
2. [Initial setup](./ersteinrichtung.md) — create the administrator and the organization
3. [Creating users](./benutzer.md) — further accounts, with and without a mail server
4. [Printer agent for your own installation](./drucker.md) — set up receipt printing
5. [Operation](./betrieb.md) — backups, updates, troubleshooting
6. [Setting up the assistant](./assistent.md) — optional: menu import and icon suggestions with your own key

:::tip[Rather not run your own server?]
At [app.openeos.de](https://app.openeos.de) we run OpenEOS for you —
with no installation and with support. Billing there is per
event. The rest of the manual describes that variant.
:::
