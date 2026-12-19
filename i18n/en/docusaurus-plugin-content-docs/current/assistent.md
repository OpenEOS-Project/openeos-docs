---
sidebar_position: 17
title: Assistant
description: Import a menu and get icon suggestions – what the assistant does, how to switch it on and what happens to your data.
---

# Assistant

The **assistant** takes work off your hands when you set up an event. It is switched off per organization until an admin turns it on, and afterwards it only appears where it helps: with products.

## What the assistant can do

- **Import a menu** – Upload photos or a PDF of your menu, or paste it as text. The result is a suggestion for categories and products with price, VAT, deposit, size variants and icon, which you review and adjust in a table before anything is created. Step by step under [Products → Importing from a menu](./produkte.md#importing-from-a-menu).
- **Icon suggestions** – In the product form there is a **Suggest** button next to the icon field. It proposes up to three [product icons](./produkte.md#icons) that match the product name; one tap applies it. During a menu import every row gets such suggestions automatically.

That is all the assistant does. It does not order, does not take payments and changes nothing you have not confirmed in a preview first.

If you want to connect an agent of your own such as Claude or Cursor to OpenEOS, see [Connecting AI agents](./ki-agenten.md) – that works through an API token and is independent of the assistant.

:::info[Suggestions can contain mistakes]
Prices, tax rates or categories can be off – especially with hard-to-read photos. Check the preview before creating products. Rows the assistant is unsure about are marked in the preview.
:::

### “AI-generated suggestion” label

Everything the assistant generates with the language model carries the label **AI-generated suggestion** until you apply it – at the top of the menu import preview, and next to the icon suggestions in the product form as soon as one of them comes from the language model. Suggestions OpenEOS finds in the icon index without a language model are not labelled. This is what the EU AI Act (Art. 50) requires from 2 December 2026.

Nothing is applied on its own: products are only created when you tap **Create … products** in the preview, and an icon only when you pick it and save. Created products carry no label – from then on they are your data, and you are responsible for them.

## Switching it on

The assistant is off until an admin switches it on. That takes one click right where you need it – or in the settings:

- **Products page:** above the product list (also in the empty list) you see "Import a menu? With the assistant features, a photo, PDF or text becomes a suggestion for categories and products." with the button **Turn on**.
- **Import:** the **Import** window shows the **Menu** tab even while the assistant is off. It briefly explains what the import does and offers **Turn on**; afterwards you can read in photos, a PDF or text right away.
- **Product form:** below the icon field a short line points to the icon suggestions, also with **Turn on**.
- **Settings:** under **Settings → Organization → Assistant** you switch **Assistant features** on or off again.

Next to every **Turn on** one sentence says that the content (menus, product names) is sent to the provider of the language model, with a link to the privacy policy (see [Privacy](#privacy)). Only **admins** of the organization can switch it on or off; every change is recorded in the audit log, wherever you trigger it. Other members see "Ask an admin of your organization to turn on the assistant features." instead of the button.

Once the assistant is on, everyone who may edit products sees the **Menu** tab (next to **CSV**) in the **Import** window and the **Suggest** button in the product form; the hints for switching it on disappear. If no provider is configured on the server (see below), they do not appear at all.

![Settings – assistant with daily quota](/img/screens/en/settings-assistant.png)

:::note["Not set up"]
If the settings show **Not set up** instead of the switch, no provider for the assistant is configured on this server. On [app.openeos.de](https://app.openeos.de) this is taken care of; if you host OpenEOS yourself, follow [Setting up the assistant](./selbst-betreiben/assistent.md).
:::

## Daily quota

To keep the assistant affordable for everyone there is a quota per organization and calendar day:

| Feature | Default per day |
|---|---|
| Menu imports | 5 |
| Icon suggestions | 500 |

How much is left today is shown in the **Daily quota** section of the settings ("4 of 5 imports left today") and – during an import – in the footer of the dialog ("3 imports left today"). The counter resets at midnight (German time). An import that fails does not count. Most icon suggestions are answered without contacting the provider and do not count at all.

If you host OpenEOS yourself, you set the limits.

## Privacy

For these features the uploaded content – menus as photo, PDF or text, and product names – is sent to the provider of the language model and processed there. On [app.openeos.de](https://app.openeos.de) this is the **IONOS AI Model Hub** of IONOS SE: the language model runs in an IONOS data center in Berlin, and the data does not leave Germany. The **Assistant** card in the settings links to the privacy policy for this. The following applies:

- Only what the feature needs is sent: the menu or the product names. No orders, no revenue, no member data.
- According to IONOS, the content is held in memory only while it is being processed. It is neither logged nor stored and is **not used for training** models.
- On the OpenEOS server, uploaded files are kept only until you apply or discard the suggestion – after **24 hours** at the latest they are deleted. The suggestion itself (the recognized list) stays for 30 days in case you need it again. The files are not publicly reachable.

The details are in the [privacy policy](https://openeos.de/en/datenschutz). On a self-hosted server the operator chooses the provider ([Setting up the assistant](./selbst-betreiben/assistent.md)); its terms then apply. If you prefer not to use the assistant, simply leave it switched off – everything else in OpenEOS works as before.
