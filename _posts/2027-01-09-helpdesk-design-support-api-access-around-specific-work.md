---
layout: post
title: "Helpdesk: Design Support API Access Around Specific Work"
date: 2027-01-09 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, API, Integration, Security, Privacy, Customer Support, Odoo, Odoo 20]
hub: services
description: "Set helpdesk API permissions for each integration task. Test customer boundaries, allowed updates and access removal before connecting production systems."
faqs:
  - q: "Should a helpdesk connector use an administrator's account?"
    a: "Prefer a dedicated integration identity with the permissions its defined work requires. Test both allowed operations and attempts that should fail, including access to another customer's records."
  - q: "Does a successful API call prove that permissions are appropriate?"
    a: "It proves that particular request was allowed. It does not establish whether unrelated records, exports, attachments or destructive methods are also accessible. Negative tests are necessary."
  - q: "Does every Odoo subscription include the external API?"
    a: "Odoo's JSON-2 documentation states that external API access is available on Custom plans rather than One App Free or Standard. Confirm the current commercial terms and deployed models before implementation."
---

**Short answer:** Define a support connector by the records it may read, the fields it may change and the actions it may initiate. Give it a separate identity and test those boundaries. Connecting successfully with broad credentials is not sufficient evidence that a customer-facing integration has appropriate access.

## What work is the connection actually responsible for?

A customer portal might need to display ticket status and submit a reply. A reporting service might need aggregate queue figures. A warranty checker might need a product reference and an eligibility result. These jobs do not require identical access.

Write an operation list before creating credentials. For each operation, identify the initiating user or system, permitted customer scope, required information and intended result. Include any attachment downloads or searches that happen behind the visible screen.

This is an integration design guide. It does not claim that every helpdesk provides the same endpoint permissions or that hiding a button changes server-side authorisation.

## What does the Odoo API documentation establish?

Odoo's [external JSON-2 API reference](https://www.odoo.com/documentation/20.0/developer/reference/external_api.html) describes API-key authentication, database-specific models and methods, and enforcement of the user's access rights, record rules and field access. It recommends dedicated bot users for sustained automated integrations. The same reference identifies Custom-plan availability.

Those are useful implementation boundaries. They do not establish that a particular connector's user has been configured correctly. Review the actual database and methods with the responsible implementer rather than copying an account that worked during a demonstration.

## How would an overpowered portal connection fail?

In an illustrative example, a portal displays a customer's own support requests. Its connector was originally built with an administrator's credentials. The interface filters tickets by customer, but a modified request asks the connector for another ticket identifier.

The ordinary screen appears correct. The security question is whether the server independently rejects the request. A filter in the browser is not evidence that the integration identity cannot retrieve the other record.

The reviewer should also check attachments and messages. A ticket title might be harmless while a downloaded invoice, diagnostic bundle or internal note contains information that the portal user should never receive.

## Which permission decisions should be recorded?

Keep a compact permission contract alongside the connector's operational ownership:

| Operation | Expected boundary | Evidence to collect |
| --- | --- | --- |
| Read ticket status | Intended customer and allowed fields | Correct result and rejected unrelated identifier |
| Submit customer reply | Existing authorised conversation | Correct author, audience and destination |
| Download attachment | Attachment the user may retrieve | Rejected internal or unrelated file |
| Update contact details | Explicitly approved fields | Protected commercial fields remain unchanged |
| Close or refund a case | Separate authority where required | Unauthorised action rejected |

Avoid granting every method on a model simply because one search call is needed. The implementer must determine which controls the actual platform supports and document any boundary enforced by a separate service.

## How should credentials be managed operationally?

Assign a named owner for each integration identity. Record what uses it and how the connection will be disabled if access is no longer needed. Keep secrets in the intended secure storage, not in ticket attachments or public troubleshooting examples.

Plan rotation as a service change. A new credential being created does not establish that every running worker has adopted it. Verify the transition, then remove the old access through the approved process. Preserve useful operational logs without recording reusable credentials or unnecessary customer payloads.

Separate environments as well. A test connector should not quietly retain access to production because it was convenient during setup. Use fictional customer data for the boundary checks wherever practical.

## What should happen when access is refused?

Do not respond to every permission error by widening the account's role. First establish whether the attempted work belongs in the connector's purpose. A reporting job trying to modify a ticket may indicate the wrong code path, not a missing privilege.

For legitimate work, inspect the relevant identity, record ownership and operation. Make the smallest justified configuration change and repeat the negative tests. Record the reason so a future maintainer can distinguish deliberate authority from a temporary workaround.

## What constitutes acceptance?

Demonstrate allowed reads and updates, rejected customer boundaries, restricted attachments, an expired or revoked credential and a connector identity with no interactive administrator role. Include background jobs, not just a manual request from a developer's laptop.

The support owner should be able to explain what the connector can do, who is accountable for it and how to stop it. The technical evidence should show that the implemented permissions match that explanation. An integration is easier to maintain when its authority has a specific purpose.

*Official API scope reviewed on 13 December 2026. The portal case and test plan are illustrative; no customer system, credentials or live permissions were tested.*
