---
layout: post
title: "CRM Email Sync: Define What Must Reach the Customer Record"
date: 2026-12-22 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Sales", "Customer Management", "Sales Management", "Best Practices", "ERP Implementation"]
hub: sales
description: "Define what CRM email sync must preserve across inboxes and customer records. Test messages, replies, attachments and visibility before promising history."
faqs:
  - q: "Does an email attached to CRM prove full two-way mailbox sync?"
    a: "No. Record communication, personal mailbox synchronisation and folder or deletion behaviour are different capabilities. Define and test the scope actually required."
  - q: "Should every employee email be copied into CRM?"
    a: "No. Agree which business communications belong on customer records, who may see them and what exclusions apply. Broad copying can mix private or unrelated material into shared records."
  - q: "What should happen when a reply cannot be matched?"
    a: "Keep it in an owned exception route and reconcile it with the intended conversation. Do not silently discard it or automatically attach it to the first matching name."
---

**Short answer:** Define email synchronisation in terms of the customer work it must preserve. Specify which messages, replies and attachments belong in CRM, how they are associated and who may read them. A connected mailbox or one successful test email does not establish complete two-way history, folder synchronisation or reliable recovery after a disconnect.

## What does the team mean by email sync?

One salesperson wants customer replies beside the opportunity. Another expects their entire personal inbox to appear in CRM. A manager expects messages sent from either application to remain associated with the right account. These are different requirements, although all three may be described as “sync email”.

Write down the events needed for continuity before selecting a mechanism. Include sent messages, incoming replies, attachments and the effect of an employee using a shared mailbox. Decide whether read state, folders and deletion are required or explicitly outside the scope. Do not imply those capabilities merely because the integration authenticates successfully.

Odoo 20's [email communication documentation](https://www.odoo.com/documentation/20.0/applications/general/email_communication.html) describes communication attached to business records through chatter. Its [inbound guidance](https://www.odoo.com/documentation/20.0/applications/general/email_communication/email_servers_inbound.html) explains receiving and reply routes. These do not by themselves prove every personal-mailbox synchronisation requirement proposed here.

## Which association rules should be explicit?

A message needs more than an email address to establish its business meaning. A shared buyer may discuss two projects, and a single company mailbox may be used by several people. Subject lines can be reused or changed.

| Requirement | Question to answer | Evidence to inspect |
| --- | --- | --- |
| Record association | Which opportunity or account owns this conversation? | Supported identifiers and the resulting customer record |
| Sender context | Who sent the business message and through which account? | Actual sender, route and authorised working arrangement |
| Attachment context | Does the intended user receive the relevant file? | The correct file and usable permissions |
| Exception handling | Where does unmatched mail go? | An owned queue and reconciliation result |

Keep unrelated messages out of a broadly shared CRM record. The right answer may be selective logging or a controlled business channel rather than copying everything an employee receives.

## What does a cross-inbox example reveal?

An illustrative supplier sends a proposal from an opportunity. The customer replies, then forwards a separate requirement to the salesperson's personal work inbox. A colleague covering the account sees only the first conversation in CRM and assumes the original scope is unchanged.

The issue is not necessarily a failed integration. The second message may be outside the configured capture route. The business must decide whether staff should log that material conversation, use a supported add-in or direct customers through an agreed shared route. Acceptance should state the chosen process honestly.

Contrast a reply that was expected to use the configured route but remained unmatched. That is a technical or data exception requiring investigation, not permission to redefine the requirement after the fact.

## How should a useful test set be organised?

Use a controlled set of senders and representative records. Test a message sent from CRM, its reply, a new message from an existing contact, a shared mailbox response and an attachment needed by the receiving salesperson. Include a customer involved in two distinct opportunities.

Ask a normal user to locate the latest question and identify the next action. Check whether a private note or unrelated thread became visible unexpectedly. Passing a message-count check is insufficient when the right message appears against the wrong customer.

Document expected limitations. A deliberately excluded personal message should not be reported as a synchronisation defect. Conversely, a material business reply should not disappear from review because the system did not know where to put it.

## What happens when the connection stops working?

Define who notices a failed or expired connection, which work accumulates and how it is recovered. A reconnect can resume current events without necessarily backfilling every missing message. Verify the behaviour instead of assuming the recovered status means the historical gap is closed.

Keep a gap register for a known interruption: affected period, mailbox, relevant message references and reconciliation result. Protect the actual message contents through the appropriate access process; public troubleshooting notes should not contain customer correspondence or credentials.

## How does the team accept the result?

The acceptance statement should name the supported business routes and the manual actions still required. Have the account owner and cover colleague retrieve the same example and explain what is current. Have an administrator identify the unmatched-message route and the recovery evidence.

For historical transfers, use [CRM history and attachments](/blog/2026/12/11/crm-migration-history-attachments/). For identity changes, read [contact maintenance](/blog/2026/12/16/crm-contact-changes-verify-the-person-before-updating/). Keep ongoing synchronisation distinct from a one-time migration and from changing the customer relationship itself.

*Source review: 12 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
