---
sidebar_position: 3
title: Initial setup
description: Create the administrator and the organization, and enable the first event.
---

# Initial setup

After the first start the installation is empty. The setup wizard creates
the administrator and the organization in a single step.

## Opening the wizard

Open the dashboard in your browser — with the example configuration from the
[installation](./installation.md), that is `http://192.168.1.50:3001`. You are
taken to the setup page automatically.

In Single Organization mode the wizard goes straight to the **Single Organization** form;
there is no choice between deployment modes, because there is only one here.

### Setup code

So that nobody else who happens to know the address can take over the fresh
installation, the wizard asks for a **setup code**. The server writes it to
its log on start while setup is still open:

```bash
docker compose logs api | grep Einrichtungscode
```

The line looks like `Ersteinrichtung offen. Einrichtungscode: K7QM-2XRT-9HCP`.
Case, spaces and dashes don't matter when you type it. Alternatively, set the
code yourself with the `SETUP_TOKEN` environment variable (see
[installation](./installation.md)); it then doesn't appear in the log.

Once setup is done, the wizard stays closed for good — even if all users were
deleted later.

### Form

Enter:

- **Setup code** — see above
- **First Name, Last Name, Email Address** of the administrator
- **Password** — at least 8 characters, with an uppercase letter, a lowercase letter and a digit —
  and the same again under **Confirm Password**
- **Organization Name** — your club, e.g. “Testville Music Society”

One click on **Complete Setup**, and the account is ready.

:::info[The email address does not have to exist]
This first account counts as verified immediately — no email is sent and
none is expected. An address such as `admin@verein.local` is fine, as long as
you remember it: it is your login name.
:::

## Signing in

You are then taken to the sign-in page. In Single Organization mode the form
shows password sign-in directly, because signing in via an emailed link requires
a mail server.

## What this account is allowed to do

The administrator created this way manages the installation **completely**: the
organization, all events, devices, printers, members — and
additionally the technical areas (cleaning up the device list, assigning printers,
unlocking locked-out users, viewing the log).

There is deliberately **no second level above it**. In the hosted variant
an operator role exists above the customer; in Single Organization mode that would be
you yourself, so the separation is dropped.

That is why the technical pages are not in the sidebar. Open the user list
with **Unlock** directly at the address `/users`, e.g.
`http://192.168.1.50:3001/users`.

## Country and operating mode

The organization starts in **All features**: with card and online payment,
cash depending on the country. In the dashboard OpenEOS asks you to set your
organization's country:

1. In the **Country of your organization** notice, choose your country.
2. Click **Set country** and confirm with **Set**.

You set the country once. If you need to correct it later, only the account
from the first-run setup can do so: under **Settings → Organization →
Operating mode** with **Change country** and a reason (at least 5 characters).
The change is recorded in the history and in the log; other admins cannot
change a country once it is set.

You choose the operating mode under
**Settings → Organization → Operating mode**. In Germany the till only
accepts cash with an active TSE (§ 146a AO); the OpenEOS cloud TSE is not
available on your own installation. Without a TSE you take card and online
payments or work in **Orders only**. Only the operator can deliberately allow
cash without a TSE with `ALLOW_CASH_WITHOUT_TSE=true` – which violates
§ 146a AO; the operator or club is responsible. More under
[Cash and TSE](./gehostet-oder-selbst.md#bargeld-und-tse) and
[Operating modes](../betriebsarten.md#selbst-betreiben).

:::warning[Germany without a TSE and without SumUp: no payment method]
If you stay in **All features** in Germany without a TSE and without SumUp,
the tills have no usable payment method: cash is locked without a TSE, card
needs SumUp. Choose **Orders only** in that case – or set up [SumUp](../integrationen/sumup.md) under
**Integrations → SumUp** and use **Cashless**.
:::

## The first event

Create an event under **Events** and click **Activate**. You do not need to
unlock it — no cost, no cap on orders.

If the event has a date, the same [phases](../veranstaltungen.md#phasen) apply
as in the hosted service: until 12 hours before the first event day it is
**Planned** and the till books test orders, here without a limit. After that
it sells for real, and 6 hours after the last event day it is **Ended**. If
you want to sell for longer, simply extend the end. The 12-hour lead time is
fixed; you set the grace period with `EVENT_GRACE_HOURS` in the `environment:`
block of the `api` service; with `EVENT_DATE_PHASES=false` an active event sells for
real immediately and without an end.

If you sell every day – in a clubhouse, at a kiosk, in a canteen – choose
**Permanent operation** instead of **Time period** when creating the event. It
then only has a start date and runs until you end it; closings and reports work
per business day. More under [Permanent operation](./dauerbetrieb.md).

**Test mode** still exists, but it has a different meaning here:
it is not a limited trial, but a dry run. On activation, and once more when
sales start, the test orders are deleted — so you can practice with the team
without practice bookings ending up in the reports.

:::warning[Is OpenEOS asking for payment?]
If a purchase dialog or the message *"The event has not been unlocked yet.
Please purchase it first."* appears when you activate, the installation is not running in Single Organization mode.
Check:

```bash
curl http://localhost:3000/api/setup/status
```

It must say `"mode":"selfhosted"`. Otherwise `DEPLOYMENT_MODE` is missing — see
[Installation, step 4](./installation.md#4-checking-that-it-is-running).
:::

## Next

- [Creating users](./benutzer.md) — add your team
- Everything else — products, tills, displays — is covered in the
  [manual](../intro.md) and applies unchanged.
