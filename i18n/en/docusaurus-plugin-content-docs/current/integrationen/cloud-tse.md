---
title: Cloud TSE
description: Cloud TSE for cash in Germany — requirements, automatic setup, TSE data on the receipt, outages, exports for a cash register inspection and deactivation.
---

import TseComingSoon from '@site/src/components/TseComingSoon';
import KassenmeldungComingSoon from '@site/src/components/KassenmeldungComingSoon';

# Cloud TSE

<TseComingSoon />

In Germany, a till that accepts cash needs a certified **technical security device (TSE)** under the Cash Register Security Regulation (KassenSichV). The TSE signs every till transaction so that the records cannot be changed unnoticed later.

OpenEOS connects a **BSI-certified cloud TSE** for this. You don't need any hardware: your organization gets **one** TSE, and all devices (tablets, phones) are input terminals of **one** shared till. With an active TSE you can choose the [operating mode](../betriebsarten.md) **All features** with cash.

:::info[Germany only]
The cloud TSE is only available for organizations in Germany. In other countries the integration shows **Germany only** in the catalog. What applies there is described under [Austria, Switzerland and other countries](../betriebsarten.md#andere-laender).
:::

## Coming soon {/* #bald-verfuegbar */}

As long as the Cloud TSE is announced but not yet switched on for your server, you see the following in the app:

- In the catalog under **Integrations** the Cloud TSE is listed as **Coming soon**. Instead of **Activate**, the window shows the note "The cloud TSE for cash payments in Germany is coming soon. Until then you take card and online payments in “All features”."
- Under **Settings → Organization → Operating mode**, **All features** is no longer greyed out: you can choose the mode, but cash waits for the Cloud TSE. Card and online payments work.
- In an event's payment dialog there is no question about the Cloud TSE, only a **Coming soon** note.

Until then you take card and online payments in [“All features”](../betriebsarten.md#alle-funktionen) (or use [“Orders only”](../betriebsarten.md#nur-bons)/[“Cashless”](../betriebsarten.md#bargeldlos)). Everything else on this page applies as soon as the Cloud TSE is available.

On a [self-hosted installation](../selbst-betreiben/intro.md) without a contract with a TSE provider, the integration is instead listed as **Not available** in the catalog: "No cloud TSE is set up on this server. Ask the operator of your installation."

## What you need

- an organization in **Germany**,
- a **paid event**: a TSE costs a fee for every month it runs. OpenEOS therefore only creates it when a paid event is coming up – at the earliest in the **calendar month the event starts** and not while you can still [cancel its activation for free](../veranstaltungen.md#stornieren) – and deactivates it again at the end of the month (see [Lifetime](#laufzeit)),
- **internet** at the tills. If the TSE fails, you keep selling (see [Outage](#ausfall)),
- the German **tax number** (Steuernummer) and the **address** of your organization ([tax details](../organisation.md#steuerangaben)). They go into every cash point closing and into the [notification to the tax office](#mitteilung); the VAT ID does not replace the tax number for this. We do not ask for them when you register: if they are missing, the **payment dialog** asks for them when you buy the event (see [Details at your first purchase](../veranstaltungen.md#pflichtangaben)), otherwise the Cloud TSE page before setup.

## Add it when you buy an event {/* #automatisch */}

You add the cloud TSE explicitly when you buy an event: in the operating mode **All features** the payment dialog asks *With cloud TSE (legally compliant cash)?* – **No, without cloud TSE** is preselected. Only with **Yes, with cloud TSE** does OpenEOS switch the **Cloud TSE** integration on by itself on activation (paid or waived by support); afterwards the **Cloud TSE** page says *Switched on automatically when you bought “…”*. Without a yes there is no TSE and no surcharge – your tills take card and online payments, but no cash. The TSE itself is set up for the first event day (see [Setup](#einrichtung)) – right away if the event is already running.

- **All features (existing):** the same question. With **Yes** your operating mode becomes **All features** on activation and the TSE follows automatically. With **No** nothing changes.
- **Cashless:** you can switch to **All features** at any time. If an event you bought **with the cloud TSE** is coming up, OpenEOS switches the integration on by itself (see [Operating modes](../betriebsarten.md#alle-funktionen)).
- **Orders only** and organizations outside Germany do not get a TSE.

**Cost:** the cloud TSE is currently **included** in the event price – there is no surcharge.

## Lifetime: the month of your event {/* #laufzeit */}

**The TSE runs for the month of your event and is deactivated automatically at the end of the month.** That way you never pay for a month without an event.

- If you have **several events** in the same month, they all use the same TSE.
- On the **last day of the month at 8 pm** (German time) OpenEOS deactivates the TSE. Before that it collects the final export and closes the finished business days (cash point closing). The TSE exports the rest itself on deactivation; OpenEOS collects and archives it.
- The **Cloud TSE** page shows the date under **Automatic deactivation**. The admins get an e-mail after the deactivation.
- Afterwards your tills in Germany accept **no cash** until the next paid event starts. For it, OpenEOS automatically sets up a **new TSE** with a new serial number. Receipts and exports of the old TSE stay available.
- **Next event within the next 3 months:** if your next **paid event** starts in one of the **next three calendar months**, the TSE simply stays active instead of being deactivated and set up again. Serial number and till stay the same.
  - **Why:** bridging one or two months without an event is cheaper than setting up a new TSE. OpenEOS bears these idle months – **you are not charged for them**.
  - **Examples** (event in November): next event in December, January or February → the TSE stays active until then. Next event only in March → the TSE is deactivated at the end of November, and OpenEOS sets up a new one for March.
  - The decision is made **again every month** on the last day of the month at 8 pm. An event booked on that day still counts if it is paid or unlocked by then.
  - If you cancel the event the TSE is kept for, [Activation cancelled](#storno) applies: unless another paid event is coming up within the next three months, OpenEOS deactivates the TSE.
  - The **Cloud TSE** page then says, for example, *Stays active in December because “Christmas market” is already booked* or *Stays active until the event “Carnival” in February – cheaper than a new TSE.*, with the new deactivation date above it.
  - Cash point closings run as always, and OpenEOS keeps collecting the exports every night. No final export is needed because the TSE keeps running.
- **Exception:** if a paid event is running at the deactivation time – even just its business day (6 am to 6 am), for example a party on the last day of the month or across the month change – the TSE stays until the end of the **next** month. OpenEOS bears the extra month, you are not charged for it; the page then says *Postponed because “…” runs past the end of the month*.

:::note[Self-hosted]
On a [self-hosted installation](../selbst-betreiben/intro.md) the operator sets the window with `TSE_KEEP_WINDOW_MONTHS`: default `3`, allowed `0` to `12`. `1` means only an event in the directly following month keeps the TSE, `0` means never (only the exception below applies). With `TSE_LIFECYCLE=persistent` the TSE stays active without the monthly cycle – recommended for [permanent operation](../selbst-betreiben/dauerbetrieb.md#tse).
:::

### Activation cancelled {/* #storno */}

If you [cancel the activation of an event](../veranstaltungen.md#stornieren) (or support revokes it), OpenEOS checks whether another paid event still needs the TSE: another event **later in the same month** or the next one within the **next three months** (as above). If there is none, OpenEOS deactivates the TSE **right away**, not only at the end of the month:

- First OpenEOS collects the final export and closes the finished business days, then it deactivates the TSE. If that does not work straight away, OpenEOS keeps retrying automatically.
- If the TSE is still being set up when you cancel, OpenEOS deactivates it as soon as it is ready.
- The admins get an e-mail (*Cloud TSE deactivated after cancellation*). The cancel dialog already tells you beforehand that the TSE will be switched off.
- The integration stays switched on. For your next paid event, OpenEOS sets up a new TSE automatically.

Your refund does not depend on the TSE: even if the deactivation gets stuck once, the cancellation stays valid. A goodwill refund that keeps the activation does not change anything about the TSE.

## 1. Activate the integration yourself

You can also switch the integration on yourself beforehand:

1. Open **Integrations** in the sidebar and click **Cloud TSE**.
2. Click **Activate** in the dialog.

The sidebar now shows the entry **Cloud TSE**. Activating costs nothing yet – it only says that your organization wants a TSE.

## 2. Setup – usually automatic {/* #einrichtung */}

The **Cloud TSE** page shows which requirements are met: organization in Germany, paid event and the earliest setup date.

![Cloud TSE setup](/img/screens/en/integrations-tse-setup.png)

- **Automatic:** in good time before [sales start](../veranstaltungen.md#verkaufsstart) – about 12 hours ahead, never before the month of the event – OpenEOS sets up the TSE by itself. You don't need to do anything else.
- **Yourself:** if you want to test beforehand, click **Set up now**. This works in the month of the event, at the earliest **7 days before it starts**, so only once you can no longer cancel the activation for free. Until then the button is disabled, and the page shows the date and time from which it works. That way there are no TSE costs for an event you cancel for free. If you bought the event within the last 7 days or support waived it, it works right away. Setup usually takes only a few seconds; the page updates by itself.

Once the TSE is active, **Cashless** automatically becomes **All features**: your tills accept cash from now on. The change appears in the operating mode history.

:::tip[Setup failed?]
The page then shows **Setup failed** with the error. **Try again** starts it once more. If that doesn't help, contact support.
:::

## The Cloud TSE page

![Cloud TSE active](/img/screens/en/integrations-tse.png)

- **Cloud TSE**: status (**Active** or **Disrupted**), serial number (shortened, with copy button), the till (client ID `OEOS-…`), product, the **automatic deactivation** at the end of the month, storage, signatures this month, certificate expiry and the last export.
- **Outage log**: periods in which the TSE did not sign.
- **Transactions**: all signed, failed and training transactions. Click one to see the TSE data with QR code, just like on the receipt.
- **Cash audit (Kassen-Nachschau)**: DSFinV-K and TSE export for a period and how tips appear in the export; below it the **Cash register closings** – see [Cash register inspection and DSFinV-K](../kassen-nachschau.md).
- **Exports**: the archived TSE data for download.
- **Danger zone**: deactivate the TSE permanently.

## What is on the receipt {/* #bon */}

With an active TSE, every receipt and refund receipt carries the TSE data – printed and in the receipt preview at the till:

- **till ID** (the till's serial number, `OEOS-…`),
- **TSE serial number** and **signature**, in full,
- **receipt number** (consecutive per till), **transaction number** and **signature counter**,
- **start** and **end** of the transaction (UTC, as delivered by the TSE),
- the **order start** („Bestellbeginn“) if the order was placed first and paid later (table service, tab),
- signature algorithm and time format,
- a **QR code** with all data according to DSFinV-K. Auditors can scan it with a verification app.

![Receipt preview with TSE data](/img/screens/en/pos-tse-receipt.png)

The TSE data cannot be deselected. If you designed your own receipt template, OpenEOS adds it automatically. A **reprint** is marked **NACHDRUCK** (reprint) and shows the same signature as the first receipt; no new transaction is created. Printed receipts are always in German (e.g. "TSE nicht erreichbar").

If your organization works **without VAT** (small business), every receipt says „Steuerfrei nach § 19 Abs. 1 UStG (Kleinunternehmer)“ instead of the VAT lines, see [Small businesses](#kleinunternehmer).

In **test mode** of an event, transactions are signed as **training**. The receipt then says **TRAININGSBUCHUNG – KEIN VERKAUF** (training – not a sale). Training transactions are kept, even when the test orders are deleted on activating the event. The [test payments](../betriebsarten.md#testzahlungen) “Cash (test)” and “Card (test)” are simulations without money; the TSE does not sign them.

Under **Orders**, admins see a **Cloud TSE** section in every order with its TSE transactions and the QR code.

## What the TSE secures {/* #vorgaenge */}

With an active Cloud TSE, OpenEOS signs every transaction that belongs to the till:

- **payments** at the till and in the admin area, including split and combined payments, with tips,
- **orders without immediate payment** (table service, counter on a tab, admin area) – before the kitchen ticket, see [Receipts and the Cloud TSE](../kasse.md#tse),
- **online payments** in the online shop and for QR code orders, as soon as the payment comes in, see [Online orders](../betriebsarten.md#online),
- **refunds and cancellations** with a reference to the original receipt,
- **selling and buying back [tokens](../wertmarken.md)** (accepting them as payment is part of the payment),
- **deposit payouts**, **[cash book](../kassenbuch.md) entries** and **tip payouts** to employed servers ([Tips](../trinkgeld.md#auszahlung)),
- **server settlements** with expected amount, counted amount and difference ([Servers](../bedienungen.md#abrechnung-tse)),
- **training transactions** in test mode.

## Signature first, then the receipt {/* #reihenfolge */}

A receipt only counts as signed if the TSE transaction is finished before the receipt is issued (AEAO zu § 146a Nr. 2.2.3.3 and 2.5.2). OpenEOS therefore only prints or shows the receipt once the signature is there – the digital receipt too. So that the till doesn't stall, OpenEOS waits only a few seconds for the TSE.

## When the TSE fails {/* #ausfall */}

If the TSE does not respond in time (e.g. no internet or a disruption at the provider), **you keep selling**. The receipt is then an **outage receipt**: instead of the signature it says **„TSE nicht erreichbar – Beleg ohne Signatur“** (TSE not reachable – receipt without signature), and the till shows a hint at the top:

> TSE failed – you can keep selling, the receipt will be marked.

OpenEOS records the outage in the **outage log** and emails the admins once. As soon as the next transaction is signed again, the outage ends and the hint at the till disappears. Transactions are not signed afterwards – this is intended: outage times are documented, the receipt is marked, and business goes on (AEAO zu § 146a Nr. 1.14).

**Kitchen tickets during an outage:** while the outage lasts, the till waits at most one and a half seconds for the order to be secured before the kitchen ticket, instead of the usual time. If there is no answer, the kitchen ticket prints anyway, marked **TSE-AUSFALL** (TSE outage). That way nothing piles up in the kitchen. Receipts still wait the full time; as soon as one is signed again, orders go back to the normal time limit.

### Signature after the receipt was issued {/* #spaete-signatur */}

Sometimes the TSE did sign a transaction but the answer only arrived after printing – for example because the connection dropped at the wrong moment. OpenEOS reconciles this regularly and still stores the signature. The receipt **stays an outage receipt**:

- In the DSFinV-K export the transaction has the real signature data **and** the note „Signatur nach Belegausgabe“ (signature after the receipt was issued).
- A reprint shows the outage note and below it „Signatur nach Belegausgabe“ with transaction number, signature counter and end time – **without a QR code**, so it cannot be mistaken for a regularly signed receipt.

Record in your [procedure documentation](../verfahrensdokumentation.md#ausfall) how you handle outages; the outage log on this page provides the periods.

## Notification to the tax office {/* #mitteilung */}

Anyone using an electronic till with a TSE has to notify the tax office (section 146a (4) AO) – one notification per **business premises** (Betriebsstätte), with the **tax number** as the key (AEAO on section 146a no. 1.16.2). The decommissioning is notified as well. To keep this as little work as possible, OpenEOS asks for everything needed when you [buy an event with the cloud TSE](../veranstaltungen.md#pflichtangaben).

LUXCODE by Lukas Lukic-Spitznagel (operator of OpenEOS) submits the notification **automatically** via the official ELSTER interface (ERiC) – on behalf of your club, at no extra cost and without an add-on. The legal basis is section 146a (4) AO and AEAO on section 146a no. 1.16.

<KassenmeldungComingSoon />

### Process and deadlines {/* #mitteilung-ablauf */}

- **Registration:** within one month after you start using the till. OpenEOS notifies as soon as your till goes into operation with the cloud TSE (see [Setup](#einrichtung)).
- **Deregistration:** within one month after you stop using it (decommissioning), when your club no longer uses the till.
- **Correction:** if notified details change – such as a different venue or a new address – OpenEOS submits a correction.
- **TSE change:** a mere change of the TSE is currently not reportable. If that changes, OpenEOS will adjust the notification. If the next paid event is within three months, OpenEOS keeps the TSE anyway (see [Lifetime](#laufzeit)).
- **One notification per business premises** with all tills of those premises. In OpenEOS all devices of an organization are **one** till; if an event takes place elsewhere, it belongs to that venue's business premises (see [Business premises](#mitteilung-angaben)). A venue is registered as soon as the event there starts and deregistered after the last event at that venue.
- **Decommissioning:** if you switch off the **Cloud TSE** integration and no TSE is running any more, OpenEOS deregisters the till with the day the last TSE was deactivated. The monthly TSE change is not a decommissioning.
- **No waiting for sales:** the transmission runs in the background. If ELSTER is briefly unavailable, OpenEOS retries automatically; your event does not notice.

### The Tax office notification page {/* #kassenmeldung-seite */}

Under **Legal → Tax office notification** (admins only) you see where your notification stands:

- **Before OpenEOS submits** – four points that must be done:
  1. the **mandate to submit** (see [Mandate and revocation](#mitteilung-auftrag)),
  2. the **legal form** of your organization (e.g. *registered association*) – the tax office asks for it,
  3. **tax number and address** (see [What OpenEOS asks for](#mitteilung-angaben)),
  4. the **data protection notices of the tax administration**: the tax administration requires you to read its data protection information before the first transmission and to confirm this. In addition there is its data protection notice and a note on the transmission log files, which stay on the OpenEOS server. The confirmation applies to your organization; OpenEOS stores who gave it and when.

  If something is missing, the notification waits ("Waiting for you") – sales continue anyway.
- **What will be notified** – per business premises the details that are transmitted: taxpayer, legal form, tax number, till (software, model, serial number `OEOS-…`), acquisition, commissioning, decommissioning if any, and the current TSE. **Check data** has the tax administration's software check them in advance, **Preview (PDF)** shows the notification as it would be transmitted.
- **History** – every notification with type (registration, change, deregistration), deadline and status: *Planned*, *Waiting for you*, *Submitted* (with date, **transfer ticket** and tax office) or *Error* (with the reason and **Send again**). For every submitted notification you download the **transmission protocol** as a PDF.

If **Test mode** is shown at the top, notifications only go to the tax administration as test cases and are discarded there (OpenEOS test environment); they do not count as a notification.

The notification is **not an application**: there is no approval and no formal decision, and you don't have to wait for an answer from the tax office. The tax office uses the details, for example, during a [cash register inspection](../kassen-nachschau.md).

### What OpenEOS asks for {/* #mitteilung-angaben */}

- **Tax number** (required). **The VAT ID does not replace it.** You can enter it as it appears on your tax assessment (regional format, 10 or 11 digits, e.g. `12/345/67890`) – then we also need the **federal state**, because the same digits exist in several states. Or you enter it in the **13-digit ELSTER format** (e.g. `2812034567890`); the state then follows from the number. OpenEOS converts the regional format into the ELSTER format (see [Tax number formats](#steuernummer-formate)).
- **W-IdNr.** (optional): the business identification number under section 139c AO, format `DE123456789-00001`. If you already have one, enter it – it is transmitted once available.
- **Business premises:** by default the **address of your organization**. If an event takes place elsewhere, the purchase dialog asks *Does the event take place at the club's address?* – with **No, somewhere else** you enter the **name and address of the venue**. You can also enter the venue right when [creating the event](../veranstaltungen.md) – then the purchase dialog already has it – and change it later in the event settings. OpenEOS only groups by address; whether a venue is a separate business premises for tax purposes is not decided by OpenEOS. If unsure, ask your tax advisor or tax office.
- **Mandate to submit:** at the first purchase with the cloud TSE you confirm with a checkbox (shown in German):

  > LUXCODE by Lukas Lukic-Spitznagel (Betreiber von OpenEOS) übermittelt die Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Abs. 4 AO) in unserem Auftrag an das Finanzamt. Die Verantwortung für die Angaben bleibt beim Verein.

  (LUXCODE by Lukas Lukic-Spitznagel (operator of OpenEOS) submits the notification on electronic recording systems on our behalf to the tax office. The club remains responsible for the details.) OpenEOS stores who granted the mandate and when, IP address, browser and the version of the text. You can revoke it at any time under **Settings → Organization → Tax details**. Until you grant it again, OpenEOS submits nothing for your club – you make the notification yourself. The mandate is required for every purchase with Cloud-TSE: if you revoked it, your next purchase with Cloud-TSE asks for it again.

**Existing organizations** do not have to add anything right away: if something is missing (such as the federal state or the mandate), the dialog asks for it at the next purchase with the cloud TSE.

### Details for the tax office notification {/* #angaben-finanzamt */}

Under **Legal → Details for the tax office notification** (admins only, see [Legal](../einstellungen.md#rechtliches)) you see:

- software, manufacturer, version and the till's serial number (`OEOS-…`),
- the tax number, also in the 13-digit ELSTER format with federal state and tax office number, and the W-IdNr.,
- the **business premises**: your organization's address and every different venue, each with the events and the TSEs active during them,
- per TSE the serial number, certification ID, commissioning and decommissioning,
- the status of the **mandate to submit**,
- what is **still missing** – with a link to where you add it.

Every value has a copy button so you can enter it in "Mein ELSTER" yourself if needed.

### Proof of receipt {/* #mitteilung-nachweis */}

ELSTER confirms receipt of every notification **electronically right away** with a **transfer ticket** (Transferticket). Once OpenEOS has submitted the notification, the **date and transfer ticket** are shown on the [**Tax office notification**](#kassenmeldung-seite) page – that is your proof. There you also download the **transmission protocol** (PDF); file it with your [procedure documentation](../verfahrensdokumentation.md). Nothing else comes from the tax office; you don't have to wait for a decision.

### Mandate and revocation {/* #mitteilung-auftrag */}

LUXCODE by Lukas Lukic-Spitznagel (operator of OpenEOS) only notifies with your **mandate**: the checkbox when you buy an event with the cloud TSE (wording under [What OpenEOS asks for](#mitteilung-angaben)). Your club remains responsible for the details. You can revoke the mandate at any time under **Settings → Organization → [Tax details](../organisation.md#steuerangaben)**; afterwards OpenEOS submits nothing, and you notify the tax office yourself (see below).

### Notifying yourself in Mein ELSTER {/* #mitteilung-manuell */}

As long as automatic notification is not available yet – or if you revoked the mandate – you submit the notification yourself. You need a [Mein ELSTER](https://www.elster.de/eportal/start) account (the portal is in German).

1. In OpenEOS, open **Legal → Details for the tax office notification (ELSTER)**. If something is listed as missing at the top, add it first.
2. In Mein ELSTER, open **Formulare & Leistungen → Alle Formulare → Sonstige Formulare** (forms & services → all forms → other forms) and choose the form **„Mitteilung über elektronische Aufzeichnungssysteme (§ 146a Absatz 4 AO)“** ([directly to the form](https://www.elster.de/eportal/formulare-leistungen/alleformulare/aufzeichnung146a)).
3. Fill in one notification per **business premises**: tax number, address of the premises, then the till (software, manufacturer, serial number `OEOS-…`) with the TSE (serial number, certification ID) and the date of commissioning or decommissioning – each with the copy button in OpenEOS.
4. Submit. ELSTER immediately shows the confirmation of receipt with the transfer ticket; file it with your [procedure documentation](../verfahrensdokumentation.md).

### Self-hosted installations {/* #mitteilung-selbst-betrieben */}

A [self-hosted installation](../selbst-betreiben/intro.md) does not notify automatically: at openeos.de the transmission is done by a separate service that is not part of OpenEOS – the ELSTER interface (ERiC) must not be passed on, and the operator would need their **own registration with ELSTER as a software manufacturer**. So you [notify yourself in Mein ELSTER](#mitteilung-manuell); there the **Tax office notification** page shows the steps and a preview of the details, and the **Details for the tax office notification (ELSTER)** page has all values to copy.

Operators registered with ELSTER themselves can connect their own transmission service via the open plugin interface of OpenEOS (`KASSENMELDUNG_PLUGIN_URL`, `KASSENMELDUNG_PLUGIN_SECRET`, see `docs/plugins.md` in the `openeos-api` repository).

### Tax number formats {/* #steuernummer-formate */}

F = tax office, B = district, U = distinguishing number, P = check digit. The ELSTER format starts with the four-digit tax office number, followed by a `0`.

| State | Regional format | ELSTER format (13 digits) |
| --- | --- | --- |
| Baden-Württemberg | FF/BBB/UUUUP | 28FF0BBBUUUUP |
| Bavaria | FFF/BBB/UUUUP | 9FFF0BBBUUUUP |
| Berlin | FF/BBB/UUUUP | 11FF0BBBUUUUP |
| Brandenburg | 0FF/BBB/UUUUP | 30FF0BBBUUUUP |
| Bremen | FF/BBB/UUUUP | 24FF0BBBUUUUP |
| Hamburg | FF/BBB/UUUUP | 22FF0BBBUUUUP |
| Hesse | 0FF/BBB/UUUUP | 26FF0BBBUUUUP |
| Mecklenburg-Western Pomerania | 0FF/BBB/UUUUP | 40FF0BBBUUUUP |
| Lower Saxony | FF/BBB/UUUUP | 23FF0BBBUUUUP |
| North Rhine-Westphalia | FFF/BBBB/UUUP | 5FFF0BBBBUUUP |
| Rhineland-Palatinate | FF/BBB/UUUUP | 27FF0BBBUUUUP |
| Saarland | 0FF/BBB/UUUUP (also FF/BBB/UUUUP) | 10FF0BBBUUUUP |
| Saxony | 2FF/BBB/UUUUP | 32FF0BBBUUUUP |
| Saxony-Anhalt | 1FF/BBB/UUUUP | 31FF0BBBUUUUP |
| Schleswig-Holstein | FF/BBB/UUUUP | 21FF0BBBUUUUP |
| Thuringia | 1FF/BBB/UUUUP | 41FF0BBBUUUUP |

OpenEOS does not verify the check digit – ELSTER does that on submission.

## Exports and cash register inspection {/* #export */}

OpenEOS collects the TSE data **every night** (TAR file according to TR-03153) and archives it for **ten years** – as well as the DSFinV-K exports, training transactions and the data on outages. Under **Exports** you see the period, size and checksum (SHA-256) of each export. In addition, every business day gets a **cash point closing** with the DSFinV-K export.

If the tax office comes for a **cash register inspection** (Kassen-Nachschau) or audit, download the **DSFinV-K export** and the **TSE export (ZIP with TAR)** for the period in the **Cash audit (Kassen-Nachschau)** section. What exactly to hand over is described in [Cash register inspection and DSFinV-K](../kassen-nachschau.md).

## Small businesses and tax status {/* #kleinunternehmer */}

The TSE obligation also applies to small businesses and tax-privileged clubs as soon as cash is recorded electronically. For VAT, OpenEOS distinguishes:

- **Without VAT** (small business under § 19 UStG, setting **No VAT** under [Settings](../einstellungen.md#allgemein)): all revenue, including deposits and tips to the club, is exported to the DSFinV-K with VAT key **6** and the description „steuerfrei – Kleinunternehmer § 19 UStG“. Since 2025 small business revenue is tax-exempt, not "not taxable". Receipts, refund receipts, deposit returns and digital receipts carry the notice „Steuerfrei nach § 19 Abs. 1 UStG (Kleinunternehmer)“ and never a VAT amount – otherwise the VAT shown would be owed (§ 14c UStG).
- **Not taxable** (key 5) are only cash book entries, tips of employed servers and deposit returns against the [old balance](../pfand.md#altsaldo).

**Limits:** you are a small business if your revenue was at most 25,000 € in the previous year and does not exceed 100,000 € in the current year. The very revenue that exceeds 100,000 € is already taxable. When your revenue in OpenEOS reaches 80 % of this limit, the [dashboard](../dashboard.md) shows a notice. It is only a guide: OpenEOS does not know revenue outside OpenEOS.

**Changing the tax status:** if you become VAT-liable (or a small business again), switch with the Cloud TSE via **Change tax status**. OpenEOS first creates a [cash point closing](../kassen-nachschau.md#abschluss) up to now, so that all earlier transactions are closed with the old status, and then changes the master data. The change is logged. Once there are transactions with the TSE, OpenEOS no longer lets you flip the simple **No VAT** switch.

## Conditions of use {/* #einsatzbedingungen */}

The manufacturer of the Cloud-TSE defines in an environmental protection concept the conditions under which the TSE may be used. You find the **conditions of use of the Cloud-TSE** under [Legal](../einstellungen.md#rechtliches) once the Cloud-TSE is available; until the manufacturer provides them, a note is shown there. Follow them when taking payments with the Cloud-TSE.

## Deactivation {/* #deaktivieren */}

At the end of the month OpenEOS deactivates the TSE by itself (see [Lifetime](#laufzeit)), and after a cancelled activation even earlier (see [Activation cancelled](#storno)). You do not need to do anything for that. There is no pause for a TSE. Under **Danger zone → Deactivate TSE** you take it out of service **permanently**, for example when your club no longer uses OpenEOS with cash:

- The TSE can never sign again.
- The remaining data is exported and archived automatically (final export).
- In Germany your tills stop accepting cash immediately.
- The **Cloud TSE** integration is switched off.
- For a later event you set up a **new TSE** with a new serial number.

You confirm the deactivation with a checkbox. Receipts and exports of the old TSE remain available for ten years. Don't deactivate the TSE while an event is running.

As long as a TSE is set up, the integration cannot simply be switched off with **Deactivate** – OpenEOS points you to the danger zone instead.

:::note
This is not tax advice. Your tax office decides in individual cases; if in doubt, talk to your tax advisor.
:::

## See also

- [Operating modes](../betriebsarten.md)
- [Selling at the till](../kasse.md)
- [Cash register inspection and DSFinV-K](../kassen-nachschau.md)
- [Cash book](../kassenbuch.md)
- [Procedure documentation – template](../verfahrensdokumentation.md)
- [FAQ on openeos.de: till, cash and TSE](https://openeos.de/en/faq#tse)
- [FAQ on openeos.de: notifying the tax office](https://openeos.de/en/faq#kassenmeldung)
