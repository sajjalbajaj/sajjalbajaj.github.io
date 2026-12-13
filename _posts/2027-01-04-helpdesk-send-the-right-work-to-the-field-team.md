---
layout: post
title: "Helpdesk: Send the Right Work to the Field Team"
date: 2027-01-04 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Field Service, Planning, Dispatch, Customer Support, Operations, Odoo 20, Best Practices]
hub: services
description: "Check field visit readiness before dispatching from a support case. Connect the issue, site, skills and completion evidence using the Odoo 20 workflow."
faqs:
  - q: "Does scheduling a visit prove that the customer issue is ready for dispatch?"
    a: "No. Verify the site, access arrangements, scope, necessary skills and available information. A calendar entry can exist while essential readiness decisions remain unresolved."
  - q: "Does Odoo 20 use the older separate Field Service task workflow?"
    a: "The current Odoo 20 documentation describes interventions as Planning shifts, including creation from Helpdesk tickets. Follow the documentation for the installed release rather than older task-based instructions."
  - q: "Does completing the visit always resolve the support ticket?"
    a: "No. The visit may identify more work, require parts or leave a separate customer concern outstanding. Compare the recorded outcome with the original case before closing it."
---

**Short answer:** Dispatch a field visit only when the receiving team has enough verified context to perform the intended work. Connect the customer issue, correct site, access arrangements, scope, skills and required resources. Keep the support case owned through the visit outcome. In Odoo 20, use the documented Planning intervention workflow rather than copying older instructions for separate Field Service tasks.

## Why does a booked visit fail before the technician starts?

Support schedules a visit for a reported fault but records only the customer's registered address. The equipment is at another site, access requires advance clearance and the technician lacks the relevant part reference.

The scheduling action succeeded while the handover failed. Time was reserved without establishing whether useful work could be performed.

Dispatch readiness is a business decision, not simply a populated date. It should expose missing information before a technician travels or the customer is promised a particular result.

## What is the current Odoo 20 workflow?

Odoo's [Helpdesk after-sales reference](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/advanced/after_sales.html) describes planning an intervention from a ticket and managing it through Planning. The documented action creates a shift, with the scheduled intervention accessible from the ticket.

The [Odoo 20 Planning field service guidance](https://www.odoo.com/documentation/20.0/applications/services/planning/field_service.html) covers intervention shifts, publication, customers and worksheets. Verify the enabled features and installed implementation before relying on the same controls in another release.

The linked records support coordination; they do not establish that the requested work is authorised, the site is correct or the assigned resource has every required skill. Those remain explicit operational checks.

## What should the readiness handover include?

| Readiness item | Decision it supports |
| --- | --- |
| Reported issue and observations | What the technician is being asked to investigate |
| Site and equipment reference | Where and on which item the work applies |
| Access arrangements | Whether the visit can actually begin |
| Intended scope | Diagnosis, approved remedy or another defined outcome |
| Skills and resources | Who can perform the work and what they need |
| Commercial authority | Which work is approved and what requires a new decision |
| Completion evidence | How the result returns to support and the customer |

Record uncertainty where it remains. “Possible pump fault” and “confirmed pump replacement” imply different preparation and authority.

Keep restricted site or customer information within the approved audience. The technician needs operational context, not unrestricted access to every conversation or financial record associated with the case.

## How does an illustrative site visit get prepared?

Consider a fictional supplier supporting refrigeration equipment at several retail locations. A customer reports intermittent cooling at one branch, while the customer record lists a central office address.

Before dispatch, the coordinator confirms the service location and equipment reference, notes the observed symptom and records the site's permitted attendance window. The assigned technician receives the diagnostic scope and relevant approved information.

The visit may require diagnosis before any replacement decision. The customer update therefore promises the scheduled investigation rather than claiming that a particular part will definitely be replaced on arrival.

The proposed acceptance walkthrough follows the support ticket into the planned intervention and back to its result. It verifies the correct site, resource, work scope and customer communication. No visit was created or performed for this example.

## What should happen when readiness is incomplete?

Keep an owned state for the missing information rather than treating an unready case as fully dispatched. Identify who must confirm the address, access, asset or authority and when the next check occurs.

Distinguish a provisional scheduling hold from a confirmed customer commitment where the business uses both. The wording should reflect what is actually agreed.

If the organisation chooses to send a technician despite uncertainty, make that decision and its limits explicit. The person accepting the risk needs to understand the likely constraint, such as diagnosis only or a possible return visit.

## How should the technician record a different finding?

The actual site condition may differ from the initial report. Capture the relevant observations, work performed and unresolved requirement without rewriting the original request to make the visit appear predictable.

Separate additional recommended work from authorised completed work. A technician identifying a replacement need does not automatically establish a customer's approval or the availability of parts.

Use the configured worksheet or approved reporting route to record useful evidence. Completing every field should not become a substitute for explaining whether the original symptom was reproduced and what remains uncertain.

## What should support receive after the intervention?

Return the outcome, follow-up work, responsible owner and appropriate customer-facing explanation. A shift marked complete can mean the visit ended; the support case still needs a decision about the customer's original issue.

Where another visit or commercial decision is needed, keep it connected and owned. Avoid sending the customer back to the initial intake form to request work already identified during the intervention.

Check the report audience and content before sharing it. Internal diagnostic notes and the customer's service report may require different presentation even when they concern the same visit.

## Which acceptance cases are worth testing?

Walk through a normal visit, wrong-site correction, access failure, incomplete diagnosis and additional-work request. Verify that each path preserves the case owner and gives the customer a truthful next action.

Use the actual installed Odoo release for interface verification. An older guide can describe task or project fields that do not match the Odoo 20 Planning-based flow.

Review return visits caused by missing handover context separately from those caused by genuinely uncertain faults. The distinction helps the team improve readiness without pretending every diagnosis can be completed before attendance.

For item identification before dispatch, see [connecting support work to the correct asset](/blog/2027/01/02/helpdesk-connect-support-work-to-the-correct-asset/).

*Official Odoo 20 Helpdesk and Planning documentation reviewed on 13 December 2026. The refrigeration scenario is illustrative; no intervention or customer promise was created.*

For help connecting support intake and field work, see [Odoo consulting](/services/odoo-consulting/).
