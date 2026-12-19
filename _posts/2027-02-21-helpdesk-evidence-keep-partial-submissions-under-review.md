---
layout: post
title: "Helpdesk Evidence: Keep Partial Submissions Under Review"
date: 2027-02-21 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Documents, Privacy, Data Quality, Quality, Operations, Support]
hub: services
description: "Handle evidence that arrives in parts without losing the remaining question. Separate receipt, usability and sufficiency before changing the case state."
faqs:
  - q: "Does any customer reply mean all requested evidence has arrived?"
    a: "No. A reply may contain a question, an unusable file or only part of the requested information. Review what it supports and what remains outstanding."
  - q: "Should support ask for the entire evidence set again?"
    a: "Not automatically. Acknowledge useful received information and request only the justified missing part through an approved route. Avoid collecting unnecessary duplicate documents."
  - q: "Does awaiting evidence automatically pause every service commitment?"
    a: "No. Technical clocks, agreed commitments and operational ownership are separate. Verify applicable policies and the installed system rather than inferring a universal pause."
---

**Short answer:** Track each justified evidence request through receipt, usability and sufficiency for its intended decision. When a customer sends only part of the information, acknowledge what arrived and state the precise remaining question. A new message should not automatically mean the investigation has everything it needs, nor should it erase useful evidence already supplied.

## Why does a reply move the case forward without resolving the blocker?

Support asks for an item reference and an image of the reported damage. The customer replies with a clear reference but an attachment that cannot be opened. The ticket moves out of “awaiting customer” because a reply arrived.

The response event is real. The investigation still lacks usable evidence for the damage question. Another agent later requests both items again, making the customer feel that the first reply was ignored.

[Customer-facing case history](/blog/2026/12/30/helpdesk-show-customers-the-right-case-history/) covers meaningful status explanations. This article focuses on the partial-evidence decision that must occur between a reply and the next operating state.

## Which states should remain distinguishable?

Receipt establishes that something arrived. Usability asks whether the intended reviewer can appropriately open or interpret it. Sufficiency asks whether it supports the specific decision.

A readable photo may show the outer carton but not establish the condition of its contents. A correct reference can identify the item while leaving the reported symptom unresolved. These distinctions prevent “attachment received” from becoming a false completion claim.

The responsible process owner should justify each requested item. Do not expand a checklist automatically because more information is convenient to collect.

## What does the inline evidence ledger look like?

The following entries are fictional.

| Requested item and purpose | Receipt | Usability | Decision supported | Remaining request |
| --- | --- | --- | --- | --- |
| Item reference to locate the reported product | Supplied | Interpretable through approved records | Product association supported, subject to normal checks | None for this question |
| Image to understand outer-package damage | File arrived | File cannot be opened through approved route | No visual conclusion yet | Supported alternative submission of that image |
| Description of whether contents were inspected | Not supplied | Not assessed | Contents condition remains unknown | Explain the specific permitted question |
| Your evidence item | Actual receipt event | Appropriate review result | What the information establishes | Justified missing part only |

Keep sensitive content in its approved location. The ledger can reference it without copying the full document into every queue, export or customer update.

## How does the fictional case continue?

The case owner acknowledges the useful item reference and explains that the image could not be reviewed. They provide the approved alternative route and the specific remaining question.

They do not ask the customer to resend the entire original submission, and they do not describe the claim as proven merely because a file exists. The investigation can proceed on the supported facts while the missing element remains owned.

If the customer cannot supply the requested evidence, the team needs an authorised alternative or decision about the limitation. This is a proposed handling example, not a measured customer case.

## What if the evidence contradicts the earlier description?

Preserve both the original report and the new observation with their sources. Ask the relevant distinguishing question rather than silently editing the report to match the attachment.

A contradiction can arise from a different item, an unclear image, changed circumstances or an initial misunderstanding. It does not automatically establish deliberate misrepresentation.

The appropriate reviewer decides what additional evidence is justified. A broad demand for identity documents or unrelated private records should not become the default way to resolve a product-detail question.

## How do stages and service clocks affect this?

Odoo 20's [SLA reference](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/sla.html) describes excluded stages in deadline treatment. That is a configured technical mechanism, not a universal rule that any customer-evidence wait pauses every commitment.

Review the installed policy and the actual stage change. A rule reacting to a reply may move the record even when the evidence review is incomplete. Customer promises and responsibility for the next update still need explicit treatment.

This ledger does not claim a native automatic evidence-sufficiency checker. Any such proposed automation would require separate supported capability and acceptance review.

## What should safe submission instructions contain?

State what is needed, why it changes the decision and which approved route the customer can use. Explain limits such as permitted formats through the actual service guidance rather than inventing generic upload guarantees.

Provide a supported alternative when the normal portal cannot be used. [Assisted support outside the portal](/blog/2027/02/09/helpdesk-access-support-customers-outside-the-portal/) addresses that boundary without sharing logins.

Avoid asking for passwords, unrestricted device access or unnecessary sensitive details simply because an earlier attachment failed.

## What supports accepting the evidence workflow?

Rehearse a complete submission, a partial reply, an unreadable file, contradictory context and unavailable evidence. Inspect the internal next action and the customer-facing explanation after each event.

Retain the receipt and review results separately. The accepted process should identify what remains missing and who can decide when the requested evidence cannot be obtained.

*The official Odoo 20 SLA reference was reviewed on 19 December 2026 from its earlier retrieved cache. Evidence examples are fictional; no clock, customer file or automated assessment was tested.*

For help defining support evidence and waiting-state requirements, see [consulting services](/services/).
