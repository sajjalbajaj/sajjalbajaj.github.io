---
layout: post
title: "Helpdesk Promise Ledger: Find the Overdue Commitment"
date: 2027-02-28 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Customer Service, Activities, Team Communication, Operations, Odoo, Odoo 20]
hub: services
description: "Track separate promises inside a support case. Use a worked commitment ledger to find overdue updates even when the ticket meets its first-response target."
faqs:
  - q: "Does meeting the first-response target mean every customer promise was met?"
    a: "No. A callback, investigation update or agreed next step can have its own commitment and owner. Review those obligations separately from the ticket's initial response measurement."
  - q: "Should a changed promise replace the original deadline silently?"
    a: "Preserve the original commitment, the authorised change and the customer communication. A new internal date does not establish that the customer received or accepted a changed expectation."
  - q: "Is the commitment ledger a standard Odoo Helpdesk feature?"
    a: "This is a proposed operating worksheet, not a native-feature claim. Map it to supported fields, activities or an appropriately reviewed extension in the selected system."
---

**Short answer:** Track each material promise in a support case as a separate obligation with an owner, due point and completion evidence. A ticket can meet its first-response target while an agreed callback remains overdue. Preserve changed commitments rather than moving the deadline until the case appears healthy.

## Why can a well-managed ticket still disappoint the customer?

Consider a fictional equipment-support case. The customer receives an initial reply promptly. The agent promises a technical update by 11:00, while another colleague agrees to call at 14:00. The technical note arrives internally, but nobody sends the update. The callback also remains unassigned.

A dashboard showing first-response compliance does not reveal either gap. Nor does the technical note establish that the customer received the promised explanation. The case contains several obligations that a single status cannot express clearly.

This guide provides a commitment ledger for that problem. It is separate from [checking the ERP action behind a support promise](/blog/2027/01/10/helpdesk-confirm-the-erp-action-behind-a-support-promise/), which addresses fulfilment records such as returns and refunds.

## What counts as a promise worth recording?

Capture a commitment that changes what the customer expects or what another team must do. Examples include an update by an agreed time, a callback, a document to be provided or a decision the organisation has agreed to obtain.

Keep requests, proposals and promises distinct. “Could someone call tomorrow?” is a customer request until the responsible team accepts it. “We will call tomorrow afternoon” is a commitment that needs an accountable route.

Use the customer's relevant time context. “Friday” can become ambiguous across regions, while a named time without a date is difficult to interpret when the case spans several days. Record the agreed meaning without inventing a contractual service level.

## How does the worked ledger expose the missing work?

The following rows are fictional. The review takes place at 15:00 in the agreed local time on the same day.

| Reference | Supported commitment | Owner | Due | Evidence at review | Result |
| --- | --- | --- | --- | --- | --- |
| P1 | Send an investigation update | Case agent | 11:00 | Internal technical note only | Customer update overdue |
| P2 | Call the customer's site contact | Service coordinator | 14:00 | No call outcome or assigned substitute | Callback overdue |
| P3 | Provide the revised collection options | Logistics liaison | 16:00 | Draft options under review | Open, not yet overdue |

The ledger does not assume that an absent call note proves no call occurred. It identifies the evidence gap the owner must resolve. The immediate action is to establish the outcome and communicate appropriately, rather than silently mark the promise fulfilled.

P3 should not be escalated as a missed commitment merely because other work is late. Its current deadline and evidence describe a different position.

## Which fields make the worksheet reusable?

Copy these fields into an authorised case note or another supported record:

| Field | Entry |
| --- | --- |
| Case and commitment reference | ______ |
| Customer-facing wording or controlled message reference | ______ |
| Responsible owner and substitute route | ______ |
| Due date, time and relevant time zone | ______ |
| Required completion evidence | ______ |
| Actual outcome and supporting reference | ______ |
| Change reason, authority and customer update | ______ |
| Next unresolved action | ______ |

Keep the entry proportionate. A routine acknowledgement does not require an elaborate new workflow. The aim is to make material outstanding promises visible, especially where several people contribute to one case.

## What should happen when the promise changes?

Suppose the investigation requires a supplier response and the 11:00 update cannot contain a final diagnosis. The agent can still provide a truthful progress update through the agreed route. A commitment to update is different from a commitment to have solved the problem.

If the timing itself changes, preserve why, who authorised the change and what was communicated. A newly saved deadline should not erase the fact that an earlier commitment was missed.

Do not make the customer infer the change from a portal status. Verify the communication required by the actual process. Delivery of a notice and customer agreement are also different evidence where agreement matters.

## How does closure interact with the ledger?

Odoo's [ticket-closing documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/advanced/close_tickets.html) describes closure through configured folded stages and automatic closure rules. It distinguishes permanent stage configuration from temporarily folding a Kanban column.

Those mechanisms do not establish that every separately recorded promise has been reconciled. If a case can close while follow-up remains elsewhere, define the receiving owner and record. Otherwise a closed ticket may hide the unresolved callback.

This ledger is a proposed design. Confirm the selected system's available activities, permissions and reporting before implementing it as fields or automation.

## What should an acceptance exercise demonstrate?

Use fictional cases with several promises, one missed update, a changed deadline and work handed to another team. Ask a reviewer to identify what is due without reconstructing the entire message thread.

Inspect the supporting evidence for a completed promise and the next action for an uncertain one. The useful outcome is a case whose remaining obligations can be explained clearly, even when its main technical issue has already been resolved.

*Official Helpdesk source reviewed on 15 December 2026. The ledger and outcomes are fictional examples; no customer case or communication was changed.*
