---
sidebar_position: 4
title: Organization
description: The organization as the central container for events, products, and your team.
---

# Organization

In OpenEOS, everything belongs to an **organization** — your club, event operator, or business. The organization is the central container for your events, products, members, devices, and reports.

In the top left of the sidebar you can see the name of your active organization and your role (e.g. **Administrator**).

![Organization settings](/img/screens/en/settings-organisation.png)

## Managing organization details

Admins manage the name and other master data of your organization under **Settings → Organization**, spread over the sub-tabs **General**, **Contact**, **Tax details**, **Operating mode** and more (see [Settings](./einstellungen.md#organization)). The organization name appears on invoices and receipts, among other places, and can be changed at any time under **General**.

### Tax details {/* #steuerangaben */}

Under **Settings → Organization → Tax details** you enter your organization's German **Tax number** (Steuernummer) and/or **VAT ID** (USt-IdNr.) and — if it differs from the name in OpenEOS — the **Official name**. The address is under **Settings → Organization → Contact**. For the [Cloud TSE](./integrationen/cloud-tse.md) in Germany, the **tax number** and the address are **required**: they appear in every [cash point closing](./kassen-nachschau.md) of the DSFinV-K export and in the [notification to the tax office](./integrationen/cloud-tse.md#mitteilung); the VAT ID does not replace the tax number for this. If the tax number is in the regional format (as on your tax assessment, e.g. `12/345/67890`), you choose the **federal state** as well; in the 13-digit ELSTER format it follows from the number. Optionally you enter the **W-IdNr.** here (`DE123456789-00001`). If the official name, billing address or (with the cloud TSE) tax number and federal state are missing, the dialog asks for them at your next [event purchase](./veranstaltungen.md#pflichtangaben).

Here you also see whether your club has given LUXCODE by Lukas Lukic-Spitznagel (operator of OpenEOS) the **mandate to submit** the notification to the tax office, and you can **revoke** it or grant it again. After a revocation OpenEOS submits nothing until you grant the mandate again – until then you make the notification yourself. Your next purchase with Cloud-TSE asks for the mandate again.

## Data model at a glance

OpenEOS is structured hierarchically. This model helps you understand why some settings apply per event and others apply to the whole organization:

```
Organization (Riverside Sports Club)
├── Members & Permissions
├── Devices (tills, displays) & Printers
├── Areas & Tables
├── Deposit types & Discount vouchers
├── Shift plans
├── Integrations (e.g. SumUp)
└── Event (e.g. Summer Festival 2026)
    ├── Categories & Products
    ├── Stations (Kitchen, Bar, Serving area)
    ├── Which tables are used
    ├── Orders
    └── Inventory & Reports
```

:::tip
**Devices, printers, tables, deposit types, discount vouchers and members** belong to the organization and are available across all events. **Products, categories, stations, and orders**, on the other hand, each relate to a specific event. Which areas with tables an event uses is set in the [event](./veranstaltungen.md).
:::

## Multiple organizations

Using the selector in the top left, you can switch between organizations — provided you are a member of more than one. You can also create another one there via **New organization**; you also choose its [country](./betriebsarten.md#land) there. Each organization has its own data, members, and reports.

In the hosted service an account can be a member of at most **5 organizations** – whether as administrator or member, created yourself or joined by invitation. Once the maximum is reached, **New organization** is greyed out and invitations can no longer be accepted. Need more? Contact support – we raise the limit for your account. The same applies to the number of members per organization, see [Members & Permissions](./mitglieder.md#seats-and-maximum).
