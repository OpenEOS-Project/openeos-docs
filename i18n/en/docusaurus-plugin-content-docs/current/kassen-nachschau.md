---
title: Cash register inspection and DSFinV-K
description: What to hand over to the German tax office during a cash register inspection (Kassen-Nachschau) or audit — DSFinV-K export, TSE export and procedure documentation — and how cash point closings are created.
---

import TseComingSoon from '@site/src/components/TseComingSoon';

# Cash register inspection and DSFinV-K

In Germany the tax office may show up unannounced for a **cash register inspection** (Kassen-Nachschau, § 146b AO) — for example in the middle of your festival. The inspector then wants to see the till data in two fixed formats. With the [Cloud TSE](./integrationen/cloud-tse.md), OpenEOS produces both for you — you download them with two clicks.

:::info[Only with Cloud TSE]
Cash point closings and the DSFinV-K export are available for organizations with an active Cloud TSE (Germany, [operating mode](./betriebsarten.md) **All features** with cash).
:::

<TseComingSoon />

## What you hand over {/* #uebergabe */}

| Document | Contents | Where you get it |
|---|---|---|
| **DSFinV-K export** (ZIP) | All transactions of the till in the tax authority's standard format for cash registers (DSFinV-K 2.4): receipts with line items, tax rates and payment types, cash point closings, master data, TSE data. 20 CSV files with an `index.xml` that the inspector loads directly into the audit software. | **Cloud TSE → Cash audit (Kassen-Nachschau) → Export DSFinV-K** |
| **TSE export** (TAR) | The signed logs of the TSE according to TR-03153. The tax office uses them to verify that the data is genuine. | **Cloud TSE → Cash audit (Kassen-Nachschau) → TSE export (ZIP with TAR)** |
| **Procedure documentation** (Verfahrensdokumentation) | How your till is set up and how you work with it (devices, processes, responsibilities, cash handling instructions). | Written by your club. OpenEOS provides it as a [prefilled PDF](./verfahrensdokumentation.md#aus-openeos) with the technical details (till `OEOS-…`, TSE, establishments, outages); you add your rules. |

On request, the receipts themselves complete the picture — every receipt carries a QR code that the inspector can scan with a verification app. If that check succeeds, the inspection is often already over.

If you work with [servers](./bedienungen.md), the [live cash check](./bedienungen.md#live-kassensturz) shows the inspector how much cash every server should have right now. The [cash book](./kassenbuch.md) shows the balance of the drawers.

## Inspection folder {/* #nachschau-mappe */}

At the very top of the **Cloud TSE** page you find the **Inspection folder** (Nachschau-Mappe): everything the inspector wants to know first, at a glance. Simply show it on your tablet:

- **Register ID** (`OEOS-…`): serial number of the till and client ID of the TSE, as printed on every receipt.
- **TSE**: manufacturer (from the TSE certificate) and model, serial number, BSI certification, in service since, state. Earlier TSEs are listed below in the history.
- **Establishments**: the club's address and the venues of your events with their periods.
- **Notification to the tax office**: type, status, date and transfer ticket of every [register notification](./integrationen/cloud-tse.md#mitteilung), with the transmission log as PDF.
- **Operating mode** as default and per event, with its history, a summary of TSE **outages**, the **OpenEOS version** and the **contacts** (the organization's contact address and the admins).

You see the folder as soon as your organization has or had a Cloud TSE; only **administrators** see and download it.

### Download the folder {/* #mappe-download */}

Under **Download**, choose the period (**This year** or **Since TSE start**, or freely with **From** and **To**) and click **Download folder (ZIP)**. The ZIP contains:

| File | Contents |
|---|---|
| `00_README.txt` | What the folder contains, for whom and for which period; if something is missing, it says why. |
| `01_Verfahrensdokumentation_….pdf` | The [prefilled procedure documentation](./verfahrensdokumentation.md#aus-openeos). |
| `02_Herstellerbescheinigung_….pdf` | The [manufacturer's certificate](./betriebsarten.md#bescheinigung), if your organization has one. |
| `03_DSFinV-K/` | The DSFinV-K export of the period, one file per calendar year. |
| `04_TSE-Export/` | The TSE exports (TAR) of the period. |
| `05_Mitteilungen-Finanzamt/` | The transmission logs of your register notifications and a list of all notifications. |
| `06_Betriebsarten-Verlauf.csv` | When you changed the operating mode; the column “Gilt für” names the event or the default. |
| `06_Betriebsarten-Veranstaltungen.csv` | The operating mode of each event. |
| `07_Ausfallprotokoll.csv` | All TSE outages with reason and the number of transactions without a signature. |
| `SHA256SUMS.txt` | Checksums of all files. |

The file names and contents are in German, as the tax office expects. If today is part of the period, OpenEOS first closes the open transactions, just like the DSFinV-K export. The folder does not start new TSE exports: if today is not yet covered by a TSE export, start one with **Start export now** in the **Cash audit (Kassen-Nachschau)** section and download the folder a few minutes later.

Every download is recorded in your organization's log. So that large downloads don't slow down the till, you can do this only a few times per hour.

**Procedural documentation (PDF)** downloads just the procedure documentation. That also works without a TSE, e.g. to prepare it before your first festival.

## How to export {/* #export */}

1. Open **Cloud TSE** in the sidebar and scroll to **Cash audit (Kassen-Nachschau)**.
2. Choose the **Period** with **From** and **To**. **Today** sets today's business day (6 am to 6 am).
3. Click **Export DSFinV-K**. If today is included, OpenEOS first closes the open transactions (see below) — the export then contains everything up to this moment.
4. Click **TSE export (ZIP with TAR)**. You get a ZIP with the TAR files of the period. If today is not covered yet, start a new TSE export with **Start export now** and download it a few minutes later.
5. Hand both files to the inspector, e.g. on a USB stick.

Next to each TSE export you see a checksum ("SHA-256 …"). It lets you prove later that the file you handed over is unchanged.

## Cash point closings {/* #abschluss */}

The DSFinV-K assigns every transaction to a **cash point closing** (formerly the "Z report"). OpenEOS creates it **automatically** for every business day (6 am to 6 am), every morning at 6 am. Each closing gets a consecutive **Z number** and cannot be changed afterwards.

The **Cash register closings** list shows **Z no.**, **Business day**, **Gross revenue**, **Cash** (all cash movements, including opening balance, cash in and cash out) and the number of **Transactions** of each closing; closings created by hand are marked "manual". **ZIP** downloads the DSFinV-K export of exactly that closing. Above it you see what has been open since the last closing, e.g. "Open since …: 12 transactions".

**Create closing now** closes all open transactions up to this moment right away — for example while the inspector is standing in front of you. At the end of the business day, another closing for the rest follows automatically.

:::tip[Cash belongs to it too]
For a complete closing, record the **change money** at the start and **skimming** cash into the safe at the till — see [Cash book](./kassenbuch.md). Otherwise the cash balance in the closing won't match what is in the drawer.
:::

## What the export contains {/* #inhalt */}

- **One till** per organization: the till `OEOS-…` with the Cloud TSE. Your tablets and phones appear as **terminals**; each line item shows the device it was booked on.
- **Every transaction**: sales (including partial and combined payments), discounts, variants, deposits and deposit returns, [tips](./trinkgeld.md) (to the club split per VAT rate), refunds and cancellations with a reference to the original receipt, orders without immediate payment, cash book entries, server settlements, tip payouts, selling, redeeming and buying back [tokens](./wertmarken.md#umsatzsteuer) (`MehrzweckgutscheinKauf`/`-Einloesung` or `EinzweckgutscheinKauf`/`-Einloesung`) and training transactions from test mode.
- **Online orders**: since November 2026 the Cloud TSE signs payments in the online shop and for QR code orders when the payment comes in; they are exported as receipts with the payment type "payment service provider" (e.g. SumUp Online). Older online orders are not included.
- **TSE outages**: transactions without a signature are included with the note "TSE ausgefallen" (TSE failed) — as the DSFinV-K requires. If the signature only arrived after printing, the transaction is included with the signature data and the note „Signatur nach Belegausgabe“ (see [Cloud TSE](./integrationen/cloud-tse.md#spaete-signatur)).
- **VAT keys**: 1 (19 %), 2 (7 %), 5 (not taxable: cash book, tips of employed servers, deposit returns against the [old balance](./pfand.md#altsaldo), multi-purpose tokens) and 6 for [small businesses](./integrationen/cloud-tse.md#kleinunternehmer).

For a complete export you need the **tax number** and the address in the [organization settings](./organisation.md#steuerangaben); the VAT ID does not replace the tax number. Without them you can't buy an event with the Cloud TSE.

## Tips {/* #trinkgeld */}

Since November 2026 the server who checks out decides who the tip belongs to: tips belong to the club (DSFinV-K "TrinkgeldAG", at the rate of the goods) unless the server is marked **„Arbeitnehmer (Lohnkonto)“** (employee, payroll; DSFinV-K "TrinkgeldAN"). Details and a worked example are under [Tips](./trinkgeld.md).

The former setting **Tips go to** (**Club** or **Helpers**) no longer exists. Older transactions stay in the export as they were signed back then. In the **Cash audit (Kassen-Nachschau)** section, the box **Tips in the export** explains today's rule.

## Retention {/* #aufbewahrung */}

OpenEOS keeps cash point closings, DSFinV-K and TSE exports, training transactions, the data on TSE outages and server settlements for **ten years** (§ 147 AO), even if you deactivate the Cloud TSE later. You don't need to keep an image of digital receipts a guest never fetched: OpenEOS can recreate them with the same content from the stored data at any time. Keep your procedure documentation for ten years as well.

:::note
This is not tax advice. Your tax office decides in individual cases; if you are unsure, talk to your tax advisor.
:::

## See also

- [Cloud TSE](./integrationen/cloud-tse.md)
- [Cash book](./kassenbuch.md)
- [Procedure documentation – template](./verfahrensdokumentation.md)
- [Notification to the tax office](./integrationen/cloud-tse.md#mitteilung)
