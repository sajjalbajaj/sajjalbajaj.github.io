---
layout: post
title: "Cover an Absent Approver Without Sharing Authority"
date: 2027-01-28 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Studio, Security, Automation, Operations, Activities, Best Practices]
hub: services
description: "Keep support decisions moving during approver absence with cover, scope and expiry. Preserve the case owner and verify who can authorise the remedy."
faqs:
  - q: "Can an agent use the absent manager's login to clear an approval queue?"
    a: "No. Use an authorised cover arrangement that identifies the actual decision-maker. Shared credentials obscure responsibility and do not establish valid substitute authority."
  - q: "Does forwarding an approval email grant the recipient permission to approve?"
    a: "No. Forwarding communicates information; the substitute's authority and application permissions need a separate approved basis. Check the intended remedy and scope."
  - q: "Is documented Odoo Studio delegation limited to the ticket currently open?"
    a: "The cited documentation describes delegation for all records by designated approvers, with an optional end value. Verify that breadth before assuming the substitute receives ticket-only authority."
---

**Short answer:** Arrange explicit approval cover rather than borrowing an absent manager's identity or assuming a forwarded request grants authority. Define which decisions the substitute may make, when that authority applies and how the record identifies them. Keep the customer case owned while access, authority or the decision itself remains unresolved.

## Why does an absent approver create a customer-service risk?

In an illustrative support queue, an agent needs approval to replace a component outside the ordinary service process. The designated approver is unavailable. A colleague says to use the manager's account or treat an informal message as blanket permission to clear the queue.

That may appear to unblock customers, but it leaves the organisation unable to distinguish who made which decision and within what authority. Another request in the queue may concern a different company or a remedy the colleague was never authorised to approve.

This article focuses on temporary decision cover. The [remedy-approval guide](/blog/2026/12/28/helpdesk-approve-a-remedy-without-losing-the-service-case/) covers the broader connection between request, authorisation, execution and customer case.

## What must the cover arrangement establish?

Identify the decisions that need continuity during the absence. Do not use the size of the current queue as a substitute for defining authority.

| Cover element | Question for the responsible owner |
| --- | --- |
| Substitute | Who is authorised to decide in their own identity? |
| Remedy scope | Which actions, values or conditions are included? |
| Organisational scope | Which teams or companies are covered? |
| Period | When does the arrangement begin and end? |
| Conflict handling | What if the substitute raised or executes the request? |
| Return of responsibility | Who takes outstanding work when cover ends? |

The business policy and technical permission can have different limits. Both need review. A narrow instruction in an email does not make broad application authority narrow automatically.

## What does Odoo Studio document?

The [Odoo 20 approval-rule reference](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) describes delegation by users configured as approvers. Its documented scope is all records, and the end value can be left empty for an indefinite arrangement.

That is an important boundary when evaluating a ticket-specific cover requirement. Do not describe the documented mechanism as restricted to one open support case unless the actual implementation provides and verifies that restriction.

The reference also describes recorded approval activity. Confirm which identity appears and which action is controlled in the installed workflow. A custom helpdesk process can use different records or routes from the documented example.

## How should the waiting queue be reviewed?

List pending decisions and separate those inside the authorised cover scope from those requiring another route. A substitute might be able to handle standard exceptions while a broader commercial commitment still needs another decision-maker.

Check the request version. A remedy or amount may have changed since the absent manager first received it. Cover should not convert an old request into approval of the revised terms without review.

Keep the original case owner responsible for customer updates unless a handover is accepted. A customer should not have to discover the organisation's approval cover or contact the substitute directly to move the issue forward.

## What happens in the component-replacement example?

The service owner establishes the permitted substitute and the applicable remedy scope. The application owner verifies the required ordinary-user access and the recorded identity before the substitute acts.

The substitute assesses the current request and records a decision under their own authority. The agent then follows the separate execution route and communicates the supported outcome. Approval alone is not presented as a completed dispatch.

If the only available delegation is broader than the intended need, the design requires an appropriate decision or another controlled route. The team should not promise a ticket-only boundary that the application does not enforce.

## What if nobody with suitable authority is available?

Keep the exception visible and escalate the missing decision through the agreed service-management route. Do not solve the absence by declaring the remedy approved or closing the ticket.

The case owner can explain that a decision remains under review and provide the next supported update. They should avoid inventing an approval or fulfilment date merely to offer reassurance.

The [escalation guide](/blog/2026/12/27/helpdesk-escalate-tickets-to-someone-who-can-act/) addresses reaching someone who can take the needed action. Additional alerts cannot create authority that the organisation has not assigned.

## How should cover end?

At the authorised end, verify the substitute's effective permissions and reassign outstanding work appropriately. A queue item left with the substitute should not become an accidental extension of authority.

Preserve decisions made during the valid arrangement. The returning manager should be able to understand them without the record presenting those decisions as actions taken under the manager's borrowed identity.

Review early return, extended absence and revoked cover as distinct events. The actual permission outcome needs verification rather than an assumption based on a calendar entry.

## What should the walkthrough demonstrate?

Use fictitious requests inside and outside scope, a changed request, a substitute with another standing role and a case still pending after cover ends. Inspect permitted and denied actions as well as the decision history.

Confirm that customer communication stays owned and that a declined or unavailable substitute leaves a clear next step. No financial or operational remedy needs to be executed live to establish these requirements.

A useful cover arrangement maintains service continuity while preserving who was authorised to decide. Clearing the queue is not sufficient if the organisation loses that evidence or grants authority far beyond the work that needed cover.

*Official Odoo 20 approval documentation reviewed on 13 December 2026. Scenarios are illustrative; no delegation, shared-account access or customer remedy was performed.*
