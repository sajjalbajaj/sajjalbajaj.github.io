---
layout: post
title: "Helpdesk: Make Conditional Fields Useful Under Pressure"
date: 2027-01-20 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Website, Studio, Customer Support, Data Quality, Operations, Odoo 20, Best Practices]
hub: services
description: "Design support fields around decisions and unknowns. Test conditional requirements so urgent reports are captured without encouraging invented data."
faqs:
  - q: "Should a field be mandatory just because the team eventually needs it?"
    a: "No. Decide when the information is genuinely required. Intake can capture the issue while a later owned step gathers details needed for a particular action."
  - q: "Does hiding a field establish a security restriction?"
    a: "No. Visibility and authorisation are different concerns. Review the underlying record and action permissions separately."
  - q: "Can a public website form and an internal Studio form have different field behaviour?"
    a: "Yes. They are different views and configuration contexts. Verify the actual intake and agent workflow instead of assuming one setting governs every route."
---

**Short answer:** Require information at the point where it is needed for a real decision, and provide an owned route for legitimate unknowns. Conditional fields should help identify the issue without forcing customers to invent values just to submit it. Test visible and hidden branches through the actual website and agent views, including an urgent report whose requester lacks a technical reference.

## Why does a data-quality control sometimes produce worse data?

A form requires an exact product serial number for every request. A customer reporting a site-wide service interruption cannot obtain one, so they enter a random value. The submission succeeds and routing treats that value as reliable.

The control ensured that the field was filled, not that the information was true. It also delayed a legitimate report whose immediate handling did not require the serial number.

The design needs a distinction between missing, unknown and inapplicable information. Those states can require different next actions.

## What should determine whether a field is required?

Ask which decision cannot responsibly proceed without it. A service identifier may be necessary to locate an affected system; a replacement approval may need a verified item reference; a general question may need neither.

Define the stage at which the requirement applies. Capturing a reported issue, assigning an investigator and authorising a remedy are different transitions.

Do not remove essential verification simply to shorten the form. The objective is to collect reliable information at the right point, with an explicit owner for unresolved details.

## Which Odoo configuration boundaries matter?

Odoo's [Helpdesk website-form guidance](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/receiving_tickets.html) documents required fields and visibility options on the public form. The separate [Studio field reference](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes conditional properties on internal views.

These are useful facilities, but they are not interchangeable contexts. Verify the website intake, agent form and any API or email route used in the actual implementation.

A conditional display rule also does not prove an access-control boundary. Keep the security review separate from whether a field appears on the screen.

## How should unknown information be represented?

Use an explicit business meaning rather than a misleading substitute value. The implementation might offer a supported unknown option or a separate clarification state; choose an approach compatible with the actual data model.

| Information state | Handling question |
| --- | --- |
| Known and verified | Can the intended decision proceed? |
| Provided but unverified | Which check is needed before acting? |
| Not known to requester | Who can obtain it through the approved route? |
| Not applicable | Should the conditional branch omit the requirement? |
| Conflicting | Who resolves the mismatch before the sensitive action? |

Do not use zero, a default date or a random item as a universal placeholder. Such values can appear meaningful to reporting and automation.

## How does an illustrative urgent report get captured?

Consider a fictional multi-site service company whose customer reports that all booking terminals at one location have stopped. The form asks for an individual device serial number, but the customer only knows the site reference.

The proposed intake records the site, symptom and contact route, with a clear indication that the device reference is unknown. An owned investigation gathers the necessary technical context before a device-specific remedy is authorised.

The case does not bypass every control. It preserves the missing information and prevents actions that genuinely depend on a verified device match until that check is complete.

This is an illustrative design. No form was changed and no urgent case was submitted.

## Which conditional paths should be tested?

Test each relevant choice and a change of choice after values have been entered. A hidden field may retain a value that no longer fits the selected request type.

Include mobile layout, keyboard use and an interrupted submission where those are part of the intended audience. Verify that validation errors explain the actual missing information and do not erase useful entered content unexpectedly.

Check the resulting record, not only the form display. A field hidden in the browser can still influence routing or reports if its value remains on the record.

## How should progressive enrichment stay owned?

Identify who collects missing evidence, the next action and the point at which it is required. A ticket with “unknown” should not remain permanently unready without a responsible owner.

Use the actual case state to make that work visible. Do not assume that a placeholder field automatically creates an activity or escalation unless that behaviour is implemented and verified.

When information is later confirmed, retain relevant provenance and update dependent decisions. A corrected reference can affect the assigned team, permitted action and customer explanation.

## What should happen across other intake channels?

Compare the field requirements with email, chat and integration intake. A form that enforces a strict field while other routes leave it blank can produce inconsistent assumptions downstream.

The business does not necessarily need identical screens. It needs a consistent definition of which information is trusted and which action requires it.

Do not reject an otherwise useful report simply because it arrived through a route unable to supply every structured field. Establish an owned enrichment path appropriate to that channel.

## What evidence supports accepting the design?

Walk normal, unknown, inapplicable and conflicting cases through the decisions they affect. Confirm that necessary work can be captured and that unverified values do not silently authorise sensitive actions.

Review abandonment, repeated clarification and suspicious placeholder values after launch. A higher field-completion rate can coexist with worse reliability if users are forced to guess.

For choosing the fields that matter, read [ticket fields that change the next action](/blog/2026/12/19/helpdesk-choose-ticket-fields-that-change-the-next-action/).

*Odoo 20 form and Studio references reviewed on 13 December 2026. Scenarios are illustrative; no form or validation rule was deployed.*

For help making support intake usable and reliable, see [Odoo consulting](/services/odoo-consulting/).
