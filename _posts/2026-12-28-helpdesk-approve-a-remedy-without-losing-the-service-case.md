---
layout: post
title: "Helpdesk: Approve a Remedy Without Losing the Case"
date: 2026-12-28 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Studio, Automation, Operations, Quality, After Sales, Best Practices]
hub: services
description: "Connect remedy approvals to the customer case, evidence and execution owner. Keep service communication moving while a refund or exception is reviewed."
faqs:
  - q: "Does an approved remedy mean the customer case is resolved?"
    a: "No. Approval authorises a defined action. Execution, customer communication and evidence that the agreed outcome occurred remain separate responsibilities."
  - q: "Can an agent promise a remedy while approval is pending?"
    a: "The agent should describe the request and next update accurately. A requested exception is not an authorised commitment, even when similar cases were approved previously."
  - q: "Does Odoo Studio provide a complete remedy approval workflow automatically?"
    a: "Studio documents approval rules on buttons. The relevant records, permissions, conditions, execution route and customer communication still need to be designed and tested."
---

**Short answer:** Keep the service case owned while a separate, clearly scoped remedy decision is reviewed. Link the request, supporting evidence, approver, decision and execution reference. Make approval authorise a specific action rather than silently closing the complaint. The customer should know what remains under review and when the responsible person will provide the next update.

## Where does an approval request lose the original problem?

A support agent asks a manager whether a delivery charge can be refunded. The manager approves in a chat message, but the amount is unclear and the ticket remains in a generic waiting stage. Finance cannot tell which charge the approval covered. The customer asks again because nobody confirmed execution.

The decision itself may have been reasonable. What is missing is an unbroken connection between the service issue, the authorised action and the person who carries it out.

This is an operational workflow discussion, not a prescribed refund policy or advice about a customer's legal entitlement. Those decisions require the business's applicable terms and responsible advisers.

## What should the approver receive?

Present a compact decision request rather than forwarding an entire conversation without explanation. Include the affected transaction, proposed remedy, precise value or scope, reason for the exception and supporting facts.

Separate verified facts from disputed statements. An agent may have confirmed that dispatch was late while the claimed consequential loss remains unverified. The request should not turn both into established facts merely because they appear in the same customer email.

State the decision needed. Approval to waive one delivery charge is narrower than permission to refund the order or promise a replacement. If the request changes materially, obtain a decision on the revised scope.

## How should responsibilities remain separate?

| Responsibility | Evidence needed |
| --- | --- |
| Case owner | Customer issue, next update and outstanding work |
| Decision owner | Authority for the proposed remedy and any conditions |
| Executor | Approved instruction and completion reference |
| Reviewer | Confirmation that execution matched the decision |

One person can hold more than one role where policy allows it. The point is to make each responsibility explicit, especially when finance, operations and customer support use different queues.

Do not remove the case owner when the approval task is created. Waiting for a decision does not remove the need to communicate, collect further evidence or notice a worsening customer impact.

## What does the Odoo approval example establish?

Odoo's [Studio approval rules](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) attach approval steps to actions performed through buttons. The reference covers approvers, conditional steps, approval ordering, delegation and recorded approval activity.

That establishes a configurable approval mechanism. It does not establish a ready-made Helpdesk refund process across every finance integration. Confirm which button and record are controlled, who can execute the action, and whether another route can perform the same business action without the intended decision.

Review actual permissions and supported implementation options before proposing changes. An attractive approval screen is insufficient if the resulting instruction is ambiguous or the executing system never receives it.

## What happens in an illustrative partial approval?

Consider a service provider reviewing a complaint involving two separately invoiced visits. An agent requests a credit for both, but the manager approves only the first because the second requires more evidence.

A weak process records “approved” and leaves finance to interpret it. A stronger record identifies the first invoice and approved amount, notes that the second request remains undecided, and keeps the customer's overall case open.

The executor records the first credit's reference after processing. The case owner explains the completed action without implying that the remaining request was accepted or rejected. A named follow-up covers the unresolved visit.

These are illustrative workflow outcomes. No credit, customer message or financial transaction has been performed for this example.

## Which exceptions should the walkthrough include?

Test rejection, a request for further information, absence of the usual approver and withdrawal of a request. A rejection should leave an understandable reason and a customer communication owner; it should not strand the ticket in a stage designed only for successful approvals.

For delegation, verify the intended scope and time boundary. Do not assume a temporary substitute has the same authority for every amount, company or remedy type.

Try a changed amount after approval and two requests concerning the same underlying charge. The business needs a way to identify stale decisions and possible duplicate execution, even if the systems do not automatically block either situation.

Also examine a revoked decision after execution. Revocation cannot by itself reverse an already completed financial action. That requires a separate authorised correction process and accurate history.

## How can a pending decision remain visible to the customer?

Record the next promised update independently from the approval deadline. The agent can provide a factual progress update even when the decision is still pending.

Use wording that distinguishes review, authorisation and execution. “Your refund request is under review” should not become “your refund is on its way” because a request reached a manager's queue.

Where the approval exceeds the expected review time, escalate the missing decision to a named fallback. Preserve the original submission and follow-up history so the next person can act without reconstructing the entire case from disconnected messages.

## What should be checked before accepting the workflow?

Walk one approved, one partially approved and one rejected request from the original ticket through the final customer update. Confirm that each path has a current owner and that the execution reference matches the authorised scope.

The useful completion evidence is a traceable chain of decisions and actions, not simply a count of approvals. Review duplicate requests, unclear scope and cases reopened because the customer never received the promised outcome.

For the handover after an overdue decision, see [escalating tickets to someone who can act](/blog/2026/12/27/helpdesk-escalate-tickets-to-someone-who-can-act/).

*Odoo 20 approval documentation reviewed on 13 December 2026. Examples describe proposed controls; no live approval or financial action was executed.*

For help mapping service decisions to responsible teams, see [Odoo consulting](/services/odoo-consulting/).
