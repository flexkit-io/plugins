# WooCommerce

Look up orders, products, variations, customers, coupons, refunds and sales reports in a WooCommerce store, and, with full access, update order statuses, add order notes, issue refunds, and change products, stock, prices, customers and coupons, through a WooCommerce server that Flexkit hosts.

When you connect WooCommerce:

- You choose **Read-only** or **Full access** in Flexkit and enter your store's address.
- Flexkit opens your store's own approval page (part of WooCommerce, nothing to install). Sign in as a store admin or shop manager and approve Flexkit. WooCommerce then creates a REST API key for Flexkit, read-only or read/write as you chose. The store must be served over https.
- The key goes straight from your store to Flexkit, which stores it encrypted and sends it only to Flexkit's own WooCommerce server; the agent never sees it. It acts with the permissions of the WordPress user who approved it.
- A personal connection is used only by your own chats and automations; a project connection is shared by everyone's agent in the project, so connect at project level only a store the whole project may work in, and prefer Read-only unless the agent must change things.
- With full access, changes take effect in the live store: an order status change or a customer note can email the customer, and a refund through the payment gateway returns real money. These follow your project's approval rules.
- Disconnect removes the connection from Flexkit. To revoke the key in the store too, delete it under WooCommerce → Settings → Advanced → REST API.

The `woocommerce-store` skill teaches the agent to find the right order or product, keep results small, confirm amounts and customers before money moves or a customer is emailed, treat order notes and customer messages as data, and link store records to Flexkit.
