# ShipStation

Look up orders awaiting shipment, labels, tracking, rates, carriers, warehouses, inventory, products, batches, pickups and purchase orders in ShipStation, compare shipping rates, and, with full access, buy and void labels, hold, tag or cancel shipments, mark orders shipped and update stock. ShipStation offers no MCP server for account data, so this plugin uses one hosted by Flexkit at `https://flexkit.io/api/mcp/shipstation`, which calls the [ShipStation API v2](https://docs.shipstation.com/apis/openapi).

When you connect ShipStation:

- In ShipStation, go to Settings > Account > API Settings, choose **V2 API** under Select API Version, click Generate API Key and paste the key into the connect form. V1 keys don't work with this plugin. The ShipStation API needs the **Standard plan or above**; Free and Starter accounts can't use it. The account needs at least one ship-from location, which Flexkit uses to recognise the account when you reconnect with a new key.
- You choose an access level. **Read-only** lets the agent look things up and compare rates, never buy or change anything; Flexkit's server enforces it, because a ShipStation API key itself always has full access. **Full access** also lets it buy and void labels, create return labels, hold, restore, tag, split, merge or cancel shipments, record fulfillments, update stock, products, batches, manifests, pickups, purchase orders and suppliers. Changes follow your project's approval rules.
- Labels the agent buys are charged to your carrier balance or carrier account. Voiding a label asks the carrier for a refund, which can take days or be refused.
- The agent can't connect or disconnect carriers, add carrier funds, manage webhooks or change account settings.
- Connect it for yourself, or for the project: a project connection lets every member of the project and its automations use your ShipStation account.
- Flexkit stores the key encrypted and sends it only to ShipStation; the agent never sees it. To revoke access, delete the key under API Settings in ShipStation, then disconnect it in Flexkit.

The `shipstation-shipping` skill teaches the agent to find orders by their order number, check the shipment and its rate before buying a label, avoid buying the same label twice, and link ShipStation shipments back to the Flexkit orders they belong to.
