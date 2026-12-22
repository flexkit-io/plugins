---
name: humanless-inventory
description: Find existing Humanless test inboxes and SMS numbers, check when they expire, or count active identities in the connected account.
---

# Check available test identities

Use `list_identities` for the connected user's own account. Start with active identities. Set `include_ended` only for a history request. For totals, follow `next_cursor` until it is empty. If the tool is unavailable, report that limitation.

Group results by channel. Count an identity once even if it has several channels. Treat a null expiry as persistent. For expiring identities, include the time zone. Mask addresses and numbers unless the user needs a specific address for their own test.

Don't open messages, retrieve codes, create or delete identities, or send texts for an inventory request. Never include secrets in a report.
