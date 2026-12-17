---
sidebar_position: 14
title: QR ordering at the table
description: Put a QR code on the tables, guests order and pay on their phone, and the ticket with the table number prints at the bar.
---

# QR ordering at the table

Your guests scan a QR code at the table, put their order together on their phone and pay online right away. At the bar (or in the kitchen) OpenEOS prints the ticket automatically – with the **table number** in large letters. Your team brings the order to the table.

Orders go through the [online shop](./veranstaltungen.md#shop-gaeste) of your event: at checkout the guest chooses **An den Tisch** (to the table) and enters their table number.

:::note[One QR code for all tables]
The QR code leads to your event's shop. It is **one link for all tables** – the guest enters the table number when ordering. The web app does not yet offer QR codes per table that already carry the table number, nor a sheet of QR codes to print. So print the table number clearly next to the QR code.
:::

## What you need {/* #voraussetzungen */}

- **Operating mode Cashless or All features.** When guests order and pay themselves, this always works with online prepayment. In the mode **Orders only** there is no QR ordering: the shop only shows "Bestellungen nur vor Ort" (orders on site only), without menu, prices or cart. See [Operating modes](./betriebsarten.md#vergleich).
- **SumUp** with API key and merchant code for [online payment](./integrationen/sumup.md#online). The guest pays by card, Google Pay or Apple Pay. You do not need a card reader for this.
- **Imprint and privacy notice** under **Settings → Organization → Legal information**. Without both, the shop accepts no orders, not even in test mode, see [Shop and QR ordering](./veranstaltungen.md#shop-rechtliches).
- A **receipt printer at the bar**, connected and adopted via the [printer agent](./drucker.md).

| Operating mode | QR ordering | Payment |
|---|---|---|
| **Orders only** | no – the shop shows "Bestellungen nur vor Ort", without prices | – |
| **Cashless** | yes | online in advance via SumUp |
| **All features** | yes | online in advance via SumUp; with a cloud TSE every online payment is signed, see [Online orders](./betriebsarten.md#online) |

## 1. Create tables {/* #tische */}

So that table signs, till and tickets show the same numbers, create your tables under **Tables**, fastest with a series (for example `A01` to `A20`). See [Tables](./tische.md#creating-tables).

For QR ordering itself this is optional: the guest types the number freely, and OpenEOS does not check it against your table list.

## 2. Enable the shop and copy the link {/* #shop */}

1. Open **Events** and edit your event with **Edit**.
2. Turn on **Enable online shop**. Optionally set **Opening hours** and a **Service fee**.
3. The link to your shop appears below the switch. Use **Copy link** to copy it.
4. Save the event.

You can check the shop at any time in the list of events via **⋯ → Open shop**.

## 3. Create the QR code and print table signs {/* #qr-code */}

1. Turn the copied shop link into a QR code, for example with a QR code generator of your choice.
2. Design a table sign: the QR code, below it the **table number** in large letters (exactly as under **Tables**, e.g. `A07`) and a short line such as "Scan, order, pay – we bring it to your table."
3. Print the signs and put them on the tables.
4. Scan one sign with your own phone before the event starts.

:::tip[The link stays the same]
The link belongs to the event. If you create a new event next year, it gets a new link – and you need new QR codes.
:::

## 4. Send the ticket to the bar printer {/* #drucker */}

A shop order does not come from a till, so a **till's default printer** does not apply. OpenEOS prints it based on **Printers → Print Workflows** and the printers of your **stations**. Printing starts as soon as the online payment has been received.

![Printers – Print Workflows](/img/screens/en/printers-workflows.png)

**Everything to the bar** – the simplest way:

1. Open **Printers** and the **Print Workflows** tab.
2. Turn on the **Kitchen ticket** and choose **1 ticket per order** as the **Mode**.
3. Under **Override printer** choose your bar printer and click **Save**.

The override printer also applies to tills that have no **default printer** of their own (**Printer** tab of a [device](./geraete.md#drucker)). If their tickets should go elsewhere, give those tills their own default printer.

**Drinks to the bar, food to the kitchen** – if you already work with stations:

1. Under **Stations** create a station **Bar** and choose the bar printer as its **Printer** (and likewise **Kitchen** with the kitchen printer), see [Stations](./standorte.md#create-a-station).
2. Assign your drink categories to the **Bar** station (in the [category](./kategorien.md) dialog, field **Station**).
3. Under **Printers → Print Workflows** set the **Kitchen ticket** mode to **1 ticket per location**.

Each station then prints only its own items. Items without a station go to the **override printer**; if none is set, nothing is printed for them.

You can also turn on an **Order ticket**, for example for the pickup area. It is only printed if you choose an **override printer** for the order ticket.

## 5. Table number on the ticket {/* #tischnummer */}

There is nothing to set up. If the guest chooses **An den Tisch**, the built-in **kitchen ticket** shows **TISCH A07** in large letters below the order number, and the **order ticket** the line "Tisch: A07". The **waiter** line is left out for shop orders.

If you use your own [template](./drucker.md#templates), drag the **Table Number** element into it. With **Only when table number exists** it only appears for orders to the table.

## 6. Try it out {/* #testen */}

While your event runs in test mode, the shop shows "Testmodus – kein echtes Geld" at the top and the guest pays with a **test payment**. The order still goes to the kitchen and bar, and the ticket says **TESTMODUS**. That way you can check the whole path once before the event: scan the sign, order, ticket at the bar.

## What the guest sees {/* #gast */}

1. They scan the QR code and see your event's menu with prices.
2. They put products in the cart, pick options where needed and tap **Zur Kasse** (checkout).
3. Under "Wie möchtest du deine Bestellung erhalten?" (how would you like to receive your order?) they choose **An den Tisch** and enter the **table number** from the sign, plus email and first and last name.
4. They order with **Zahlungspflichtig bestellen** and pay online. The order confirmation arrives by email.

If the guest chooses **Abholung (To Go)** (pickup) instead, there is no table number on the ticket.

## Good to know {/* #gut-zu-wissen */}

- **Typos:** the table number is free text. If the guest mistypes, the wrong number is on the ticket. The name and order number on the ticket help to match it.
- **Finding orders:** you see them under [Orders](./bestellungen.md) with channel **online shop**, fulfillment **at the table** and the table number.
- **No ticket?** Check whether the bar printer is **Online** and whether an override printer or a station printer applies to the **kitchen ticket**. If tickets are stuck, the dashboard and **Printers** show a [notice](./drucker.md#druckwarnung).
