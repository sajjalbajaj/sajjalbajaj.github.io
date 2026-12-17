---
layout: post
title: "Helpdesk Portals: Choose What Customers Can Do Alone"
date: 2027-02-03 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Website, Customer Support, Customer Management, Security, Operations, Quality, Best Practices]
hub: services
description: "Choose customer self-service actions by authority, evidence and reversibility. Use a suitability matrix before exposing changes through a support portal."
faqs:
  - q: "Does a customer being able to sign in justify every portal action?"
    a: "No. Identity, record access and authority for a particular action are different decisions. Assess the action and its effect on other people or records."
  - q: "Should a high-volume request always become self-service?"
    a: "No. Volume does not remove evidence or approval requirements. The suitable self-service outcome may be submitting a decision request rather than executing the final change."
  - q: "Does a customer closing their own ticket prove every related obligation is complete?"
    a: "No. Check whether other operational work remains. The selected closure workflow must preserve appropriate follow-up rather than assuming one status settles every outcome."
---

**Short answer:** Choose a self-service action by the evidence the customer can supply, their authority and the consequences of an incorrect action. Separate viewing information, submitting a request and executing a final change. Provide a usable assistance route for cases outside the supported boundary. A popular support task is not automatically suitable for unrestricted automation through a portal.

## What decision comes before building another portal button?

A team notices many address-change requests and proposes letting any logged-in contact edit the delivery address. That could remove repetitive work, but the action may affect an order already being fulfilled or another person's transaction.

The real design question is which change can be performed by which person under which conditions. A form that records a request may be suitable where an immediate update is not.

This article supplies an action-selection worksheet. It does not measure deflection or prescribe a portal permission configuration for an unknown business.

## Which action classes should be considered separately?

Viewing a permitted case, adding relevant evidence, requesting a remedy and approving a financial change have different consequences. Avoid calling all of them “customer self-service” without distinction.

Also distinguish an easily corrected preference from a change with external effects. A confirmation screen does not make an irreversible action reversible.

The business should define its requirements before comparing product features. An available portal action may be useful without being appropriate for every customer or case state.

## What does a documented customer action establish?

Odoo's [ticket-closure documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/advanced/close_tickets.html) describes an option allowing customers to close their own tickets. It is one specifically configured customer action, not a general grant to alter every support record.

Verify the installed workflow and any connected effects. The feature's existence does not decide whether its use suits the business's remaining obligations or audience model.

For other self-service actions, obtain the exact relevant product evidence rather than extending a closure example into an unsupported capability claim.

## Which suitability matrix can be used?

The rows below concern fictional proposed services. They are not recommendations to enable these actions without review.

| Proposed action | Evidence the customer can provide | Consequence to assess | Candidate boundary |
| --- | --- | --- | --- |
| Update a notification preference | Own intended preference | Usually limited, but recipient changes still matter | Consider direct action within verified scope |
| Upload a damage photograph | Relevant file and case reference | Sensitive or unsafe files, wrong case | Controlled evidence intake |
| Change an order destination | Requested address | Fulfilment and authority implications | Request or conditional action after review |
| Approve a refund | Customer request alone is insufficient | Financial authority and duplicate action | Owned approval process |
| Close a solved support request | Customer's view of their issue | Remaining related work or accidental closure | Review closure scope and continuation route |
| Your action | What can actually be established? | What happens if wrong? | Direct, conditional, request-only or assisted |

Add the intended actor and record audience above each assessment. A decision about one person's own preference should not silently cover a shared corporate account.

## How does a fictional address-change assessment work?

Consider a fictional distributor with different order states. A customer wants to correct a destination before dispatch; another wants to change one after the carrier has collected the goods.

The proposal separates those cases rather than exposing one unconditional update. It establishes which contact may request the change, what the system can verify and who handles an order already in progress.

A request-only path can still be useful if it captures the correct reference and keeps an accepted owner. It should state that the change is awaiting review rather than implying the goods are already being redirected.

No order, portal action or customer authority was tested in this fictional example.

## Which questions expose hidden risk?

Ask whether the action affects another person's records, initiates external work or can be repeated accidentally. Identify the evidence needed to distinguish an original request from a duplicate or conflicting instruction.

Check whether the customer can recognise the current state. If they cannot know whether dispatch has begun, the design needs a supported state check or a clear assisted route.

Do not transfer responsibility to a disclaimer that the user must somehow infer missing operational information. The workflow should make the relevant boundary understandable.

## What makes an assistance route usable?

Preserve the selected action, relevant case context and reason the direct route stopped. The customer should not need to re-enter everything or guess which department owns the exception.

Give the receiving team a decision to make and an accepted next action. A message saying “not permitted” with no useful continuation can create abandoned work that never appears as a ticket.

Keep the fallback audience appropriate. An exception does not justify exposing the entire customer account to a broader queue.

## How should an accepted action be tested?

Prepare permitted, denied, duplicate and changed-state examples. Check the actual record and customer-facing outcome, including which action was requested versus completed.

Review the mechanism's real limitations before writing the instructions. Do not describe an implementation as safe or reversible merely because the happy path is convenient.

For the later measurement question, see [failed self-service before claiming deflection](/blog/2027/01/28/helpdesk-measure-failed-self-service-before-claiming-deflection/).

*Official Odoo 20 closure guidance reviewed on 15 December 2026. Matrix rows are fictional design examples; no self-service action was enabled.*

For help defining practical customer-service boundaries, see [consulting services](/services/).
