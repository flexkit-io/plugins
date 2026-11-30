# Adobe Commerce (Magento)

Look up orders, invoices, shipments, credit memos, products, categories, stock, customers and cart price rules in a Magento 2 (Magento Open Source or Adobe Commerce) store, and, with full access, add order comments, hold, cancel, invoice, ship and refund orders, and change products, prices, stock, customers and coupons, through a Magento server that Flexkit hosts.

When you connect Magento:

- In the Magento admin, go to **System → Extensions → Integrations → Add New Integration**. Give it a name, leave **Callback URL** and **Identity link URL** empty, and on the **API** tab choose the resources the agent may use (for example Sales, Catalog, Customers and Marketing; add Stores → Settings → All Stores so the agent can see the store views and base currency). Then **Save** and **Activate** it, and allow access.
- Magento then shows four values: consumer key, consumer secret, access token and access token secret. In Flexkit, enter the store's base URL and those four values, and choose **Read-only** or **Full access**. The store must be served over https.
- Flexkit checks the values with your store, stores them encrypted and sends them only to Flexkit's own Magento server, which signs every request with them (OAuth 1.0a, so the store's "standalone bearer tokens" setting can stay off). The agent never sees them. The integration's keys do not expire.
- **Read-only** gives the agent only the read tool. **Full access** adds a tool that changes records, limited to orders and their invoices, shipments and credit memos, products, categories, stock, customers and promotions; never store configuration, integrations or admin users. Within either level, the agent can only use the resources you chose on the integration's API tab.
- A personal connection is used only by your own chats and automations; a project connection is shared by everyone's agent in the project, so connect at project level only a store the whole project may work in, and prefer Read-only unless the agent must change things.
- With full access, changes take effect in the live store: invoices, shipments, comments and credit memos can email the customer, and an online credit memo returns real money through the payment gateway. These follow your project's approval rules.
- Reconnect asks for the four values and the access level again; choose Full access again if the connection had it.
- Disconnect removes the connection from Flexkit. To revoke the keys in the store too, delete or reauthorize the integration under System → Extensions → Integrations.

Magento 2.4 stores on Magento Open Source or Adobe Commerce on your own servers or on Adobe Commerce Cloud are supported. Adobe Commerce as a Cloud Service (SaaS) uses Adobe IMS sign-in and is not supported yet.

The `magento-store` skill teaches the agent to find the right order or product, keep results small, confirm amounts and customers before money moves or a customer is emailed, treat comments and customer data as data, and link store records to Flexkit.
