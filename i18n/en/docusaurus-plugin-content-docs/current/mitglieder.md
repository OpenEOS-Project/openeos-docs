---
sidebar_position: 16
title: Members & Permissions
description: Invite members and assign module-based permissions.
---

# Members & Permissions

Under **Members** (sidebar, group **Organization**) you manage your organization's team. You invite new members and define which areas each member is allowed to access.

![Members overview](/img/screens/en/members.png)

## Roles

OpenEOS has two roles:

- **Administrator** – automatically has access to **all modules** and can fully manage the organization.
- **Member** – gets individual modules unlocked selectively (see Permissions).

The overview shows each person's name, email address, **role**, enabled **permissions**, and join date.

## Inviting a Member

1. Click **Invite Member**.
2. Enter the person's **email address**.
3. Use the **Administrator** toggle to decide whether the person gets full access.
4. If the person is not an administrator, select the modules to enable under **Permissions**.
5. Click **Invite Member**.

The person receives an email with a link to accept the invitation. Until then they are listed under **Pending Invitations**; there you send the invitation again with **Resend** or withdraw it with **Cancel Invitation**.

![Invite member](/img/screens/en/members-dialog.png)

:::note[Self-hosted]
If you run OpenEOS [yourself](./selbst-betreiben/intro.md), the button is called **Add member**. Besides **Invite**, admins can choose **Create account directly** there: the account can sign in right away, without any email, and you hand over the initial password in person.
:::

## Seats and Maximum

In the hosted service an organization has room for at most **10 members**. Active members **and pending invitations** count – a sent invitation takes its seat until it is accepted, withdrawn or expired. Next to **Invite Member** you see the current state, e.g. "7 of 10 seats used (incl. invitations)".

When all seats are taken the button is greyed out. Remove a member or withdraw an invitation. Helpers who sign up via [Shift plans](./schichtplaene.md) are not members and do not count. The same goes for [servers](./bedienungen.md).

:::tip[Need more seats?]
Contact support – we raise the maximum for your organization. The same applies to the number of organizations per account (see [Organization](./organisation.md#multiple-organizations)).
:::

## Module-Based Permissions

The following modules can be enabled individually for members:

- **Products** (this includes **Categories**, **Stations** and **Tokens**)
- **Events** (this includes **Tables**)
- **Devices** (this includes **Printers**)
- **Members** – see the member list with names and e-mail addresses, invite and assign permissions
- **Servers** – add servers, assign PINs, print PIN sheets (see [Servers](./bedienungen.md))
- **Orders** – cancel and refund, also by PIN at the till, export orders, delete orders and edit paid or completed ones, record payments as paid in the admin area and complete orders without payment. Taking orders and payments at the till works for every member with access to the till.
- **Shift plans**
- **Discount Vouchers**
- **Deposit (Pfand)**
- **Reports**
- **Inventory**

Only enabled modules appear in that member's navigation. Every member sees **Orders** and the **Dashboard**; **Cash book**, **Invoices**, **Integrations** and, in the [settings](./einstellungen.md#organization), **Access** and **Webhooks** are reserved for administrators. For example, you can give a shift supervisor access to **Shift plans** only, without access to reports or devices.

:::tip[Principle of least privilege]
Only grant the permissions someone actually needs. Administrator full access should be reserved for a small number of responsible individuals.
:::

## Device PIN {/* #pin */}

With a **device PIN** a member signs in on a till set to **Shared till** ([Devices](./geraete.md#pin-und-sperre)). They then work there like a server. You set the PIN (4 to 6 digits) for the member under **Edit permissions**.

Members and [servers](./bedienungen.md) share one PIN space: two people never have the same PIN. OpenEOS does not accept simple PINs such as `1234` or `0000`, or PINs already taken ("This PIN is not available"). Existing member PINs keep working.

:::tip[Helpers without an account]
For helpers who only work the till, you do not need a member with an account and email. Add them as [servers](./bedienungen.md) – they do not take up seats.
:::
