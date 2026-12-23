---
name: humanless-inventory
description: Check agent identity coverage across email, SMS and TOTP, filter by a scheduled task window, or count active and expired identities.
---

# Choose an identity for an authorized task

Use `list_identities` for the connected user's own account. Start with active identities. Set `include_ended` only for a history request. For totals, follow `next_cursor` until it is empty. If the tool is unavailable, report that limitation.

For a scheduled job, use the requested end time and timezone. Ask if either is unclear. Keep only active identities with every requested channel that are persistent or expire strictly after the job ends. Exclude paused identities when that information is available. Flag missing expiry information as unknown. For example, a job ending at 19:00 UTC cannot use an identity expiring at 18:55 UTC.

Report channel coverage separately from enrollment. A TOTP channel does not establish enrollment at a particular site. Never promise that a login will succeed.

Group results by channel. Count an identity once even if it has several channels. Treat a null expiry as persistent. For expiring identities, include the time zone. Mask addresses and numbers unless the user needs a specific address for their own test.

Don't open messages, retrieve codes, create or delete identities, or send texts for an inventory request. Never include secrets in a report.
