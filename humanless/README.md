# Humanless

Connect your personal [Humanless account](https://usehumanless.com/docs/mcp) with OAuth. Ask “Which test inboxes expire today?” or “How many active SMS numbers do I have?”

The inventory skill uses `list_identities`. The connection requests `identities:read` and `offline_access` for refresh. Read access can also expose verification messages, so keep the connection personal. The skill only needs identity metadata. It doesn't send messages.

Humanless maintains the [remote MCP server](https://api.usehumanless.com/mcp). This package was written for Flexkit by Humanless and uses the Humanless logo. See [LICENSE](LICENSE).
