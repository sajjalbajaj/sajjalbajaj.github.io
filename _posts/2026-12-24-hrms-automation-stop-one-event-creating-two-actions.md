---
layout: post
title: "HRMS Automation: Stop One Event Creating Two Actions"
date: 2026-12-24 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Automation, Studio, Integration, Employees, Data Quality, Best Practices]
hub: integrations
description: "Design HRMS automation around the business event and its outcome. Test repeated updates, retries and partial failures before relying on a workflow trigger."
faqs:
  - q: "Does triggering an automation prove its action happened only once?"
    a: "No. Repeated updates, retries or overlapping rules can cause additional attempts. Define the intended event identity and verify the destination outcome."
  - q: "Will an automation tool provide duplicate prevention by default?"
    a: "Do not assume that. Check the actual trigger, conditions and receiving action. Some requirements need additional design or development."
  - q: "Should a failed workflow be rerun without investigation?"
    a: "First establish which parts completed and which remain uncertain. Repeating the whole workflow can duplicate work that already succeeded."
---

**Short answer:** Define the intended business event separately from the technical updates that may trigger an HRMS workflow. Record the action it should produce and verify how repeated attempts are handled. A successful trigger is not evidence that the employee outcome happened once, in full or at the appropriate time.

## What does duplicate automation look like in HR?

Consider an illustrative onboarding record that creates an equipment request when a start is confirmed. The coordinator changes the confirmation field, corrects a department and then an integration retries its update after a timeout. Two equipment requests appear for the same employee start.

Each technical execution may follow its configured rule. The failure is that several technical events were interpreted as separate business instructions. The employee and fulfilment team now see duplicate work, and cancelling one request without understanding the cause leaves the next retry ready to repeat it.

This guide describes workflow requirements and acceptance. It does not provide a universal once-only guarantee or imply that an automation product includes every control discussed.

## Which event should the process recognise?

State the business event precisely. “Employee record updated” is broader than “the authorised start confirmation became effective for this onboarding instance”. The latter identifies the transition that justifies the action.

Define a stable reference for the intended action where needed. An employee can have more than one legitimate lifecycle event, so an employee identifier alone may be too broad. A timestamp generated afresh on every attempt may be too narrow to identify a retry.

Odoo's [automation-rule documentation](https://www.odoo.com/documentation/20.0/applications/studio/automated_actions.html) explains triggers, conditions and actions. Verify the available mechanisms in the installed version and model; do not infer a complete duplicate-prevention design from the existence of a trigger editor.

## What should the action record establish?

Keep the intended event and observed outcome connected:

| Question | Evidence to retain |
| --- | --- |
| Why was work requested? | Authorised event and its relevant version |
| Which action was intended? | Employee, lifecycle instance and action type |
| Was it attempted before? | Stable reference and earlier outcome |
| What completed? | Destination record or verified result |
| What remains uncertain? | Failed or unknown step with an owner |
| What may be repeated safely? | Agreed recovery treatment for that step |

Do not use the absence of a local success flag as proof that nothing happened. The destination may have completed an action before the response was lost or before the source saved its final status.

## How should conditions be chosen?

Make conditions reflect the approved business transition and current eligibility. A broad condition such as “employee is active” may match many later edits. Two separately reasonable rules can also overlap when they create the same downstream work.

Review all producers of the action, including scheduled jobs, manual buttons and integrations. Correcting one rule will not prevent duplication if a second route still creates equivalent requests independently.

Keep the rule's purpose understandable. A collection of technical filters without a business explanation becomes difficult to maintain when employee states, fields or lifecycle processes change.

## What does the onboarding example require?

The team identifies the authorised start instance and the equipment request expected from it. A later department correction should update relevant context through the agreed process, not create another initial request automatically.

For a timeout, the recovery route checks the destination for the intended request or uses the receiving service's verified repeat-handling mechanism. If the final state remains unknown, the exception goes to a responsible person. Repeating the creation call until the local screen turns green is not a safe general method.

A different start instance, such as an appropriately defined rehire, may legitimately need new work. The design must distinguish that new instruction from a retry of the original one. Overly broad duplicate suppression can lose valid requests just as overly narrow suppression creates duplicates.

## How do partial failures change recovery?

Suppose a workflow creates an account request, sends an internal notification and updates a coordination record. The first two steps succeed, but the last fails. A full restart may send another message or create another request.

Define the recovery unit. The team may need to resume the failed step, reconcile the existing output or deliberately compensate for an earlier action. The appropriate choice depends on the destination and consequences; a generic automation status does not settle it.

Preserve history during recovery. Deleting evidence of earlier attempts can make the final result harder to explain, especially when people have already acted on a notification.

## What should be tested before release?

Use fictional records to test the original transition, an unrelated later edit, two matching rules, a repeated integration request and a timeout after destination completion. Inspect the actual downstream records, not only the rule's execution count.

Also test a genuinely new lifecycle instance and an event cancelled before its queued action executes. The process should apply the organisation's intended change treatment rather than treating every delayed action as still valid.

For request identity between systems, read [HRMS gateway design](/blog/2026/12/16/hrms-gateways-keep-identity-and-requests-together/). For readiness outcomes, use [HRMS onboarding dependencies](/blog/2026/12/22/hrms-onboarding-make-readiness-visible-by-role/).

*Official Odoo 20 automation sources reviewed on 12 December 2026. The equipment and recovery scenarios are illustrative. No workflow was executed or once-only delivery property established for a live system.*

For help making automation outcomes and recovery reviewable, see [Odoo implementation services](/services/odoo-implementation/).
