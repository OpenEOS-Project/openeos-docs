---
sidebar_position: 5
title: Events
description: Create, activate, and manage events.
---

import TseComingSoon from '@site/src/components/TseComingSoon';

# Events

An **event** is the container for a specific festival or sales day. Products, prices, stations, orders, and reports always relate to an event. Before you create products or accept orders, you therefore need to create an event and **activate** it first.

You can find this section via **Events** in the sidebar.

![Events overview](/img/screens/en/events.png)

## Try it with sample data {/* #demo */}

Want to get to know OpenEOS before you set up your own festival? **Try it with sample data** (in the [First steps](./dashboard.md#erste-schritte) card or the empty events list) or **Create demo event** (at the top of the list) creates the demo event **"Summer Fair Sample Club"** with one click. If your organization uses German, it is called „Sommerfest Musterverein“.

It contains everything you need to try things out:

- a menu with drinks, beer & wine, food, sweets and coffee & cake, with options (size, sauce, extras) and a cup deposit on drinks
- a **Kitchen** station that receives all food
- a "Festival tent" table plan with ten tables
- two servers with PINs. You see the PINs right after creating the demo.
- a draft helper plan with shifts for set-up, bar, grill and till
- about 30 test orders from the last few hours, so the dashboard and reports show something. A few dishes are still open in the kitchen.

Next to the events list, the guide **How to try it** appears:

1. **Open the till:** open the till on this or another device and pair it.
2. **Sign in as a server:** sign in with a PIN and take payment with **Cash (test)** or **Card (test)**.
3. **Kitchen display:** pair a second device as a display for the station "Küche" (kitchen).
4. **Order by phone:** look at the ordering page on your phone via the QR code.
5. Have a look at **tables and the helper plan**.
6. **Statistics:** look at the dashboard and reports with the test orders.

The demo is marked **Demo** everywhere: in the list, in the sidebar and on the till.

**Free and safe:** The demo always runs in [test mode](#test-first-pay-later) and cannot be unlocked or activated. No real money changes hands and no TSE is needed. None of it ends up in revenue, the cash book, DSFinV-K, the notice to the tax office or your billing. Reports across **all events** leave its orders out. If you pick the demo (or it is currently running), you see them.

**Your real events stay untouched:** If another event is running on the tills, the demo stays paused until you start it with **Start demo** in the guide. While an event is selling for real, the demo cannot be started. There is at most **one** demo per organization.

**Cleaning up:**

- **Delete demo** removes the event for good, with all test orders, servers, tables and the helper plan.
- OpenEOS deletes the demo automatically after **30 days**.
- If you like the menu, use **Use as template**. It creates your own event and takes over the demo's menu (see [Menu from another event](#uebernehmen)).

## Creating an event

1. Click **Create Event**.
2. Fill in the form:
   - **Name** (required) — e.g. "Sommerfest 2026"
   - **Description** — optional additional text
   - **Start date** and **End date** — without an end date the event lasts one day. On a self-hosted installation you also choose between **Time period** and **Permanent operation** (start date only, no end) here, see [Permanent operation](./selbst-betreiben/dauerbetrieb.md)
   - **Take over from** — which menu the new event starts with, see [below](#uebernehmen)
   - **Checkout mode** — pay immediately or run a tab, see [below](#kassiermodus)
   - **Tables** — whether and how the tills ask for a table, see [below](#tische)
   - **Enable online shop** — lets guests order items from this event online, with **Shop pre-sale**, **Opening hours** and an optional **Service fee** (see [Shop and QR ordering](#shop-rechtliches))
   - *Does the event take place at the club's address?* (organizations in Germany only) — **Yes** or **No, somewhere else** with name, street, postcode and city of the venue. The venue is the business premises for the [notification to the tax office](./integrationen/cloud-tse.md#mitteilung-angaben); without it your organization's address applies. If you take over an event, its venue is already filled in.
3. Click **Create**.

![Create event](/img/screens/en/events-dialog.png)

You can change everything later via **Edit**. If you change the checkout mode or tables while the event is running, the tills pick up the new setting by themselves.

### Menu from another event {/* #uebernehmen */}

When you create an event, you can take over **categories, products and stations** from an earlier event. The default is **Take over nothing**; once you pick an event, the dialog says, for example, *Menu, categories and stations are taken over from "Summer Fest 2026"*.

This includes prices, tax rates, deposits, options, images, favorites, print settings and the assignment to stations with their printers. **Stock** starts at 0. Orders, payments and reports stay with the old event. To fetch individual products later, use the [Products](./produkte.md#aus-veranstaltung) page.

### Duplicating an event {/* #duplizieren */}

For a festival that takes place again, choose **Duplicate event** in the row's **⋯** menu and enter the **name** and **dates** of the new event.

![Duplicate event](/img/screens/en/events-duplicate.png)

| Taken over | Stays with the old event |
|---|---|
| Categories, products and stations | Stock (unless you choose **Take over product stock**) |
| Settings: operating mode, checkout mode, tables and areas, pre-sale, shop – opening days moved by the same number of days | Activation and payment, TSE |
| Shift plans as **drafts**, jobs and shifts moved | Sign-ups and helpers |
| Tokens that belong only to this event | Tokens sold and redeemed |
| Servers that belong only to this event – with **new PINs** | Orders, payments, settlements, stocktakes |

If there are servers, OpenEOS shows their new PINs right afterwards, **once only**; you can print the PIN sheet from there. Shift plans and servers come along only if you have the respective permission. Shop opening days outside the new dates are dropped – check the times if the new event is longer or shorter.

## Operating mode {/* #betriebsart */}

Under **Operating mode** you choose how money flows at this event: **Orders only**, **Cashless** or **All features**. Your organization's default is selected, or the template's mode if you use one. The list of events shows the mode in its own column.

Only admins can choose it, and only until the first real order; after that it is fixed. In Germany cash stays blocked even in “All features” until your cloud TSE is active – the dialog points this out. Everything about it is under [Operating modes](./betriebsarten.md#wechseln).

## Checkout mode {/* #kassiermodus */}

The checkout mode decides when guests pay at the till:

| Checkout mode | For | At the till |
|---|---|---|
| **Pay immediately** | Bars, food stalls, drinks counters — the guest pays when ordering | Only **Check out**: order and payment in one go |
| **Run a tab** | Table service — guests pay at the end | **Send** passes rounds to the kitchen and bar, **Check out** settles everything open at the table at the end |

The details are under [Till](./kasse.md#senden-oder-kassieren).

## Tables {/* #tische */}

![Checkout mode and tables in the event dialog](/img/screens/en/events-dialog-tables.png)

Under **Tables** you decide whether the tills ask for a table:

| Setting | At the till |
|---|---|
| **No tables (counter service)** | All tills book at the counter without asking for a table. |
| **Enter table number freely** | The till asks for any number. No tables need to exist. This is the default. |
| **Predefined tables** | The till only offers the tables you created — by number, as a list and on the floor plan. |

With **Predefined tables** you also choose the **Areas for this event** — only *Tent A*, say, if the beer garden stays closed this year. **All areas** also includes areas created later. You maintain the areas and tables themselves under [Tables](./tische.md) — the **Manage tables** link in the dialog takes you there. If no tables exist yet, the dialog points this out; the tills can then only book without a table.

:::note[A table mode does not make every till a table till]
Whether a till asks for a table at all also depends on the device: tills in **Counter** service mode always book at the counter, whatever is set here. See [Devices](./geraete.md#betriebsmodus).
:::

## Shop and QR ordering: imprint and privacy notice {/* #shop-rechtliches */}

Anyone selling online needs an imprint and a privacy notice. If your organization is missing either of them, the online shop still shows the menu but takes **no orders** – not even in test mode. The same applies to ordering by QR code at the table.

While something is missing, the event dialog under **Enable online shop** and the list of events (as soon as a shop is switched on) show the notice **Imprint and privacy notice are missing**:

1. **Add legal information** takes you straight to **Settings → Organization → Legal information** ([Settings](./einstellungen.md#rechtliche-angaben)). There you enter the imprint and the privacy notice, each as a link or as text.
2. **Privacy notice template** opens a template under **Legal → Shop legal texts** with your organization's name, address and email already filled in.

Once both are saved, the notice disappears and the shop takes orders.

## What guests see in the shop {/* #shop-gaeste */}

You open your event's shop with **Open shop** in the list of events; pass the link on to your guests. Guests do not need an account.

1. The guest puts products in the cart, picks options where needed and goes to checkout.
2. They choose **Abholung (To Go)** (pickup) or – if offered – delivery to the table with a table number, and enter **email**, **first and last name**. The order confirmation goes to the email address.
3. Above the order button it says who they are ordering from ("Du bestellst bei …"), with a link to your privacy notice. The button reads **Zahlungspflichtig bestellen** (order with obligation to pay), as § 312j BGB requires. Payment is made online via [SumUp](./integrationen/sumup.md) with card, Google Pay or Apple Pay.

**In test mode** the shop shows a banner "Testmodus – kein echtes Geld" (test mode – no real money) at the top. Instead of SumUp the guest pays with a **test payment**; the button reads **Testbestellung abschicken** (send test order). The order goes to the kitchen and stations as a test order, nothing is charged and no order confirmation is e-mailed. It counts towards the 25 test orders and is deleted with the other test orders when you activate the event. This only applies in test mode, not in the [Planned](#phasen) phase.

**Service fee:** if you have entered a service fee, it is added as a flat amount to every shop order. On the receipt and the digital receipt it appears as its own line "Servicegebühr" and is taxed as a separate service at the standard rate of your organization's country (19 % in Germany) – the same in the DSFinV-K export and in the [VAT](./auswertung.md#umsatzsteuer) report. If your organization does not charge VAT, only the note on the VAT exemption appears (in Germany under § 19 UStG).

Depending on the phase and settings, the shop shows a notice instead of the cart:

| Situation | The shop shows |
|---|---|
| [Pre-sale](#vorverkauf) running | a banner "Vorverkauf. Du kannst schon jetzt bestellen – bis …" (pre-sale, you can order now until …) |
| outside the opening hours | "Shop ist noch nicht geöffnet" or "Shop ist gerade geschlossen" (not open yet / closed right now) with the next opening |
| event [ended](#phasen) | "Veranstaltung ist beendet" (event has ended), no more orders |
| operating mode [Orders only](./betriebsarten.md) | "Bestellungen nur vor Ort" (orders on site only) instead of menu and cart |
| imprint or privacy notice missing | the menu, but no way to order ([above](#shop-rechtliches)) |

The footer of every shop page shows your club's imprint and privacy notice, **Inhalt melden** (report content, see [Settings](./einstellungen.md#inhalt-melden)), **Vertrag widerrufen** (withdraw from contract) if the right of withdrawal is switched on ([Settings](./einstellungen.md#widerrufsrecht)), and the line "Bereitgestellt mit OpenEOS" with the platform's imprint, privacy policy and source code.

The shop is built for accessibility (target: WCAG 2.1 AA): it can be used entirely with the keyboard, screen readers announce cart changes and the payment status, and form errors appear right at the field concerned.

## What an event costs

OpenEOS is billed **per event day** — not per order, and not as a subscription: **€25 per event day – at most €149 per month** (see [monthly cap](#monatsdeckel)). The amount appears right under the date range as you create it:

> **Activating costs €60.00**
> 3 days × €25.00 = €75.00, less 20% first-event discount
> Trying it out is free — up to 25 orders in test mode.

Change the dates and the amount follows.

In Germany the [cloud TSE](./integrationen/cloud-tse.md#automatisch) for cash (operating mode **All features**) is currently **included** – there is just this one price. You add it explicitly when you buy (*With cloud TSE?* – “No” is preselected); OpenEOS then sets it up automatically for the first day of the event. The TSE runs for the month of your event and is deactivated automatically at the end of the month – unless your next paid event starts within the next three calendar months, then it stays active (see [cloud TSE lifetime](./integrationen/cloud-tse.md#laufzeit)).

<TseComingSoon />

### What counts as an event day {/* #veranstaltungstag */}

An event day runs **from 6:00 to 6:00** (your organization's local time), not from midnight to midnight. A night that ends before 6 in the morning still belongs to the day before:

| Period | Days billed |
|---|---|
| Sat 20:00 – Sun 02:00 | 1 |
| Sat 14:00 – Sat 23:00 | 1 |
| Fri 18:00 – Sat 06:00 | 1 — stopping at exactly 6:00 does not start a new day |
| Fri 17:00 – Sun 18:00 | 3 |

The form only asks for dates. If your event ends during the night before 6:00, pick the day the evening starts as the end date — for a party from Saturday 20:00 to Sunday 02:00 that is Saturday to Saturday. The online shop's opening hours can still run into the night (e.g. 20:00 – 02:00).

Events that are already activated keep the days and the amount they were paid for.

### Monthly cap: at most €149 per month {/* #monatsdeckel */}

Long events – Christmas markets, beer gardens, festival weeks – don't get arbitrarily expensive: event days cost **at most €149 per organization and calendar month**. From the seventh day in a month on, you pay nothing extra.

| Event | Price |
|---|---|
| 3-day village fair | €75 |
| 5-day funfair | €125 |
| 12 days in December | €149 instead of €300 |
| Christmas market with 30 days in December | €149 |
| Beer garden from May to September | at most 5 × €149 = €745 |

How it is calculated:

- **Per calendar month.** What counts are the [event days](#veranstaltungstag) (6:00 to 6:00) in your organization's time zone. A New Year's Eve night until 2:00 still belongs to December. If an event spans the turn of a month, each month counts on its own – 28 November to 12 December are 3 days in November (€75) and 12 in December (€149).
- **All events together.** The cap covers all paid and invoiced events of your organization in the same month. If you already booked 5 days in December for €125, further days in December cost only €24 in total. Waived activations and demo events don't count; cancelled ones release their share (see [cancelling and the monthly cap](#stornieren)).
- **Starter bonus afterwards.** The starter bonus (20% on your first event) applies to the capped amount: 12 days in December then cost €119.20.
- **Discount from a promotion link.** If you got a discount through a partner's link, it applies to all bookings up to the end date shown. It isn't added to the starter bonus – the higher one applies.
- **Cloud TSE included.** The cloud TSE is part of the day price and therefore also of the monthly cap – nothing is added.

The **Activate event** dialog and **Your booking** show the split per month, for example *December: 12 days → €149.00 (monthly cap)* or *December: 3 days → €24.00 (monthly cap, €125.00 already paid with other events)*. On the invoice the cap is a separate line per month.

If the month is already fully paid, another event costs nothing: the dialog shows *Covered by the monthly cap* and the button **Unlock without payment** – no payment page and no invoice; you still get the booking confirmation by email.

### Test first, pay later

A new event is **Inactive** at first. **Test Mode** in the list (or **Try it** in the [First steps](./dashboard.md#erste-schritte) card on the dashboard) switches it to **test mode**. Everything works in it — tills, screens, printers, reporting — capped at **25 orders**. That way you can run the whole thing before any money changes hands. At the till you check out with **Cash (test)** and **Card (test)** – simulations without money, also without a TSE and without a card reader (see [Test payments in test mode](./betriebsarten.md#testzahlungen)).

Activating deletes the test orders together with their test payments. Until sales start the event then stays **Planned** and you can keep testing (see [Phases](#phasen)). **Your setup stays**: products, categories, prices, stations, devices and printers do not have to be entered again.

:::tip[Our advice for a first event]
Set everything up calmly beforehand and play one round through in test mode: take an order at the till, acknowledge it on the kitchen screen, print a ticket. Then you know on the day that the chain holds.
:::

### Details at your first purchase {/* #pflichtangaben */}

We do not ask for tax or billing details when you register. Only when you activate an event does the dialog need a few details about your organization – if they are missing, it says *One more step before you pay*, and **Continue** opens a short form:

- the **legal name** (e.g. *Musikverein Harmonie e.V.*) and the **billing address**,
- in Germany with the [cloud TSE](./integrationen/cloud-tse.md), also the details for the [notification to the tax office](./integrationen/cloud-tse.md#mitteilung):
  - the **tax number** – the VAT ID does not replace it. In the regional format (as on your tax assessment) you choose the **federal state** as well; with the 13-digit ELSTER format it follows from the number,
  - optionally the **W-IdNr.** (`DE123456789-00001`),
  - *Does the event take place at the club's address?* – **Yes** or **No, somewhere else** with name and address of the venue,
  - the checkbox for the **mandate to submit** the notification (*LUXCODE by Lukas Lukic-Spitznagel (Betreiber von OpenEOS) übermittelt die Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Abs. 4 AO) in unserem Auftrag an das Finanzamt. Die Verantwortung für die Angaben bleibt beim Verein.*). The checkbox is required as long as the mandate is not granted – if you revoked it earlier, the dialog asks again.

Organizations that have bought before are only asked for what is still missing at their next purchase with the cloud TSE.

**Save and continue** stores the details with your organization, then you go on to payment. Next time everything is already there. You can change the details under **Settings → Organization** ([tax details](./organisation.md#steuerangaben)).

### Paying

Activation is paid in advance through our payment provider **Stripe**. The payment page shows which payment methods you can use – for example **card**, **Apple Pay**, **Google Pay**, **Link**, **EPS** (Austria), **Wero** (in Germany, France, Belgium, Luxembourg and the Netherlands; still in preview) and **SEPA direct debit**:

![Activate event: summary and “Book with obligation to pay”](/img/screens/en/events-checkout.png)

1. Click **Activate** in the list of events. If the event has not been paid yet, the **Activate event** dialog opens with the price, how it is calculated and the deadline for free cancellation.
2. Under **Your booking** you see everything at a glance before paying: **Event**, **Period**, **Service**, **Billed days**, any **Discount**, **Total**, the VAT note and a link to the terms and conditions.
3. Click **Book with obligation to pay**. You are taken to a secure payment page.

If details about your organization are still missing, the step from [Details at your first purchase](#pflichtangaben) comes first. As soon as the payment has arrived, the event is activated and the invoice arrives by email automatically. With card, Apple Pay, Google Pay and Link this happens right away, and also with EPS and Wero – there you confirm the payment directly with your bank. With **direct debit**, the event is only activated after confirmation: Stripe reports the payment after a few days – until then the event shows that the payment is still being processed. Keep this in mind if your event starts soon.

Admins find all invoices in the sidebar under **Organization → Invoices**: with number, date, item, amount, status (e.g. *Paid*) and the **PDF** to download. They are issued through Stripe. If you cancel an activation, the **credit note** for the original invoice appears there as well.

If you close the payment page without paying, it expires after 24 hours. The event is then **not activated** again, and you get a "Payment not completed" e-mail (to the billing e-mail, otherwise to the admins). The same applies if a direct debit is returned — the e-mail then names the bank's reason where known. You can activate the event again at any time.

### Cancelling an activation {/* #stornieren */}

If the event is called off or you picked the wrong date, you can cancel the activation **free of charge up to 7 days before the start**. You get the full amount back. The only condition: the event must not have any **real orders** yet — test orders do not count.

In the list of events, the **Activation** icon (badge with a check mark) opens the overview: status, amount paid and the exact deadline, for example *Free cancellation until Fri, 04/09/2026, 17:00*. If the event starts at midnight, the previous day with 23:59 is shown — for a start on Sat, 12/09, 0:00 that is *until Fri, 04/09/2026, 23:59*. **Cancel activation** asks once more and shows the amount, where the money goes and what happens next. Organization admins can cancel.

| Paid by | What you get back |
|---|---|
| **Card** | The full amount goes back to the same card, usually within 5–10 business days. |
| **Direct debit** | The full amount is transferred back to the same account, usually within 5 business days. |
| **Other payment method** (e.g. Apple Pay) | The full amount goes back to the same payment method. |

A **credit note** for the original invoice appears under **Invoices**, and a confirmation goes to the billing email (otherwise to the admins).

After cancelling:

- The event is no longer activated and continues in **test mode** (up to 25 orders). Your setup stays.
- You can activate it again later; the price is then recalculated.
- If it was your first paid event, the **starter bonus** applies again.
- If a [Cloud TSE](./integrationen/cloud-tse.md#storno) is already running and no other paid event needs it, OpenEOS switches it off. The cancel dialog points this out.

:::note[Cancelling and the monthly cap]
With the [monthly cap](#monatsdeckel) you get back the amount by which your monthly totals drop without this event. The other events in the same month keep their price and don't pay anything extra; what they would cost more without the cancelled event is retained from your payment.

Example: you booked the Christmas market (12 days in December, €149) and then the children's party (3 days in December, free under the cap). If you cancel the Christmas market, December costs €75 without it (3 days of children's party). So you get **€74** back and €75 stay for the children's party. If the other events paid in full, you get everything back; other months are not affected.

The **Cancel activation** dialog shows the amount and why it is lower (*You paid €149.00. You get €74.00 back: €75.00 stay under the monthly cap (December 2026) because “Kinderfest” would cost more without this event.*); the credit note says the same. For an invoice that is still open, the amount is credited and the rest stays open. An event unlocked for free under the cap can be cancelled within the deadline; nothing is refunded then.
:::

:::note[How the deadline is calculated]
What counts is the start of the event in your organization's time zone: the same time of day, seven calendar days earlier. If you postpone the event after paying, the deadline stays tied to the original start. If the deadline has passed or there are already orders, please contact support.
:::

## Activating an event

Newly created events are initially **Inactive**. In the table each row has icons (the label appears when you hover over them):

| Icon | What it does |
|---|---|
| **Edit** | opens the event dialog |
| **Open shop** | opens the online shop (only if it is switched on) |
| **Activation** | shows the status and amount of the activation and the [cancellation deadline](#stornieren) (activated events only) |
| **Activate** | makes the event active; if it has not been paid yet, the **Activate event** dialog opens first (see [Paying](#paying)) |
| **Test Mode** | switches an inactive event to test mode |
| **Deactivate** | sets the event back to **Inactive** |
| **Duplicate event** | creates a copy for a new date, see [above](#duplizieren) |
| **Delete** | deletes the event after asking once more |

Activate the desired event — it then appears with its phase (for example **Planned** or **Active**) and is shown at the top of the sidebar as the active event; the group with products, stations, orders and reports carries its name. Only after activation can you maintain products and record orders.

:::info[Only one active event at a time]
The active event controls which products appear at the till and which event orders are assigned to. When you switch the active event, the context in products, stations, and stock management switches with it.
:::

## Phases: planned, active, ended {/* #phasen */}

An activated event does not sell for real right away, nor forever. The current phase is shown in the event list, in the sidebar and at the till:

| Phase | When | What happens |
|---|---|---|
| **Test mode** | before purchase | up to 25 test orders (see above) |
| **Planned** | activated, before sales start | till, tables and QR ordering book **test orders** (up to 200) – try everything at your leisure. The shop only takes orders with [pre-sale](#vorverkauf). |
| **Active** | from sales start to sales end | real sales |
| **Ended** | after sales end | no new orders – settling open orders, closing tables, refunds and cancellations keep working; reports, exports and cash book stay |

For a festival on 16 and 17 November the list shows **Planned** with the hint *Starts on 15.11. at 18:00 (test operation until then)*, and the till shows *Test operation – sales don't count. Real sales from 15.11. at 18:00*.

### Sales start the evening before {/* #verkaufsstart */}

Real sales start **12 hours before the first event day** (6 am) – for a festival on the 16th at 6 pm on the 15th. That way you can already sell the evening before, for example while setting up. The 12 hours are fixed and cannot be changed; the event dialog shows the sales start below the dates.

When sales start, the test orders from the *Planned* phase are deleted – just like at activation. Your setup stays and order numbers start over. Real orders (e.g. from pre-sale) are kept.

:::note[With Cloud TSE never in the previous month]
If you use the [Cloud TSE](./integrationen/cloud-tse.md), sales start at midnight on the 1st at the earliest – a TSE costs every month it runs. For a festival on the 1st there is no evening-before sale on the last day of the month.
:::

### Sales end and grace period {/* #verkaufsende */}

An event day runs until 6 am the next morning. After that you have **6 hours of grace**: late tabs can be closed until noon. Then the event is **Ended**. The extra hours are free – you pay for the event days.

### Shop pre-sale {/* #vorverkauf */}

With **Shop pre-sale** (online shop section of the event dialog) the shop takes **real** orders already in the *Planned* phase – until sales start. Without pre-sale the shop opens with the event. A weekday table also applies during pre-sale; opening hours per event day only apply from sales start, so pre-sale is open around the clock until then. Pre-sale orders count as real orders – also for [free cancellation](#stornieren).

### Moving an event {/* #verschieben */}

While the event is *Planned* you can move it – as long as the new period does not cost more than you paid, taking the [monthly cap](#monatsdeckel) into account. 12 paid days in December (€149) can become 20 days in December; extending 3 paid days to 30 or moving an event that was free under the cap into another month is not possible. Shortening always works; nothing is refunded. Once sales have started the start is fixed and you can only bring the end forward, e.g. if a day is cancelled. After the event has ended nothing can be moved. If you need to move it anyway, support can help.

:::info[Self-hosted]
Without billing the phases apply the same way – test operation before, no sales after the end – but without a limit on test orders and without the lock on moving: simply extend the end date to keep selling. With `EVENT_DATE_PHASES=false` only the status counts, as before. If you sell every day, e.g. in a clubhouse or at a kiosk, use [permanent operation](./selbst-betreiben/dauerbetrieb.md): the event stays active until you end it.
:::

## Emergency support {/* #notfall-support */}

Once your organization has booked an event, the box **Emergency support on your event day** with a phone number appears above the list of events (and on the [dashboard](./dashboard.md)) – as long as the event is **Planned** or **Active**. The number is only for critical problems, for example when the till fails; for everything else send a request under **Help & support** or an email. There is no emergency support in test mode. More under [Support](./support.md#emergency-support).

## Status & date

In the overview you can see the **name** of each event, its phase in the **Status** column (**Test mode**, **Planned**, **Active**, **Ended** or **Inactive**) with a hint on sales start or end, and the date range under **Date**. This keeps you on top of things even when running multiple events.
