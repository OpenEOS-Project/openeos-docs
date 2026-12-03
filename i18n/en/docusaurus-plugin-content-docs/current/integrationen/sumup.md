---
title: SumUp
description: Card payment with SumUp at the till and online payment in the shop — activate the integration, enter credentials and pair card readers.
---

# SumUp

The **SumUp** integration lets you take payments through your own SumUp account:

- **at the till:** The amount goes straight to your SumUp card reader, the guest pays there by card or phone, and the till records the payment as soon as it is confirmed.
- **in the online shop and for QR ordering at the table** (SumUp Online): The guest pays on SumUp's payment page by card, Google Pay or Apple Pay, see [Online payment](#online).

## What you need

- a **SumUp merchant account**,
- for the till, a **SumUp card reader** that can be paired over the internet (e.g. **SumUp Solo**); online payment needs none,
- the **API key** and **merchant code** from your SumUp account.

:::info[Where do I find the SumUp credentials?]
You will find the API key and merchant code in your SumUp account, in the developer/API section. Treat the API key like a password and do not share it.
:::

## 1. Activate the integration

1. In the sidebar, under **Organization**, click **Integrations** and then **SumUp**.
2. Click **Activate** in the window.

The sidebar now shows a **SumUp** entry.

## 2. Enter the credentials

On the **SumUp** page:

- **API Key** – your SumUp API key (format `sup_sk_…`).
- **Merchant Code** – your SumUp merchant code (e.g. `MXXXXXXXX`).
- **Affiliate Key** and **App ID** – optional, only for terminal checkout via the Solo Cloud API (card readers at the till). Online payment only needs the API key and merchant code.

**Test Connection** checks the details, **Save** stores them. OpenEOS stores the API key and affiliate key encrypted and afterwards only shows them shortened (`****1234`).

![SumUp settings](/img/screens/en/integrations-sumup.png)

## 3. Pair a card reader

1. Switch the reader on and connect it to the internet. It shows a pairing code.
2. Under **Card Readers**, click **Pair Reader**, enter the **Pairing Code**, enter a **Name**, e.g. "Bar till", and click **Pair**.
3. The reader appears in the list with its status (**Paired**, **Pairing** or **Expired**). There you can rename or delete it; a deleted reader is unpaired from SumUp and has to be paired again before it can be used.

![Pair a card reader](/img/screens/en/integrations-sumup-pair.png)

## At the till

Once SumUp is active and a card reader is paired, the [till](../kasse.md#kartenzahlung) offers card payment at checkout. The amount appears on the reader, and the order counts as paid as soon as SumUp confirms the payment.

While an event is in **test mode**, the till does not start real SumUp card payments: the till never calls the card reader, and the SumUp page shows **Test mode active – no SumUp card payments**. Instead of real payment methods you check out with **Cash (test)** and **Card (test)**, simulations without money (see [Test payments in test mode](../betriebsarten.md#testzahlungen)).

![Till with card payment](/img/screens/en/pos-card.png)

## Online payment in the shop and via QR code {/* #online */}

With SumUp active and the API key and merchant code stored, your guests pay orders in the [online shop](../veranstaltungen.md#shop-gaeste) and via the QR code at the table in advance through SumUp Online – by card, Google Pay or Apple Pay. You do not need a card reader for this. Without the credentials the guest cannot pay and is asked to contact the organizer.

The [Orders only](../betriebsarten.md#nur-bons) operating mode has no online payment. In **test mode** the shop does not redirect to SumUp but records a **test payment** without money (see [Test payments in test mode](../betriebsarten.md#testzahlungen)).

## Switching off

**Deactivate** on the SumUp page, or in the window under **Integrations**, switches SumUp off. Card payment disappears from the till, and the shop and QR ordering no longer accept new online payments. Credentials and paired readers stay stored and are back immediately once you activate it again.

:::tip[Card payment not working?]
- Is the integration marked **Active** under **Integrations**?
- Does **Test Connection** succeed? If not, enter the API key again.
- Is the card reader switched on, online and listed as paired?
:::
