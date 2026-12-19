---
layout: post
title: "CRM Review Packs: Connect Decisions to Follow-Up Work"
date: 2027-02-23 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Customer Management", "Team Communication", "Quality", "Best Practices"]
hub: sales
description: "Connect weekly CRM review decisions to the work they authorise. Carry unresolved evidence and superseded actions forward without adding another dashboard."
faqs:
  - q: "Is a meeting action the same as a sales decision?"
    a: "No. A decision states the chosen position or permitted next step. An action assigns work to carry it out or obtain missing evidence. One decision can create several actions."
  - q: "Should unresolved items appear in every review forever?"
    a: "No. Give them an owner, evidence need and review condition. Close or supersede them explicitly when the underlying decision changes."
  - q: "Does an activity marked done prove the meeting decision was fulfilled?"
    a: "Not necessarily. Verify the required result and whether the action still relates to the current decision. Completion can record an attempt without resolving the original uncertainty."
---

**Short answer:** Build a weekly CRM review pack around decisions, the evidence supporting them and the actions that follow. Retain a reference connecting each action to its decision, then show whether the decision remains current at the next meeting. A completed task list is not enough when nobody can explain what the work was intended to establish.

## What should survive the meeting?

A review can contain sensible discussion and still leave ambiguous instructions. “Follow up”, “revise forecast” and “send proposal” may enter three separate task lists without identifying the shared decision or remaining uncertainty.

Write the decision in ordinary language. For example: keep the opportunity outside the current commitment view until the buyer confirms the delivery window. That decision may create a customer clarification and an internal forecast update, but the two actions should not be mistaken for two separate customer commitments.

The [dashboard reconciliation guide](/blog/2027/01/03/crm-dashboards-reconcile-the-number-before-the-meeting/) checks the figures entering a meeting. This article preserves the decisions coming out of it.

## Which product mechanism can carry the work?

Odoo's [CRM activities guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/optimize/utilize_activities.html) describes follow-up tasks associated with leads and opportunities. Tasks can support execution, but they do not automatically supply the decision rationale or prove that a completed action resolved the original issue.

The proposed decision-to-action map can be implemented through an appropriate supported record or controlled worksheet. No native meeting governance or immutable decision register is assumed.

## Fictional review: three actions, one uncertainty

A fictional supplier reviews a large equipment opportunity. The buyer's installation window is unclear, so the meeting decides not to represent delivery timing as committed. It assigns a salesperson to clarify the date and an operations planner to review capacity once that answer arrives.

| Record | State after meeting | What the next review should establish |
| --- | --- | --- |
| Decision D-12 | Delivery timing remains uncommitted | Does new evidence justify changing it? |
| Action A-31 | Ask buyer for the required window | What answer, if any, was obtained? |
| Action A-32 | Review capacity after buyer clarification | Has the prerequisite arrived? |
| Forecast update A-33 | Reflect the current decision | Does the reported classification match D-12? |

A-31 can be marked complete after a call attempt while the answer remains unknown. That should not automatically release A-32 or reverse D-12. The actual outcome, not the ticked task, determines the next decision.

## Copyable weekly decision map

| Decision reference and date | Position or permitted action | Supporting evidence/gap | Linked work and owner | Review condition | Current, closed or superseded | Successor decision |
| --- | --- | --- | --- | --- | --- | --- |
| [D-reference] | [Concise business decision] | [Source or uncertainty] | [Action references] | [Date/event] | [Explicit status] | [Reference if replaced] |

A decision can remain unchanged when actions produce no new information. Record that explicitly. Rewriting the same decision as new every week makes it harder to see how long an uncertainty has remained unresolved.

## How should superseded work be handled?

If the buyer cancels the installation project, the earlier capacity action may no longer make sense. Retire or redirect it with a reference to the changed decision rather than leaving it overdue or marking it completed as though the capacity review happened.

Likewise, an action assigned to another employee should preserve the decision context. A new owner who sees only “call customer” may repeat a question already answered or communicate an outdated promise.

Use the [coaching review method](/blog/2027/02/19/crm-sales-coaching-review-a-deal-without-rewriting-it/) when the decision changes through a challenge to the salesperson's assessment. Keep original and revised reasoning distinguishable.

## How much detail belongs in the pack?

Include enough to choose the next action and trace important evidence. Avoid copying full customer email chains or sensitive commercial terms into a widely circulated meeting file. Use appropriate references and access.

A concise pack can show decisions requiring attention, overdue evidence and items ready to close. It need not reproduce the entire CRM database or turn every low-impact task into a formal approval.

## What demonstrates a working review loop?

Trace one decision from the first meeting to its actions and the next observation. Include a no-response case and a superseded-action case. Another authorised reviewer should understand why the current position remains valid or why it changed.

The outcome is continuity between review and execution. It does not prove that meetings improve sales, that every task was necessary or that a documented decision will produce the forecast result.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
