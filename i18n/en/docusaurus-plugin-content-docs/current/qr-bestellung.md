---
sidebar_position: 14
title: QR ordering at the table
description: One QR code per table, guests order and pay on their phone, and the ticket with the table number prints on the printer of your choice.
---

# QR ordering at the table

Your guests scan a QR code at the table, put their order together on their phone and pay online right away. At the bar (or in the kitchen) OpenEOS prints the ticket automatically – with the **table number** in large letters. Your team brings the order to the table.

Every table gets **its own QR code**. The code opens the [online shop](./veranstaltungen.md#shop-gaeste) of your event with **An den Tisch** (to the table) already set to exactly this table. The guest does not type a number and cannot enter a different table.

## What you need {/* #voraussetzungen */}

- **Operating mode Cashless or All features.** When guests order and pay themselves, this always works with online prepayment. In the mode **Orders only** there is no QR ordering: the shop only shows "Bestellungen nur vor Ort" (orders on site only), without menu, prices or cart. See [Operating modes](./betriebsarten.md#vergleich).
- **SumUp** with API key and merchant code for [online payment](./integrationen/sumup.md#online). The guest pays by card, Google Pay or Apple Pay. You do not need a card reader for this.
- **Imprint and privacy notice** under **Settings → Organization → Legal information**. Without both, the shop does not accept orders, not even in test mode, see [Shop and QR ordering](./veranstaltungen.md#shop-rechtliches).
- Your **tables** under **Tables**, see [Tables](./tische.md#creating-tables).
- A **receipt printer at the bar**, connected and adopted via the [printer agent](./drucker.md).

| Operating mode | QR ordering | Payment |
|---|---|---|
| **Orders only** | no – the shop shows "Bestellungen nur vor Ort", without prices | – |
| **Cashless** | yes | online in advance via SumUp |
| **All features** | yes | online in advance via SumUp; with cloud TSE every online payment is signed, see [Online orders](./betriebsarten.md#online) |

## 1. Create tables {/* #tische */}

Create your tables under **Tables**, fastest with **Create series** (for example `A01` to `A20`). See [Tables](./tische.md#creating-tables). The table name later appears on the table card and on the ticket.

## 2. Turn on the shop and "to the table" {/* #shop */}

1. Open **Events** and edit your event with **Edit**.
2. Turn on **Enable online shop**. Optionally set **Opening hours** and a **Service fee**.
3. Keep **Offer "to the table"** turned on (default).
4. Save the event.

![Event – shop with "to the table"](/img/screens/en/qr-event-shop.png)

If you turn **Offer "to the table"** off, the shop only offers **Abholung (To Go)** (pickup) – guests who scan a table QR code then order for pickup as well.

## 3. Create QR codes for your tables {/* #qr-codes */}

1. Open **Tables** and click **QR codes** at the top.
2. Under **Valid for**, choose what the codes apply to:
   - **Every running event with a shop** (recommended): print the cards once and reuse them at every event. The code always opens the shop of the event that is currently running.
   - **A specific event**: the code only works for this event.
3. Click **Create QR codes for … tables**. Every table gets its code. Add single tables in the list with **Create QR code**.

![Tables – QR codes](/img/screens/en/qr-codes.png)

The list shows each table's code and how often it was scanned. Use the actions to **download** a code as an image, **copy the link** or **delete** it. A deleted code stops working – also on cards you already printed.

:::tip[Codes cannot be guessed]
The QR code contains a random token, not the table number. Someone at table A07 cannot derive the code of table A08 from it. If you rename a table, orders automatically use the new name.
:::

## 4. Print table cards {/* #drucken */}

1. Under **Tables → QR codes**, click **Open print sheet**.
2. Check the cards: the table number in large letters, the QR code below, the name of the event or your club at the top and "Scan · Order · Pay" at the bottom. At the very bottom there is a small "POS: OpenEOS · openeos.de".
3. Click **Print / PDF**. One A4 sheet holds four A6 cards. In the print dialog you can also choose **Save as PDF**.
4. Cut the cards along the dashed lines and put them on the tables.
5. Scan one card with your own phone before the event starts.

![Print sheet with table cards](/img/screens/en/qr-print-sheet.png)

## 5. Send the ticket to the bar printer {/* #drucker */}

An order from the shop does not come from a till. The **default printer of a till** therefore does not apply – OpenEOS prints it according to **Printers → Print Workflows** and the printers of your **Stations**. Printing starts as soon as the online payment has arrived.

**Everything to the bar** – the simplest way:

1. Open **Printers** and the **Print Workflows** tab.
2. Turn on the **Kitchen ticket** switch.
3. Under **Printer for shop and QR orders**, choose your bar printer and click **Save**.

![Print workflows – printer for shop and QR orders](/img/screens/en/qr-printer-workflow.png)

This printer applies **only to guest orders** from the shop and via table QR codes. Orders from your tills print as before (the till's default printer, otherwise the **override printer**). If you leave the field at **Same as other orders**, guest orders also go to the **override printer**.

**Drinks to the bar, food to the kitchen** – if you already work with stations:

1. Under **Stations**, create a station **Bar** and choose the bar printer as its **Printer** (and **Kitchen** with the kitchen printer accordingly), see [Stations](./standorte.md#create-a-station).
2. Assign your drink categories to the **Bar** station (in the [category](./kategorien.md) dialog, field **Station**).
3. Under **Printers → Print Workflows**, set the **Kitchen ticket** mode to **1 ticket per location**.

Each station then prints only its own items. Station printers take priority. Items without a station go to the **printer for shop and QR orders**, otherwise to the **override printer**; if neither is set, nothing is printed for them.

You can also turn on an **Order ticket**, for example for the pickup counter. It only prints if you choose an **override printer** for the order ticket.

## 6. Table number on the ticket {/* #tischnummer */}

Nothing to set up. The built-in **kitchen ticket** shows **TISCH A07** in large letters below the order number, the **order ticket** shows the line "Tisch: A07". The **Server** line is left out for shop orders.

If you use your own [template](./drucker.md#templates), drag the **Table number** element into it. With **Only if a table number is present** it only appears on orders to the table.

## 7. Try it out {/* #testen */}

While your event is in test mode, the shop shows "Testmodus – kein echtes Geld" (test mode – no real money) at the top, and the guest pays with a **test payment**. The order still goes to the kitchen and bar, the ticket shows **TESTMODUS**. This way you check the whole path once before the event: scan the card, order, ticket at the bar.

## What the guest sees {/* #gast */}

1. They scan the QR code on the table. The shop opens with the note **Du bestellst für Tisch A07** (you are ordering for table A07).
2. They add products to the cart, choose options if needed and tap **Zur Kasse** (checkout).
3. Checkout already shows **An den Tisch A07** – nothing to choose or type. They enter their email and first and last name.
4. They order with **Zahlungspflichtig bestellen** (order with obligation to pay) and pay online. The order confirmation arrives by email.

![Shop after scanning](/img/screens/de/qr-shop-table.png)

![Checkout with fixed table](/img/screens/de/qr-shop-checkout.png)

The shop is in German for guests, so these screenshots are German as well.

If a guest comes to the shop without a table QR code (for example via the general shop link), they choose between **Abholung (To Go)** and **An den Tisch** as usual and type the table number. If the event uses the table mode **Predefined tables**, the shop only accepts numbers that exist under **Tables**.

## Good to know {/* #gut-zu-wissen */}

- **Finding orders:** You see them under [Orders](./bestellungen.md) with channel **QR order**, fulfilment **at the table** and the table number. Orders via the general shop link have the channel **Online shop**.
- **Card lost or damaged:** Print it again under **Tables → QR codes** – the code stays the same. If the old card should stop working, delete the code and create a new one.
- **Table deleted or switched off:** Its QR code stops working. The guest sees a note at checkout and can order for pickup instead.
- **No event with a shop right now:** Anyone who scans a code then sees "Gerade keine Bestellung möglich" (no ordering possible right now).
- **No ticket?** Check that the bar printer is **Online** and that the **Kitchen ticket** has a matching printer for shop and QR orders, override printer or station printer. If tickets get stuck, the dashboard and **Printers** show a [warning](./drucker.md#druckwarnung).
