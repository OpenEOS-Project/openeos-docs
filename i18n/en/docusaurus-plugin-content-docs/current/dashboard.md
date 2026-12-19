---
sidebar_position: 3
title: Dashboard
description: Overview of orders, revenue, and recent activity.
---

# Dashboard

The **Dashboard** is your home page after logging in. It gives you a quick overview of your organization's current business activity.

![Dashboard](/img/screens/en/dashboard.png)

## First steps and notices {/* #erste-schritte */}

While your setup is not finished yet, the **First steps** card at the top lists the steps **Create the event**, **Enable selling**, **Create categories**, **Create products** and **Pair a till**. **Go** takes you to the matching page, and completed steps are ticked off. **Hide** closes the card.

In the first step you can pick **Try it with sample data** instead of **Create your own event**. This creates a [demo event](./veranstaltungen.md#demo) that does not count as your own event. While the demo is running, the dashboard shows its test orders and, below, the guide **How to try it**.

Below it, notices can appear:

- **Printing problems** – if receipts are not printing right now (printer agent offline, receipts waiting or failed), this is shown at the very top, with a link to the [printers](./drucker.md).
- **Cash without a TSE** (self-hosted only) – if the operator has allowed cash without a TSE, admins permanently see a warning here (see [Hosted or self-hosted](./selbst-betreiben/gehostet-oder-selbst.md#allow-cash-without-tse)).
- **Emergency support on your event day** – once your organization has booked an event, the phone number for critical problems is shown here as long as the event is **Planned** or **Active**. See [Support](./support.md#emergency-support).
- **Small business limit** (only for organizations in Germany, § 19 UStG) – if your organization does not charge VAT (switch under **Settings → Organization → General**), the dashboard warns you when your revenue in OpenEOS reaches 80 % of the €100,000 limit for the current year, or when a limit (€100,000 in the current year, €25,000 in the previous year) is exceeded. Only revenue in OpenEOS is counted; revenue outside of it counts too. Everyone with the **Reports** permission sees the notice; it does not appear in [Orders only](./betriebsarten.md#nur-bons).

## Period

At the top right you choose what the figures refer to: **Today**, **7 days** or **Event** (the days of the active event). All tiles follow this choice.

## Tiles

The dashboard is made of tiles. By default you see:

| Tile | Meaning |
| --- | --- |
| **Orders** | Number of orders in the chosen period |
| **Revenue** | Revenue in the chosen period |
| **Active events** | Number of currently running events |
| **Active users** | Users currently signed in |
| **System status** | Reachable tills, printers, print queue and open orders |

You add more tiles via **Customize**: **Top products**, **Revenue by hour**, **Payment methods**, **Low stock** and **Activity** (orders, payments and printing in real time).

## Recent Activity

Below the tiles, the **Recent Activity** section lists your latest orders with time, amount and status. As long as no orders have been recorded yet, a notice appears here — start an event to begin accepting orders.

## Customizing the dashboard

Click **Customize** at the top right. The tiles get a handle for moving, a corner at the bottom right for resizing and an **×** for removing. **Add tile** brings in more tiles. **Done** ends editing; the layout is saved for your account.

![Customize dashboard](/img/screens/en/dashboard-customize.png)

## Active event

At the top left of the sidebar, below your organization's name, you can see the currently **active event** with its phase: **Test mode**, **Planned · from …** (with the sales start), **Active** or **Ended**. In test mode and while it is planned it also carries a **TEST** badge, the [demo event](./veranstaltungen.md#demo) a **Demo** badge. Clicking it opens the [events](./veranstaltungen.md#phasen). Many areas — such as products, stations and inventory — always refer to the currently active event. If none is active, it reads **No active event** — activate an event first (see [Events](./veranstaltungen.md#activating-an-event)).

The sidebar entries are grouped: at the top **Dashboard** and **Events**, then the group of the selected event (its heading is the event's name) with **Products**, **Stations**, **Shift plans**, **Orders**, **Inventory** and **Reports**, followed by **Till & devices**, **Payments** (hidden in [Orders only](./betriebsarten.md#nur-bons)), **Organization** and at the bottom **Help & support** and **Documentation**. You only see what you have permission for. Click a group heading to collapse or expand it – on a computer as well as on phones and tablets. Your browser remembers which groups are collapsed. The group containing the page you are on always stays open. The collapsed sidebar (icons only) has no headings and shows all entries.
