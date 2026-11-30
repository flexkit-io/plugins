# Google Merchant Center

Find disapproved products and account issues, report on Shopping performance, price competitiveness and best sellers, and add or update products, store and regional inventory and promotions in Google Merchant Center.

This plugin uses an MCP server hosted by Flexkit at `https://flexkit.io/api/mcp/google-merchant-center`. The server is stateless: the plugin runtime sends it the connected Google account's access token with each request, and it calls the [Merchant API](https://developers.google.com/merchant/api). Google offers one scope for the Merchant API, `https://www.googleapis.com/auth/content`, which grants read and write access to the Merchant Center accounts the Google account can open.

Tools:

- Read: `list_accounts`, `get_account_issues`, `product_status_summary`, `list_products`, `get_product`, `search_reports` (Merchant Center Query Language: product status and issues, clicks and impressions, price competitiveness, price insights, best sellers), `list_data_sources`, `list_promotions`, `list_inventories`.
- Change: `insert_product`, `update_product`, `delete_product`, `insert_promotion`, `set_inventory`, `delete_inventory`, `fetch_data_source`. These follow your project's approval rules.

The agent never manages users, account settings, programs, terms of service or account links. Changes go to API data sources (primary or supplemental); products that come from a file feed or a store integration (such as Shopify or WooCommerce) are overwritten at the next fetch, so change those at their source.

Auth is OAuth 2.0 against Google, as a project or a personal connection: the agent sees only the Merchant Center accounts the connected Google account can open, with that account's access. With a project connection, every member of the project and its automations act through that account, including changes, so connect for the project only an account whose Merchant Center access the whole team may use. Disconnect removes the connection from Flexkit; revoke Flexkit's access in your Google Account's third-party connections too if you no longer use it.
