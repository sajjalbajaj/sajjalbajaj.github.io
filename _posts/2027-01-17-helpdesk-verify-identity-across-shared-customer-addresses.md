---
layout: post
title: "Helpdesk: Check Identity Behind Shared Customer Email"
date: 2027-01-17 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Email, Customer Management, Privacy, Security, Data Quality, Customer Support, Best Practices]
hub: services
description: "Handle shared mailboxes without assuming one person or account. Verify case association, reply audience and authority before joining support history."
faqs:
  - q: "Does the same email address prove two requests belong to one person?"
    a: "No. A shared mailbox can represent several people, teams or business contexts. Establish the intended case and authority before consolidating records or sharing history."
  - q: "Does an email thread reference authorise the sender to change an account?"
    a: "No. Thread association and permission are different questions. Apply the approved verification process for the requested business action."
  - q: "Should every message from a shared mailbox become a separate customer record?"
    a: "Not automatically. Define a maintained contact and case-association model that reflects the real relationship, including how uncertainty is resolved without unsafe merging."
---

**Short answer:** Treat a shared email address as a communication route whose users and authority may need clarification. Establish which case and business context the message concerns before combining history or acting on an account. Check the reply audience as well as the sender. A unified inbox should connect relevant work without pretending that one mailbox always represents one person or one customer relationship.

## How does a shared address create a misleading customer history?

A purchasing team sends several requests from one mailbox. One concerns a delivery to a branch; another concerns a separate account used by a related business. An agent sees the same sender and assumes the messages belong to one case.

The resulting reply includes information intended for a different context. Alternatively, the team creates many duplicate contacts because each message is signed by a different employee, leaving nobody sure which record owns the relationship.

Both failures start with an unexamined assumption about what the email address represents.

## Which identity questions need separate answers?

Distinguish the mailbox, person, organisation, case and requested authority. The evidence needed to answer one may not answer the others.

A signature can help understand who is writing, but it should not automatically establish permission for a sensitive action. A familiar domain can indicate a business connection without proving that every sender may see every case.

OWASP's [authorisation guidance](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) distinguishes identifying an actor from determining which action is permitted. That boundary remains relevant when support receives a convincing message through a familiar channel.

## What does the email-routing reference establish?

Odoo's [inbound-message documentation](https://www.odoo.com/documentation/20.0/applications/general/email_communication/email_servers_inbound.html) explains aliases, replies and message-header-based thread association. It also distinguishes forwarding from redirection in how the sender is represented.

Those mechanisms help determine where mail is processed. They do not establish the human identity or business authority behind a shared address.

Verify the actual mail path and installed contact behaviour. Do not infer that a unified inbox or successful thread match performs the verification required for every account change.

## How should a case-association review be recorded?

Use a short set of facts that changes the next action.

| Association question | Relevant evidence |
| --- | --- |
| Which request is being discussed? | Case reference and reported issue |
| Which business context applies? | Verified account, branch or transaction reference |
| Who is participating? | Known shared mailbox and clarified contact where needed |
| Who may receive the reply? | Approved audience for the current case |
| What action is requested? | Distinction between information and an authorised change |

Do not collect identity documents or other sensitive material merely because the mailbox is shared. Follow the organisation's approved, proportionate verification method.

## How does an illustrative purchasing mailbox get handled?

Consider a fictional distributor supporting a buying group whose branches use one purchasing address. A message asks for an invoice copy but gives a delivery reference belonging to another branch's case.

The agent checks the intended transaction and the permitted audience before attaching anything. If the reference is unclear, they ask a focused clarification through the approved route instead of sending the most likely document.

The maintained contact model records that the address is shared and how the relevant business context is established. It does not require each agent to reconstruct that arrangement from old signatures.

This example is illustrative. No customer identity was verified and no invoice or case history was shared.

## When should requests stay separate despite the same sender?

Keep separate work where outcomes, audiences or commercial contexts differ. A shared mailbox can report several independent issues, while one issue can involve several legitimate participants.

Do not use sender equality as the sole merge rule. Review what combining the records would do to participants, attachments and notifications.

Where work is related but should not be consolidated, use the supported relationship mechanism or a safe internal reference. Explain the customer's reference route clearly without exposing another case they are not entitled to view.

## What if mailbox membership changes?

A shared address may remain active while the people reading it change. The support team cannot assume that a familiar address always has the same audience over time.

For sensitive or historical information, apply the approved review rather than treating a past exchange as permanent authority. Keep responsibility for maintaining the customer contact arrangement clear.

Avoid sharing an individual's account credentials as a workaround. A communication address and a personal authenticated identity serve different purposes.

## Which acceptance scenarios are useful?

Test two unrelated requests from the same mailbox, one request with several participants, a forwarded message and an ambiguous transaction reference. Use harmless data and the intended agent role.

Inspect the proposed case association and resulting reply audience. A correctly created ticket is insufficient if the next response includes unrelated history or attachments.

Check corrections too. If a message was associated incorrectly, the process needs an owned route to investigate the consequences without pretending that moving a record recalls an already sent email.

## What should be monitored after launch?

Review duplicate contacts, repeated identity clarification and wrong-case associations. Different patterns can indicate an unclear contact model, a changed mailbox arrangement or an intake rule that overuses email equality.

Measure the quality of the resulting association rather than aiming for automatic matching on every request. An explicit uncertain case with an owner is safer and more reviewable than an unsupported confident match.

For customer-visible continuity after association, see [showing customers the right case history](/blog/2026/12/30/helpdesk-show-customers-the-right-case-history/).

*Official Odoo 20 and OWASP guidance reviewed on 13 December 2026. Examples are illustrative; no mailbox membership or customer identity was inspected.*

For help defining customer support identity boundaries, see [consulting services](/services/).
