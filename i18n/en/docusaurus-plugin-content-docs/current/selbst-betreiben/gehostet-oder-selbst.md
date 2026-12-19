---
sidebar_position: 2
title: Hosted or self-hosted
description: What the hosted version on app.openeos.de offers and what your own installation offers – especially for the cloud TSE, the tax office notification and cash.
---

# Hosted or self-hosted

Your own installation has **all features of the software – without the cloud
TSE and without the automatic till notification to the tax office**. The
assistant, SumUp and email work there with your own credentials.

:::warning[Update of 19 December 2026]
“All features (existing)” ends: organizations in Germany without a TSE no longer accept cash after the update. Read the [upgrade note](#ende-bestand) before updating.
:::

## Comparison

| | Hosted ([app.openeos.de](https://app.openeos.de)) | Own installation |
|---|---|---|
| **Till, orders, kitchen, shop, displays, reports, webhooks, API** | ✓ | ✓ |
| **Cost** | per event | free (your own server) |
| **[Permanent operation](./dauerbetrieb.md)** (event without an end, e.g. clubhouse or kiosk) | – | ✓ |
| **Certified cloud TSE** | ✓ via the OpenEOS contract | – not included, see [below](#cloud-tse) |
| **Cash in Germany** | with an active cloud TSE | only with a TSE – see [Cash and TSE](#bargeld-und-tse) |
| **Till notification to the tax office (ELSTER)** | automatic with your mandate, see [Notification to the tax office](../integrationen/cloud-tse.md#mitteilung) | manually in Mein ELSTER, see [below](#kassenmeldung) |
| **Assistant (AI)** | ✓ set up | with your own key for an AI provider ([Setting up the assistant](./assistent.md)) |
| **SumUp (card, online)** | ✓ with your SumUp account | ✓ with your SumUp account |
| **Email** | ✓ set up | with your own mail server (SMTP), otherwise without emails ([Creating users](./benutzer.md)) |
| **Manufacturer's certificate (operating modes)** | ✓ | – you are the operator yourself |
| **Several organizations, support requests to us, emergency support** | ✓ | – |
| **Updates, backups, operation** | done by us | done by you ([Operation](./betrieb.md)) |

## Cloud TSE {/* #cloud-tse */}

The certified cloud TSE is only available in the hosted version. OpenEOS
obtains it through its own contract with the cloud TSE provider. The
connection to the provider is a separate, closed-source component
("plugin") of the hosted service; it is not part of the open-source code,
and we do **not** pass it on to self-hosted installations. On your own
installation the integration is therefore listed as **Not available** in
the catalog – there is no TSE there.

The open-source code only contains the generic part: signing transactions,
outages, exports, DSFinV-K and receipts. For this the API talks to a TSE
plugin through an openly documented interface
([plugin protocol](https://github.com/OpenEOS-Project/openeos-api/blob/dev/docs/plugins.md),
settings `TSE_PLUGIN_URL` and `TSE_PLUGIN_SECRET`). If you have your own
contract with a TSE provider, you can write and run your own plugin for
it. That is development work: we do not supply a ready-made plugin, do
not broker a contract and do not review third-party plugins. You are then
responsible yourself for your till being compliant.

Without a TSE there are no [DSFinV-K cash point closings](../kassen-nachschau.md)
and no DSFinV-K export. For bookkeeping, download the orders under
**Orders → Export as CSV** (see
[Export as CSV](../bestellungen.md#export-as-csv)).

## Till notification to the tax office {/* #kassenmeldung */}

The automatic notification under § 146a (4) AO runs via the ELSTER interface
(ERiC). Its licence does not allow passing ERiC on. Your own installation
therefore does not notify automatically. That would only work if the operator
is **registered with ELSTER as a software manufacturer** and integrates ERiC
with their own manufacturer ID; there is currently no ready-made setting for
this.

Otherwise you report manually in [Mein ELSTER](https://www.elster.de/eportal/start):
OpenEOS shows the values on the page **Details for the tax office
notification (ELSTER)**, each with a copy button (see
[Reporting in Mein ELSTER yourself](../integrationen/cloud-tse.md#mitteilung-manuell)).

## Cash and TSE {/* #bargeld-und-tse */}

In Germany a till that can record cash needs a certified TSE (§ 146a AO).
Without a TSE, use **Cashless** (card and online) or **Orders only** (no
prices and payments), see [Operating modes](../betriebsarten.md). The operator
or your club is responsible for this. This is not tax advice.

**New organizations** on your own installation start like hosted ones in
**All features**: in Germany the till accepts no cash without an active TSE;
card and online payment (both via SumUp) and, in test mode, test payments
work.

### Upgrade note: “All features (existing)” ends {/* #ende-bestand */}

:::danger[After the update, cash in Germany only with a TSE]
From the version of **19 December 2026** the special status **All features
(existing)** no longer exists. On update, a database migration moves all
organizations that ran this way to the normal rules: the operating mode stays
**All features**, and the history shows “All features (existing) → All
features”.

**For organizations in Germany this means: without an active TSE the till no
longer accepts cash after the update.** Card and online payment keep working.
If you need cash without a TSE, you as the operator must explicitly allow it
with `ALLOW_CASH_WITHOUT_TSE=true` before the update (see
[below](#allow-cash-without-tse)) – which violates § 146a AO in Germany.
Outside Germany nothing changes.

Organizations **without a country on file** keep being treated like outside
Germany. Admins are asked once for the country at their next sign-in; if they
choose Germany, the TSE rule applies from then on.
:::

### Deliberately allowing cash without a TSE {/* #allow-cash-without-tse */}

As the operator you can explicitly allow cash without a TSE on your
installation:

```bash
# API .env – only together with DEPLOYMENT_MODE=selfhosted
ALLOW_CASH_WITHOUT_TSE=true
```

The till then accepts cash without a TSE in **All features**, also in
Germany. Admins see a permanent warning on the dashboard and under
**Settings → Organization → Operating mode**.

:::danger[Violation of § 146a AO]
A till that records cash in Germany without a certified TSE violates
§ 146a AO. The operator or club is responsible. This is not tax advice – if
in doubt, ask your tax advisor.
:::

- The default is `false`. On the hosted version (`DEPLOYMENT_MODE=saas`) the
  API refuses to start with `true`.
- [Tokens](../wertmarken.md) in Germany still require an active TSE – even
  with this setting.
- There is no manufacturer's certificate on self-hosted installations: you
  control the server, the settings and the code yourself, so OpenEOS cannot
  confirm there that no cash is recorded.
