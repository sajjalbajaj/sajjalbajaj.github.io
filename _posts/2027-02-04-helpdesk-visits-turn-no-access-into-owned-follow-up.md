---
layout: post
title: "Helpdesk Visits: Turn No Access Into Owned Follow Up"
date: 2027-02-04 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Field Service, Planning, Odoo 20, Customer Support, Operations, Quality, Best Practices]
hub: services
description: "Record a failed support visit without implying the fault was fixed. Separate no access, absent contacts and missing parts, with an owned next decision."
faqs:
  - q: "Does a completed field-service shift prove that the customer issue was resolved?"
    a: "No. The visit can end without access or without a completed remedy. Compare the recorded visit outcome with the support case's outstanding obligation."
  - q: "Should no access and missing parts use the same follow-up?"
    a: "No. One needs an access decision; the other may need diagnosis, availability or work-scope review. Record the distinguishing evidence before rebooking."
  - q: "Does this article decide whether an unsuccessful visit is chargeable?"
    a: "No. Apply the organisation's approved terms and authorised commercial decision process. An operational outcome code is not a billing entitlement."
---

**Short answer:** Record why the visit did not achieve its intended outcome, what was actually observed and who must make the next decision. Distinguish inability to enter, absence of the required contact, missing resources and incomplete diagnosis. Keep the customer issue owned after the attendance ends. A visit marked complete should not automatically communicate that the equipment was repaired or authorise an unsuccessful-visit charge.

## Why does an unsuccessful attendance produce repeated failed visits?

A technician cannot enter a restricted area and records “unable to complete”. Support rebooks using the same contact and instructions because the record does not explain the access condition.

The next visit encounters the same barrier. The team has repeated scheduling without resolving the decision that prevented work.

An actionable return record should show why ordinary rebooking is insufficient and which evidence is required before another attendance is confirmed.

## Which outcome distinctions change the next action?

An absent contact can require a confirmed attendance arrangement. Missing parts can require a resource or commercial decision. An unresolved symptom may require a different diagnostic scope.

Do not force all of them into a generic “failed visit” state and expect the next coordinator to infer the difference from free text.

Use terminology supported by the actual operating process. The categories below are proposed meanings, not claimed standard statuses in a particular field-service product.

## What does Odoo record during an intervention?

Odoo's [Planning field-service documentation](https://www.odoo.com/documentation/20.0/applications/services/planning/field_service.html) describes signing into and completing an intervention, recording notes or worksheet information and generating a customer report where applicable.

Those recording facilities do not establish that every completed shift represents a repaired fault. The meaning of the recorded outcome and any linked support closure needs its own reviewed design.

Verify the installed version and configured report. Do not assume it automatically creates the correct no-access follow-up, commercial decision or customer explanation.

## Which return worksheet makes the result actionable?

The fictional rows below illustrate different next decisions. Copy the final blank row for the organisation's own approved record.

| Observed outcome | Evidence returned | Decision needed before next visit | Accepted owner | Customer explanation must preserve |
| --- | --- | --- | --- | --- |
| No entry to restricted area | Arrival and contact-attempt references, without unnecessary tracking data | Confirm authorised access arrangement | Site coordination owner | Attendance ended; fault not assessed |
| Required contact absent | Agreed time and actual communication result | Re-agree contact and window | Scheduling owner | No claim customer declined all service |
| Part unavailable | Verified item or unresolved part-identification question | Availability and scope decision | Relevant service owner | Diagnosis and remedy remain distinct |
| Symptom not reproduced | Conditions checked and remaining uncertainty | Further evidence or observation plan | Technical owner | No claim that intermittent fault cannot exist |
| Your result | Bounded observation and safe references | Specific next decision | Named accepted role | Truthful status and next action |

Keep intended attendance and observed result separate. The original appointment describes the plan; it should not be overwritten to make the actual result appear expected.

## How does a fictional no-access case continue?

Consider a fictional supplier attending a warehouse fault. The technician reaches the address but cannot enter the relevant room because the responsible site contact is unavailable.

The return record identifies the access barrier and the attempted approved contact route. Support keeps the fault case open and asks the site coordination owner to confirm the arrangement needed for a useful second visit.

Rebooking occurs only through the accepted process after that question is resolved. The customer update says that access prevented assessment, rather than stating that the equipment inspection is complete.

No attendance, location tracking or customer contact occurred in this fictional example.

## What evidence should not be inferred?

An unanswered call does not prove that the customer refused access. An inability to reproduce an intermittent symptom does not prove the original report was false. A photograph of the outside of a building does not establish every circumstance inside it.

Record observations in a form proportionate to the task and approved privacy process. Avoid unnecessary personal detail or a judgement about blame when the evidence only establishes an operational barrier.

Where the result is disputed, keep the available references and route the decision to the appropriate owner.

## How should additional work and billing stay separate?

A technician may recommend different equipment, another part or an expanded investigation. That recommendation is not an approval to proceed or a confirmed customer commitment.

Use the authorised commercial and work-scope process. Do not let an outcome code automatically create a charge or replacement promise unless the actual reviewed implementation and terms support it.

The support case can still explain what decision is pending and who will communicate it. Silence while another department decides is not a useful outcome record.

## Which acceptance cases should be rehearsed?

Run the four fictional outcome types through the intended return route using harmless records. Inspect the field report, support state, next task and customer message.

Check that a completed attendance does not close every related obligation automatically. Also verify that the next owner receives enough evidence to decide without asking the technician to recreate the visit from memory.

For the pre-visit contradiction that can lead to failed attendance, read [resolving conflicting site instructions](/blog/2027/02/04/helpdesk-visits-resolve-conflicting-site-instructions/).

*Saved Odoo 20 intervention guidance reviewed on 15 December 2026. All worksheet rows are fictional; no visit, charge or follow-up was created.*

For help connecting field outcomes to support ownership, see [Odoo consulting](/services/odoo-consulting/).
