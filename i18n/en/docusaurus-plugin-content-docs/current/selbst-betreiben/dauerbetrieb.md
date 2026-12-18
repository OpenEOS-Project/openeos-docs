---
sidebar_position: 6
title: Permanent operation
description: An event without an end for a clubhouse, kiosk, canteen or small bar – only on a self-hosted installation.
---

# Permanent operation

Not everyone only sells on a festival weekend. In a **clubhouse**, at a
**kiosk**, in a **canteen** or a **small bar** the till runs every day. For
this a self-hosted installation offers **permanent operation**
(*Dauerbetrieb*): an event with a start date but **no end**.

:::info[Only on a self-hosted installation]
Permanent operation is only available in Single Organization mode
(`DEPLOYMENT_MODE=selfhosted`). The hosted version at
[app.openeos.de](https://app.openeos.de) bills per event day and does not
offer it; the server rejects it there with
`403 PERMANENT_EVENT_SELF_HOSTED_ONLY`.
:::

## Turning on permanent operation {/* #einschalten */}

When you [create or edit an event](../veranstaltungen.md#creating-an-event)
you choose between:

| Option | Details | For |
|---|---|---|
| **Time period** (*Zeitraum*) | start date and end date | festivals, markets, anything with a fixed end |
| **Permanent operation** (*Dauerbetrieb*) | start date only | clubhouse, kiosk, canteen, small bar |

Everything else – menu, checkout mode, tables, shop – you set up like for any
other event. Instead of opening hours per day you set opening hours per
weekday for the shop. In the event list it carries the badge **Permanent
operation** and shows "since …" instead of a period; at the top of the sidebar
it says **Permanent operation**.

A [demo event](../veranstaltungen.md#demo) can never run in permanent
operation. [Test mode](../veranstaltungen.md#test-first-pay-later) works as
usual.

## Business days {/* #geschaeftstage */}

In permanent operation OpenEOS counts in **business days**. A business day
does not change at midnight but at the hour set in `BUSINESS_DAY_START_HOUR` –
the default is `6`, i.e. 6 am. A sale at 2 am therefore still belongs to the
previous day.

- The hour applies to the whole installation; allowed values are `1` to `23`.
- Phases and reports use your organization's time zone, the DSFinV-K cash
  point closings (only with a TSE) use `Europe/Berlin`.
- In the nights when daylight saving time changes, the business day has 23 or
  25 hours. You don't need to do anything about it.

Like all settings, you set the hour in the `environment:` block of the `api`
service (and in the `.env`):

```yaml
      BUSINESS_DAY_START_HOUR: '6'
```

Then restart the API service
(`sudo docker compose up -d --force-recreate api`).

## Phases {/* #phasen */}

An event in permanent operation goes through the
[phases](../veranstaltungen.md#phasen) like any other – only the end is
missing:

- **Planned:** until sales start. Real sales begin with the lead time before
  the first business day (default 12 hours, `EVENT_EARLY_START_HOURS` or
  **Real sales start earlier**); before that the till books test orders.
- **Active:** from sales start, for as long as permanent operation runs.
- **Ended:** only reached once you [end permanent operation](#beenden).

## Ending permanent operation {/* #beenden */}

If the clubhouse closes or the tenant changes, choose **End permanent
operation** in the **⋯** menu of the event's row in the event list. Today's
business day is suggested as the last one; you can pick another day.

After that the event behaves like a normal event that ends: after the last
business day the [grace period](../veranstaltungen.md#verkaufsende) still runs
(`EVENT_GRACE_HOURS`, default 6 hours), then it takes no new orders. You can
still settle open tables and issue refunds.

- **Reopen:** **Reopen permanent operation** in the **⋯** menu (or **Reopen**
  under **Edit**) removes the end and permanent operation continues.
- **Switch to a time period:** under **Edit** choose **Time period** for
  **Type**; it then becomes a normal event with an end date.
- The marker stays: even after ending, the lists still show that the event ran
  in permanent operation.

## Daily closing, cash book and settlements {/* #abschluss */}

Nothing changes in the daily routine:

- The **[cash book](../kassenbuch.md)** and the **cash count** work per
  business day as always. They apply to the whole organization, not to one
  event.
- **[DSFinV-K cash point closing](../kassen-nachschau.md#abschluss) (only with a TSE):** the
  hourly job closes every elapsed business day automatically.
- **[Server settlement](../bedienungen.md#abrechnung):** per shift, as before.
- **[Shift plans](../schichtplaene.md)** are tied to fixed dates and work as
  usual.

## Reports {/* #auswertung */}

"The whole event" is rarely the question you have in permanent operation. For
an event in permanent operation the [reports](../auswertung.md) therefore
offer the time ranges **Today**, **Yesterday**, **This week**, **This month**
and a custom range – all in business days, e.g. from Monday 6 am to Tuesday
6 am.

Via the [API](../api-zugaenge.md) you get the same with `businessDays=true`:
the report then reads plain dates (`YYYY-MM-DD`) in `startDate` and `endDate`
as business days. Values with a time stay unchanged.

```bash
# Sales in December, by business day
curl "https://pos.my-club.org/api/organizations/ORGANIZATION-ID/reports/sales?eventId=EVENT-ID&startDate=2026-12-01&endDate=2026-12-31&businessDays=true" \
  -H "Authorization: Bearer oeos_…"
```

## Notifications {/* #benachrichtigungen */}

For an event in permanent operation OpenEOS sends **no**
[reminders](../einstellungen.md#benachrichtigungen) ("one week before",
"tomorrow it starts") and no review after the event – not even after you
have ended permanent operation.

## Online shop {/* #shop */}

Use the **opening hours by weekday** for the shop. In permanent operation they
roll forward on their own: OpenEOS always schedules the next 31 days. Without
opening hours the shop is open around the clock while the event is active.

## Cloud TSE {/* #tse */}

On a self-hosted installation the cloud TSE is not set up; the operator has
to configure it (see
[Hosted or self-hosted](./gehostet-oder-selbst.md#cloud-tse)). Once it is
configured, `TSE_LIFECYCLE` controls how long a TSE runs:

| `TSE_LIFECYCLE` | With permanent operation |
|---|---|
| `persistent` | The TSE simply stays active. **Recommended for permanent operation.** |
| `monthly` (default) | A running permanent event counts as "event running at month end". The [month-end deactivation](../integrationen/cloud-tse.md#laufzeit) is therefore postponed every month (with an audit log entry), so the TSE effectively stays active. Once you end permanent operation, the normal monthly cycle applies again. |

The automatic TSE setup also treats a running permanent event as an event
that needs a TSE.

```yaml
      TSE_LIFECYCLE: persistent
```

## Guest data {/* #gaestedaten */}

If you have turned on [automatic deletion](./betrieb.md#retention-and-deletion),
the order date counts for an event without an end: guest data is deleted
`RETENTION_GUEST_DATA_DAYS` days after the order – as before for events
without an end.

## Settings at a glance {/* #variablen */}

| Variable | Meaning | Default |
|---|---|---|
| `BUSINESS_DAY_START_HOUR` | Hour at which business days change (1–23) | `6` |
| `EVENT_EARLY_START_HOURS` | Real sales start this many hours before the first business day | `12` |
| `EVENT_GRACE_HOURS` | Grace period after the last business day once permanent operation has ended | `6` |
| `TSE_LIFECYCLE` | `monthly` or `persistent` (only with a configured cloud TSE) | `monthly` |
| `RETENTION_GUEST_DATA_DAYS` | Retention period for guest data, counted from the order | `30` |
