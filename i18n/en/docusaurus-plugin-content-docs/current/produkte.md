---
sidebar_position: 6
title: Products
description: Create products, set prices, add icons, and import via CSV or from a menu.
---

# Products

Under **Products** you manage the range of items for your active event — everything that is sold at the till. Every product requires at least a name and a price, and can be assigned to a category.

:::warning[Active event required]
Products always belong to an event. If none is active, the notice "No active event" appears. Activate an [event](./veranstaltungen.md) first.
:::

![Products overview](/img/screens/en/products.png)

## Creating a product {/* #produkt-erstellen */}

1. Click **Create product** (plus icon) at the top right.
2. Fill in the fields:
   - **Name** (required)
   - **Category** (required) — assign the product to a [category](./kategorien.md); the plus next to it creates a new one right away
   - **Description** — optional additional text (e.g. "Freshly tapped")
   - **Price** (required)
   - **VAT** — the rates of your [organization's country](./betriebsarten.md#land): standard rate, reduced rates for food and drinks (Germany 19% and 7%, Austria 20% and 10%, Switzerland 8.1% and 2.6%) or **0% (not taxable)**, e.g. for donations or membership fees. Countries without stored rates only get 0%. If your organization does not charge VAT (**No VAT** switch), there is only **0% (tax-exempt, small business)**.
   - **Station** — leave empty to use the [station](./standorte.md) of the category
   - **Deposit type** — optional, see [Deposits](./pfand.md)
3. Optional: choose a **product icon** or upload an **image** (see [Icons and images](#icons)).
4. Optional: use **Add Group** to add option groups (e.g. "Side dish" with selectable options) — as **Single choice**, **Multiple choice** or **Ingredients list**.
5. Optional: switch on **Favorite** so the product sits at the top of the till (see [Favorites](#favoriten)). **Active** and **Available** are on by default; for **Track inventory** see [Stock tracking](#stock-tracking).
6. Click **Create**.

![Create product](/img/screens/en/products-dialog.png)

## Product list

The table shows the **Name**, **Category**, **Price**, **Stock**, and **Status** (*Available*, *Unavailable*, *Out of stock* or *Inactive*) for each product. Use the icons at the end of each row to **edit** a product, **adjust its stock** (only with stock tracking) or **delete** it. The **star** in the row makes a product a favorite or removes it again.

At the top right above the list there are the icons **Edit categories** (see [Categories](./kategorien.md)), **Take over from event** (see [below](#aus-veranstaltung)), **Import** (see [Importing products](#importing-products)), **Export as CSV** (see [below](#csv-export)) and **Create product**. The label shows when you hover over an icon. Above the page you switch between the **Products** and **Categories** tabs.

## Favorites {/* #favoriten */}

Mark what sells most as a **Favorite** — with the star in the product list or the **Favorite** switch in the product dialog. At the top of the till a **Favorites** category then appears with exactly these products; it is selected when the till is first opened. That way beer, bratwurst and fries are one tap away, whatever category they are in.

Without any favorites the category is not shown and the till starts with the first category. Favorites apply to all tills of the event.

## Icons and images {/* #icons */}

At the till every product has a small picture on its tile. There are two ways to set it:

- **Choose product icon** — opens the picker with colored product pictures: beer, shandy, wine and spritzers, soft drinks as glass or bottle, sausage, steak, burgers, fries, crêpes and more. Without a search they are grouped into drinks and food; the search finds them by English or German terms, for example "beer", "bratwurst" or "Pommes".
- **Upload image** — a photo of the product. It fills the icon area.

If the [assistant](./assistent.md) is switched on, there is also a **Suggest** button next to the icon field: enter the name first, then OpenEOS shows up to three matching product icons to tap. While it is off, a short line below the icon field points to the suggestions; admins switch it on there with **Turn on**.

![Icon suggestion in the product form](/img/screens/en/product-icon-suggestion.png)

If a product has both, the till shows the product icon. If it has neither, it uses the icon of its [category](./kategorien.md) — for coffee or cake, say, which have no product picture of their own. Products that still carry an icon from the previous version are shown with the matching product picture (beer as a glass of lager, bratwurst as a grilled sausage in a roll) or, if there is none, with the category icon.

![Product icon picker](/img/screens/en/products-icon-picker.png)

For the second line of the tile the till uses the first line of the **description** — write "0.5 l" or "in a bun" there, for example.

## Stock tracking

The **Stock** column shows how many units of a product the system considers still available. This lets till staff spot early when a product is running low.

How stock tracking works:

- **Switching it on.** In the product dialog switch on **Track inventory** and enter the **Stock quantity** and **Unit** (e.g. pcs).
- **Sales reduce stock.** When a product is sold at the till, its stock automatically decreases by the quantity sold.
- **Adjust stock.** The icon in the row books deliveries or corrections: enter the **Adjustment Amount** and a **Reason**, then **Add** or **Subtract**.
- **No stock (`-`).** If the column shows a dash, **Track inventory** is off — the product stays sellable regardless of quantity. This makes sense for items without a meaningful unit count (e.g. freshly prepared food).
- **Status.** *Available* means the product is offered at the till. If you switch **Available** off, it shows as *Unavailable*; once the tracked stock is used up, as *Out of stock*.

### Connection with stocktaking

You record the opening stock and any later corrections in the **[Inventory](./inventur.md)** module:

1. **Record opening stock** – create a stocktake before the event and enter the available quantities per product. The stocktake includes all products with **Track inventory**; once completed, the counted value appears in the **Stock** column.
2. **During operations** – while sales are being made, OpenEOS subtracts the sold quantities from the stock. You always see the calculated remaining stock.
3. **Closing stocktake** – after the event, record the stock that is actually left. The difference between expected and counted stock helps you understand **consumption and shrinkage**.

:::tip[Use stock tracking selectively]
Track stock primarily for products where the unit count matters (e.g. crates of drinks, deposit cups). For freely prepared food simply leave **Track inventory** off.
:::

## Importing products

Instead of creating each product individually, the **Import** icon opens the **Import products** dialog. It has two tabs: **Menu** (photos, PDF or text, see [below](#importing-from-a-menu)) and **CSV**. If the [assistant](./assistent.md) is off, the **Menu** tab instead explains what the import does, and admins switch the assistant on there with **Turn on**. If no assistant is set up on the server, there is only the **CSV** tab.

In the **CSV** tab:

1. Under **CSV file or text**, pick a file (**Choose file**) or paste the content directly. **Download template** gives you a sample file with the right columns; **Column reference** explains them (`category`, `name` and `price` are required).
2. Under **Duplicate handling** choose what happens with products that already exist: **Skip**, **Update** or **Always create new**.
3. Click **Preview**. The table shows per row whether it will be created, updated, skipped or has an error, and which categories and deposit types will be created.
4. Click **Run import**.

The `taxRate` column (VAT rate in percent) is optional; only rates your organization may use are accepted. With **Update**, an empty `icon` column keeps the existing icon or photo.

## Exporting as CSV {/* #csv-export */}

The **Export as CSV** icon downloads all products of the active event as a file for Excel (semicolon, decimal comma). It has exactly the import format: change prices in Excel and read the file back in with **Update**. Option groups with surcharges and preselection are included; photos, stations, favorites and the nesting of subcategories are not part of the file.

## Taking products over from an event {/* #aus-veranstaltung */}

**Take over from event** brings products from another event of your organization into the active one. You only need the **Products** permission – the **Events** permission is not required. Duplicating a whole event or taking over a template when creating one still needs the **Events** permission (see [Events](./veranstaltungen.md)).

![Take over from event](/img/screens/en/products-copy-from.png)

1. Choose the **event**.
2. Select categories or individual products; everything is selected at first.
3. Click **Take over products**. Afterwards you see how many products were taken over and how many were skipped.

Categories with the same name (on the same level) are merged, and so are [stations](./standorte.md). A product that already exists in the category is skipped – unless you choose **Take over duplicates anyway**. Stock is not taken over. When creating an event, this happens [automatically](./veranstaltungen.md#uebernehmen).

## Importing from a menu

If you already have your menu – as a poster, flyer or PDF – you do not have to type it in. In the **Menu** tab, OpenEOS reads it and turns it into a suggestion for categories and products that you review and then create in one step. This feature is part of the [assistant](./assistent.md); an admin switches it on with one click. While it is off, the product list shows *Import a menu? With the assistant features, a photo, PDF or text becomes a suggestion for categories and products.* – admins tap **Turn on**, other members ask an admin (see [Switching it on](./assistent.md#switching-it-on)).

:::info[Suggestions can contain mistakes]
The suggestion is a draft. Price, tax rate or category can be off – check the table before creating. Nothing is created that you have not selected.
:::

### Step by step

1. On the products page, click **Import** and choose the **Menu** tab. The import applies to the active event.
2. Choose where the menu comes from:
   - **Photos or PDF** – drag the files into the field or choose them. Up to **6 images** (JPG, PNG, WebP) or **one PDF**, at most 10 MB each. A PDF can only be uploaded on its own, not mixed with images.
   - **Text** – paste the menu as text, just as it is written, for example from a spreadsheet or an e-mail. Headings become categories, "0.3 l 3.00 / 0.5 l 4.00" becomes variants, "plus 2 € deposit" becomes the deposit hint.

   ![Uploading a menu](/img/screens/en/products-menu-import-upload.png)

3. Click **Read menu**. Reading usually takes less than a minute; you can leave the dialog open or discard with **Cancel**.
4. Review the **preview** – a table with all recognized products:

   ![Preview of the menu import](/img/screens/en/products-menu-import-preview.png)

   - **Include** – the checkbox at the start of the row. Only checked rows are created; the column header selects or deselects all.
   - **Name** – editable. A colored dot next to it means the assistant was unsure about price or category (*Unsure about price or category* or *Guessed – please check carefully*); hover over it.
   - **Category** – the selection shows the event's existing [categories](./kategorien.md) and the newly recognized ones marked **new**. New categories are created along with the products.
   - **Price (€)** and **VAT** – as recognized on the menu, with a suggested tax rate. If your organization has **No VAT** set, all rows are at 0 %.
   - **Deposit** – if the menu mentioned a deposit ("+ 2 € deposit"), the row shows *On the menu: 2.00 € deposit*. Choose the matching [deposit type](./pfand.md); if there is none yet, create it first.
   - **Variants** – sizes like 0.3 l and 0.5 l are combined into **one** product with variants, each with a name and a **surcharge** on the base price. You can add or remove variants; they end up as an option group on the product.
   - **Icon** – a product icon is usually suggested already; next to it are up to three alternatives to tap. **Choose product icon** opens the full picker.
   - **already exists** – if the event already has a product with this name, the row gets this badge and a choice of **Update** (writes price, tax rate, variants and icon into the existing product) or **Create new**.

   If a row is missing something essential (*Name missing*, *Price unreadable*, *Category missing*), it is shown in red on the row; fill it in or uncheck the row. Above the table, **Notes** lists things the assistant noticed, such as an unreadable price.
5. Click **Create N products** (or **Create …, update …**). The products then appear in the list and a message sums up how many products and categories were created.

Stock, favorites and descriptions are edited afterwards in the product as usual. The footer of the dialog shows how many imports you have left today – five per day by default, see [Daily quota](./assistent.md#daily-quota).

### Tips for good photos

- **One page per photo**, straight from above, without fingers or reflections. Six individual photos are better than one photo of the whole board.
- **Sharp and bright** – when in doubt, look at the photo: if you can read the prices, so can the assistant.
- **Get close** – the menu should fill the picture, not the table around it.
- **Handwriting and chalkboards** work if they are legible; with scrawly writing, check the marked rows more carefully.
- If you have the menu as a file (Word, Excel, PDF), use the **PDF** or copy the **text** – that is more accurate than a photo of the screen.

