---
sidebar_position: 18
title: Settings
description: Manage personal settings and organization settings.
---

# Settings

Under **Settings** you manage your personal data as well as your organization's settings. The section is divided into two tabs: **Personal** and **Organization**. There are two ways in:

- **Settings** in the sidebar (group **Organization**) opens the **Organization** tab directly.
- **Personal settings** in the menu under your name at the bottom left opens the **Personal** tab.

Every sub-tab consists of cards with the same header: an icon, the title and a short explanation of what you set there.

![Settings – Profile](/img/screens/en/settings.png)

## Personal

The **Personal** tab is divided into several sub-sections:

- **Profile** – manage your profile picture, first name and last name. Your email address is shown here for reference only.
- **Account** – the cards **Change email** and **Change password** (both with your current password). If you only sign in with sign-in links, neither asks for a password, and **Change password** becomes **Set password**. A new email address only applies once you open the confirmation link in the email sent to it; until then you keep signing in with your current one. Also: [delete your account](./daten-und-loeschung.md#konto-loeschen).
- **Security** – **Two-Factor Authentication**, **Trusted Devices** and **Active Sessions**.
- **Notifications** – which emails you get: [event reminders](#benachrichtigungen) per email and the [newsletter](./daten-und-loeschung.md#newsletter) topics.
- **Preferences** – **Appearance** (**Light**, **Dark** or **System**), **Language** and the **Tour** of the interface, which you watch again with **Restart**.
- **About OpenEOS** – version, license and a link to the source code of this installation.

In **Profile** and **Account** you apply changes with the button of the respective card, for example **Save changes**. Under **Notifications** and **Preferences** a choice takes effect immediately.

### Security {/* #sicherheit */}

In the **Security** sub-section you set up two-factor authentication (**Enable 2FA**, with an **Authenticator App** or **Email**), remove trusted devices and sign out sessions – one at a time with **Sign out** or with **Sign out all other sessions**. What the check looks like when you sign in is described under [Two-factor code](./registrierung-login.md#zwei-faktor).

You change your password under **Account**. Afterwards only the device you changed it on stays signed in: all other sessions end (at the latest when they next renew their sign-in), and OpenEOS no longer trusts any device, so with two-factor authentication on it asks for the code everywhere again.

![Settings – Security](/img/screens/en/settings-security.png)

### Notifications {/* #benachrichtigungen */}

Under **Personal → Notifications** you decide in one place which emails you get from OpenEOS. Everything here applies only to you.

**Event reminders** only go to admins of an organization. Every email has its own switch, all are on by default; the other admins of your organization decide for themselves:

- **A week before – “Your event is coming up”:** a checklist from your real data, each item with ✓ or ✗ and a link to the right place: tills connected, printers online and a test print, servers and PIN slips, products and prices, imprint and privacy notice (if the shop or QR ordering is used), operating mode and country, Cloud TSE. Plus the note that everything runs in test mode until sales start.
- **The day before – “Tomorrow is the day”:** when real sales start, that test orders are deleted then, the [emergency support](./support.md) number and the Cloud TSE status.
- **After the event – “Thank you! This is how your event went”:** orders, revenue (quantities only with “Orders only”) and the three best-selling products, without test orders, with links to reports, CSV export and server settlements.
- **Not activated yet:** 10 days before, if the event is still in test mode, with a link to activate it and the cancellation deadline. This early so that you can still cancel free of charge after booking (until 7 days before the start); if it was missed, it is sent at the latest 8 days before.

The emails go out at fixed times (usually 9 am) and are sent later if a run was missed, as long as they still make sense. If you move an event to another day, the reminders come again for the new date. Every reminder links to this page at the bottom. On a self-hosted installation the emails need configured email delivery, and “Not activated yet” does not exist; events in [permanent operation](./selbst-betreiben/dauerbetrieb.md#benachrichtigungen) get neither reminders nor the review.

Below you choose the topics of the [newsletter](./daten-und-loeschung.md#newsletter). Emails about billing, security, the TSE, legal texts and your account always arrive – they are not a newsletter and cannot be switched off.

## Organization

In the **Organization** tab you manage your organization's master data. It has the sub-tabs **General**, **Contact**, **Tax details**, **Operating mode**, **Assistant**, **Access**, **Webhooks** and **Legal information**. Only admins of the organization can change the details; other members see General, Contact, Tax details and Legal information read-only (with a notice, without **Save**).

### General {/* #allgemein */}

Basic information about your organization:

- **Logo** – displayed on the public [volunteer schedule page](./schichtplaene.md) and in the shop (PNG, JPG, or WEBP, max. 5 MB).
- **Name** – appears on invoices and receipts.
- **Description** – optional additional text.
- **No VAT** – for associations and small businesses (in Germany under § 19 UStG). When on, all products carry 0 % and no tax rate can be chosen. Receipts, refund receipts and deposit returns then never carry a VAT amount but a notice: in Germany „Steuerfrei nach § 19 Abs. 1 UStG (Kleinunternehmer)“ (tax-exempt as a small business), in other countries „Steuerbefreit – keine Umsatzsteuer ausgewiesen“ (tax-exempt, no VAT shown). When off, the product form offers the VAT rates of your organization's country (see [Products](./produkte.md#produkt-erstellen)). When your revenue in OpenEOS reaches 80 % of the 100,000 € limit, the dashboard warns you. Once your organization has a [Cloud TSE](./integrationen/cloud-tse.md#kleinunternehmer), the switch opens a dialog: **Create closing and switch** first creates a cash point closing, then switches.
- **Delete organization** – a card of its own below the details, administrators only. Afterwards the organization is read-only for 30 days so you can export all data; then it is permanently deleted. Emails come beforehand (announcement, 10 days and one day before), and until then you can cancel the deletion. See [Account, newsletter and deletion](./daten-und-loeschung.md#organisation-loeschen).

![Organization settings – General](/img/screens/en/settings-organisation.png)

### Contact

Under **Contact** you enter your organization's address, ZIP code, city, phone and website. The country is shown here read-only; it is set once (under **Operating mode**) and afterwards only changed by support, see [Country of the organization](./betriebsarten.md#land).

The address is also the billing address when you [pay for an event](./veranstaltungen.md#pflichtangaben). If it is missing at your first purchase, the payment dialog asks for it and saves it here.

### Tax details {/* #steuerangaben */}

Under **Tax details** you enter the **Official name** (if it differs from the organization's name), the **Tax number** and/or the **VAT ID**. German organizations also get **Federal state of the tax office** (derived automatically from the 13-digit ELSTER format) and **W-IdNr. (optional)**, plus the **Tax office notification** block. Outside Germany one of the two numbers is enough. For the [Cloud TSE](./integrationen/cloud-tse.md) in Germany the **tax number** and the address under **Contact** are required; the VAT ID does not replace the tax number there, see [Organization: Tax details](./organisation.md#steuerangaben).

### Operating mode {/* #betriebsart */}

Under **Operating mode** you choose the default for new events: **Orders only**, **Cashless** or **All features** (admins only). Existing events keep their mode; you change it in the [event dialog](./veranstaltungen.md#betriebsart). Below it you see the history of all switches and – in Germany with “Orders only”, “Cashless” and “All features” without an active TSE – the button for the manufacturer's certificate. Everything about it is under [Operating modes](./betriebsarten.md).

### Assistant

Under **Assistant** you switch the **Assistant features** on or off (admins only): menu import and icon suggestions. You can also switch them on directly on the products page, in the **Import** window and in the product form (see [Switching it on](./assistent.md#switching-it-on)). Below it you see the daily quota. What the assistant does and what happens to your data is described under [Assistant](./assistent.md).

### Access

Under **Access** admins create API tokens for scripts, automations and AI agents (**Create access token**) and revoke them. The list shows each token's name, key prefix, permissions, when it was created and last used, its expiry and its status. Everything about it is under [API access](./api-zugaenge.md) and [Connecting AI agents](./ki-agenten.md).

### Webhooks

Under **Webhooks** admins set up addresses to which OpenEOS sends a message right away on orders, payments and other events (**Create webhook**). Everything about it is under [Webhooks](./integrationen/webhooks.md).

### Legal information {/* #rechtliche-angaben */}

Under **Legal information** you enter your club's **Imprint** and **Privacy notice**, each as a **Link** or as **Text**, plus optionally a **Contact for privacy questions**. Both appear in the footer of the shop and the helper pages; the **Footer preview** shows how it looks. Apply with **Save**.

![Legal information: the club’s imprint and privacy notice](/img/screens/en/settings-legal-info.png)

As long as the imprint or the privacy notice is missing, your shop takes no orders, not even in test mode, and ordering by QR code at the table does not work either. There is a template for the privacy notice: **Use the privacy notice template** takes you to [Legal → Legal texts for your shop](#rechtliches).

:::note
OpenEOS does not check the texts and gives no legal advice. If in doubt, have them checked by a qualified body.
:::

#### Right of withdrawal for orders {/* #widerrufsrecht */}

At the bottom there is the switch **Orders come with a right of withdrawal** – off by default. Since 19 June 2026, online shops whose customers have a right of withdrawal must offer an electronic **withdrawal function** (§ 356a BGB).

For typical orders in a club shop there is **generally no right of withdrawal**:

- Food and drinks that spoil quickly or are prepared are exempt (§ 312g (2) no. 2 BGB).
- Supplying food and drinks and other services related to leisure events on a specific date are exempt as well (§ 312g (2) no. 9 BGB) – this includes pre-sale for a festival.
- Only consumers have a right of withdrawal towards businesses. Whether your club acts as a business when selling depends on the individual case.

It can be different if your shop sells goods without a fixed link to the event, such as club T-shirts or other merchandise. **You decide whether your orders come with a right of withdrawal, and you are responsible for it as the seller** – OpenEOS only provides the function and gives no legal advice.

When the switch is on:

- The footer of every shop page of your event clearly shows **Vertrag widerrufen** (withdraw from contract). The order confirmation e-mail contains the same link.
- On the page **Vertrag widerrufen** guests enter their name, e-mail address and order number (further details optional) and send the withdrawal with **Widerruf bestätigen** (confirm withdrawal). The page stays reachable after the event while the withdrawal period runs.
- The guest immediately gets a **confirmation of receipt** by e-mail with the content of the withdrawal and the date and time it was received.
- The withdrawal goes by e-mail to your **contact for privacy questions** (if set) and to all admins of your organization, with a note whether order number and e-mail address match an order in your shop. You refund as usual via [Orders](./bestellungen.md) (cancel with refund), within 14 days.

Withdrawals are deleted 36 months after receipt.

#### Report content {/* #inhalt-melden */}

The footer of the shop and the helper pages contains the link **Inhalt melden** (report content). Anyone can use it to report content they consider illegal (notice and action under the Digital Services Act). OpenEOS reviews every report. If content of your club is restricted – e.g. an item removed or the shop or helper page blocked – the admins of your organization receive a statement of reasons by e-mail: which action, based on which facts and which ground, and how you can object. We do not name the reporter. The single point of contact for authorities and users is hello@openeos.de (German, English).

### What you no longer find here

Earlier versions had more sub-tabs. These settings now live where they are needed:

- **Checkout mode** (**Pay immediately** or **Run a tab**) and the **tables** are set per event, in the [event](./veranstaltungen.md) dialog. How this looks at the till is described under [Till](./kasse.md#senden-oder-kassieren).
- **SumUp** is set up as an [integration](./integrationen/sumup.md): activate it under **Integrations**, then configure it on its own **SumUp** page.
- **Invoices** are under **Invoices** in the sidebar (group **Organization**, admins only). The billing address is the address under [Contact](#contact).
- **Cashless mode** from the former **Payments** sub-tab no longer exists as a separate switch. It is now the **Cashless** operating mode under [Operating mode](#betriebsart).

## Legal {/* #rechtliches */}

**Legal** is in the sidebar in the **Organization** group. There you find:

![Legal: contracts, ELSTER details, template for the shop](/img/screens/en/legal.png)

- **OpenEOS contracts and legal texts** – terms and conditions (AGB) with **annex 1 (service description and price list)**, data processing agreement (AVV), privacy policy and imprint in the current version with PDF. For the AGB and AVV it shows which version you accepted and when. Older versions remain available under their date. The texts are in German. Also the links to the **Subprocessors (AVV annex B)** and to the **Data Act** page (where your data is processed, export formats, switching provider).
- **Conditions of use of the Cloud-TSE (environmental protection concept)** – only when the Cloud-TSE is available: the conditions of the manufacturer of the Cloud-TSE that you follow when taking payments with the Cloud-TSE. Until the manufacturer provides them, a note is shown.
- **Details for the tax office notification (ELSTER)** – admins only: software, register serial number, tax number (also in the 13-digit ELSTER format), W-IdNr., the **business premises** (your organization's address and different venues, each with events and TSEs), the TSEs and the status of the mandate to submit – each with a copy button. What is still missing is listed at the top with a link to the settings. More under [Notification to the tax office](./integrationen/cloud-tse.md#mitteilung).
- **Tax office notification** – admins only: status of the notification to the tax office (mandate, legal form, data protection notices of the tax administration), preview of the details per business premises and the history with transfer ticket and transmission protocol. More under [The Tax office notification page](./integrationen/cloud-tse.md#kassenmeldung-seite).
- **Legal texts for your shop** – a template for the privacy notice in your shop and on the helper pages. Your organization's name, address and email are prefilled; you fill in the places marked yellow yourself. Admins confirm **I have reviewed the text and adapted it to our club.** and adopt it with **Use as privacy notice** into the [Legal information](#rechtliche-angaben).

You accept the current AGB and AVV at registration and with every paid booking. We announce changes in advance by e-mail and with a notice in the dashboard; from the effective date we ask admins to confirm the new versions once after signing in, see [Confirming new terms](./registrierung-login.md#neue-agb).

## Appearance and language

The menu under your name at the bottom left is quicker than the settings. It also holds **Personal settings** and **Sign out**:

- **Appearance:** **Light**, **Dark** or **System** (follows your device).
- **Language:** **Deutsch** or **English**.
