---
layout: post
title: "HRMS Cutover: Handle Requests Started in the Old System"
date: 2027-02-13 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, ERP Implementation, Employees, Activities, Data Quality, Best Practices]
hub: hr
description: "Plan HRMS cutover for requests in progress. Use a boundary register for decisions, evidence, employee reply routes and ownership across both systems."
faqs:
  - q: "Should every open employee request be recreated in the new HRMS?"
    a: "Not automatically. Decide the appropriate route from its state, evidence, required authority and supported migration options. Recreating can duplicate work or lose decision history."
  - q: "Does closing the old ticket establish that the new process accepted it?"
    a: "No. Verify the receiving record, ownership and remaining decision. Closure and accepted continuation are separate events."
  - q: "Can an old approval be treated as approval of changed new-system values?"
    a: "Do not assume that. Preserve the approved scope and version, and obtain the required review where the request changes materially."
---

**Short answer:** Define how each in-progress request continues across cutover according to its actual state. Preserve the decision basis, source references, responsible owner and employee reply route. Migration should not turn a pending request into an approved one or create two independent workflows for the same obligation.

## Why does launch create an orphaned request?

A fictional employee submits a request before cutover. The old system holds a partial decision and a question awaiting the employee's reply. The migration imports a summary into the new HRMS, closes the old case and sends a new acknowledgement.

The employee replies to the old notification. Nobody monitors that route, and the new owner assumes the evidence was already supplied. Both systems contain records, but neither is progressing the actual outstanding question.

This article addresses in-flight work, not selecting historical archives. The [history-placement guide](/blog/2027/02/06/hrms-migration-choose-live-history-or-an-archive/) supports that separate decision.

## Which request states need explicit treatment?

Inventory meaningful states before choosing a migration method. A merely submitted request differs from one with a scoped approval, external execution underway or an unresolved employee response.

| State at the boundary | Decision required |
| --- | --- |
| Received, not reviewed | Who accepts initial review after cutover? |
| Awaiting employee evidence | Where must the employee reply? |
| Partially approved | Which authorised scope must remain distinguishable? |
| Approved, not executed | Who may perform the outstanding action? |
| External action underway | Which source establishes its eventual outcome? |
| Disputed or unclear | Who reconstructs the supported position? |

Do not force these states into one generic migrated status if that obscures the next action.

## What can application references establish?

The [Odoo 20 import and export documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) explains data-transfer mechanisms. The [Activities reference](https://www.odoo.com/documentation/20.0/applications/essentials/activities.html) describes assigned follow-up work tied to records.

Neither proves that imported request summaries preserve approval authority, message threading or external outcomes. Verify the actual migration, mail and workflow design. An activity created successfully is not evidence that its assignee accepted the original obligation.

The process choices below are proposed requirements, not a claim that every state can be migrated natively.

## Which cutover register can be used?

Complete the record before moving the request and verify the receiving outcome afterwards:

| Field | Boundary entry |
| --- | --- |
| Stable request and source reference | ______ |
| Supported current state and version | ______ |
| Decision already made and its scope | ______ |
| Outstanding evidence or execution | ______ |
| Continue old, migrate or other authorised route | ______ |
| Receiving owner and acceptance | ______ |
| Employee reply route and communication | ______ |
| Duplicate-processing control | ______ |
| Source closure condition | ______ |
| Reconciliation result and exception owner | ______ |

The route should follow the actual requirement and capabilities. There is no universal instruction to keep all requests old or recreate all requests new.

## What happens in the unanswered-question example?

The team identifies the specific evidence still awaited and the old communication reference. They establish a supported continuation route and confirm who will monitor it.

If the request moves, the employee receives an accurate reference and reply instruction through the approved process. The receiving owner sees that the evidence is pending rather than treating the summary as a completed decision.

The old route is closed or monitored according to the agreed transition design. It should not continue accepting unowned replies while the organisation claims the request migrated successfully.

## How should partial decisions remain intact?

A decision authorising only part of a request must not become a general approved status in the new system. Preserve what remains undecided and which evidence supports the accepted portion.

If source evidence is unclear, route it for reconstruction rather than manufacturing a definitive status. A cutover deadline does not increase the authority of an ambiguous note.

The [changed-request approval guide](/blog/2026/12/21/hrms-approvals-recheck-a-changed-request/) explains why earlier authorisation cannot automatically cover a materially changed request. Apply that boundary when migrating values or recreating work.

## Which duplicate risks deserve testing?

A retry can recreate a receiving request, while the old system may still run a scheduled action. External execution could therefore occur twice even when the employee sees only one open case.

Identify the stable business obligation and which system owns each remaining effect. Verify repeated import and late source updates in an appropriate test environment.

Do not assume deleting the duplicate record reverses an already sent message or external action. Any required correction follows its own authorised process.

## What establishes cutover acceptance?

Use fictional requests from each material boundary state, including a reply arriving after migration and a request changed during the cutover window. Trace the next action through the actual test routes.

Check receiving ownership, decision scope and communication separately from row counts. An imported population can be numerically complete while every awaiting-response request is unusable.

The transition is ready when each in-flight request has one understandable continuation and every unresolved exception has an owner. Two records with matching titles are not enough to establish continuity of the employee's actual work.

*Official transfer and activity text re-read on 17 December 2026 from retained December sources. Requests are fictional; no cutover, source closure, message routing or live execution was performed.*
