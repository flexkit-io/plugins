---
name: shipstation-shipping
description: Look up and act on shipping in a connected ShipStation account — orders awaiting shipment, labels, tracking, rates, carriers, warehouses, inventory, products, batches, pickups and purchase orders. Use whenever the user asks what still has to ship, where a package is, what shipping costs, or wants to buy or void a label, hold or tag an order, mark it shipped or update stock.
---

# Working with ShipStation

The ShipStation tools act on one connected ShipStation account through the ShipStation API v2. Use `get` to read, `quote` for rates and delivery estimates, and `write` (full-access connections only) for changes. If `write` is missing, the connection is Read-only: say so and suggest reconnecting with Full access.

## Finding orders

- In API v2 an order waiting to ship is a **shipment**. `shipment_status` is `pending` (awaiting shipment), `processing`, `label_purchased` (shipped) or `cancelled`.
- Customers and stores know an order by its **shipment_number** (the order number). Search with `shipments` and `shipment_number`, `ship_to_name` or `item_keyword` before asking the user for an ID. IDs look like `se-123456`.
- Keep pages small (`page_size` 25 or less), filter by status and dates, and summarise: counts by status, oldest unshipped orders, anything on hold. Offer an export rather than pasting long lists.
- Labels and tracking: `labels` with `shipment_id` lists a shipment's labels with their `label_status` (`completed`, `processing`, `error` or `voided`) and tracking numbers; `labels/{label_id}/track` gives the carrier's tracking events for a label.

## Rates

Use `quote` with `rates` and the shipment's ID, or `rates/estimate` for a quick estimate without a shipment (rating a new shipment saves it, so it is a `write`), and compare carrier, service, delivery days and total cost including surcharges. Say the currency and that rates can change until a label is bought.

## Before buying, voiding or changing anything

Buying a label charges the account's carrier balance or carrier account. Voiding asks the carrier for a refund, which may take days or be refused. Recording a fulfillment marks the order shipped in the sales channel and can email the customer.

1. **Read first:** get the shipment, check its status, ship-to address, items, weight, dimensions and selected service, and check it has no live label yet: its `shipment_status` is not `label_purchased`, and `labels` with its `shipment_id` shows no label that isn't `voided`.
2. **State exactly what will happen:** the order number, the carrier and service, the cost from a fresh quote, and the ship date. For several orders, list them all with the total cost and go ahead only after the user agrees.
3. **Never buy twice:** if a label already exists, don't buy another unless the user asks to replace it (then void the old one). If a call fails or times out, check for a new label before you retry.
4. **Never guess** weights, dimensions, addresses, carriers or services. Use what ShipStation and the Flexkit records say, and ask when they disagree or are missing.
5. For a customer notification (fulfillments with `notify_customer`), say that the customer will get an email.

Updating a shipment (`PUT shipments/{id}`) replaces it: send the whole shipment from `get` with your changes. Stock updates (`inventory`) use `adjust` to set the on-hand quantity, `increment` or `decrement` to change it; state the before and after quantities.

## Linking Flexkit and ShipStation

When a shipment belongs to a Flexkit order or customer, match it by order number (shipment_number), external_shipment_id or the customer's email, say how you matched, and include the Flexkit links when you have them. If the project's schema has fields for tracking numbers, carriers or shipping status, offer to save them on the order afterwards; that change follows the project's own approval rules.
