---
sidebar_position: 10
title: Standorte
description: Produktionsstandorte für die gezielte Weiterleitung von Bestellungen an Küche, Bar oder Ausgabe.
---

# Standorte

**Produktionsstandorte** (kurz: Standorte) bestimmen, wohin Bestellungen weitergeleitet werden – etwa an **Küche**, **Bar** oder **Ausgabe**. So landet eine Bratwurst-Bestellung am Grill und ein Bier an der Theke. In Verbindung mit Druckern und Displays sorgen Standorte für reibungslose Abläufe im Hintergrund.

Du erreichst den Bereich über **Standorte** in der Seitenleiste (Gruppe **Veranstaltung**). Auch Standorte beziehen sich auf die aktive Veranstaltung.

![Produktionsstandorte](/img/screens/de/stations.png)

## Standort erstellen

1. Klicke auf **Standort erstellen**.
2. Vergib einen **Namen** (z. B. „Küche“, „Grill“, „Getränkeausgabe“), optional eine Beschreibung und eine **Farbe**.
3. Wähle bei Bedarf einen **Folge-Standort**: Dorthin werden fertige Artikel weitergeleitet, etwa von der Küche an die Ausgabe. **Keiner (letzter Standort)** heißt, hier endet der Weg.
4. Wähle den **Drucker**, auf dem die Bons dieses Standorts landen, oder **Kein Drucker**. Zur Auswahl stehen die Drucker, die du unter [Drucker](./drucker.md) übernommen hast.
5. Lass **Aktiv** an und klicke auf **Erstellen**.

![Standort erstellen](/img/screens/de/stations-dialog.png)

Welche Produkte zu einem Standort gehören, legst du nicht hier fest, sondern im Dialog der [Kategorie](./kategorien.md) oder des [Produkts](./produkte.md) im Feld **Standort**. Eine Angabe am Produkt geht der Kategorie vor. Die Liste zeigt je Standort **Folge-Standort**, **Drucker**, die zugeordneten **Kategorien** und den **Status**.

Löschst du einen Standort, verlieren Produkte und Kategorien ihre Zuordnung zu ihm.

## Zusammenspiel mit Druckern und Anzeigen

Jeder Standort kann einen [**Drucker**](./drucker.md#drucker-zuordnen) (für Küchen- oder Ausgabebons) haben und auf einer **Küchen- bzw. Thekenanzeige** erscheinen. Geht an der Kasse eine Bestellung ein, werden die Positionen automatisch an den jeweils zuständigen Standort weitergeleitet und dort gedruckt bzw. angezeigt.

:::info[Küchenanzeige oder Kundenanzeige]
Beachte den Unterschied zwischen zwei Arten von [Anzeigen](./anzeigen.md): Eine **Küchen- bzw. Thekenanzeige** zeigt die Bestellungen eines Standorts (Küche, Bar, Ausgabe) – genau darum geht es auf dieser Seite. Eine **Kundenanzeige** ist hingegen einer einzelnen Kasse zugeordnet und spiegelt deren Warenkorb für den Gast, unabhängig von Standorten.
:::

:::tip[Sinnvolle Aufteilung]
Bilde deine realen Ausgabestellen als Standorte ab. Eine klare Trennung von Speisen- und Getränkeausgabe beschleunigt die Abläufe spürbar.
:::
