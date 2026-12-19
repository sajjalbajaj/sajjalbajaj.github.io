---
layout: post
title: "CRM Activity Targets: Separate Automated and Human Work"
date: 2027-02-19 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Reporting", "Sales Management", "Planning", "Data Quality", "Customer Management", "Team Communication", "Best Practices"]
hub: sales
description: "Separate automated CRM activities from human work before setting targets. Trace creation, completion and review events with a practical counting worksheet."
faqs:
  - q: "Does an activity assigned to a salesperson prove they created it?"
    a: "No. A plan, workflow or another user may have created the assignment. Ownership and creation mechanism answer different questions."
  - q: "Should automated tasks be removed from every report?"
    a: "No. They can represent legitimate planned work. Label their origin and state clearly so the report does not confuse generated assignments with human actions."
  - q: "Can activity totals be used as an employee ranking?"
    a: "Only with a justified purpose and careful context. Task mix, automation, recording practices and actual evidence can make raw counts incomparable."
---

**Short answer:** Separate generated assignments, system state changes and supported human actions before using CRM activity counts as targets. A plan can schedule several tasks without anyone performing them, and one business action can be represented by several records. Define what the measure is intended to recognise before treating the total as staff productivity.

## Which event earns a count?

A sales manager asks for twenty follow-ups per day. One team manually creates reminders, another launches activity plans and a third receives integration-generated tasks. Their dashboards can look very different even when their customer work is similar.

Specify whether the target concerns assigned work, completed work, customer contact attempts or reviewed outcomes. Those are different measures. The [activity completion guide](/blog/2026/12/26/crm-activity-completion-record-the-customer-outcome/) addresses the outcome distinction. This worksheet first establishes who or what generated each counted event.

Do not change the definition after seeing which team appears strongest.

## What can the product generate?

Odoo's [CRM activity documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/optimize/utilize_activities.html) describes activity plans that schedule their configured activities and chaining that can trigger a next activity after completion. Generated activity records are therefore not evidence that all the associated human work already occurred.

The document does not establish a universal provenance report for every integration and custom automation. Inspect the mechanisms in the deployment, and retain an unknown-origin category when history does not support classification.

## Fictional example: the apparent target winner

A fictional team starts a new sales plan. For illustration, the plan creates five assignments for each eligible opportunity. Three opportunities enter it, generating fifteen planned tasks. Another salesperson makes four documented calls and creates reminders manually.

| Observed count | What happened | What the manager can infer |
| --- | --- | --- |
| Fifteen activities created by the plan | Assignments were scheduled | Future workload increased |
| Four call activities completed by a person | The recorded call work was marked complete | Inspect the relevant outcome evidence |
| Two next tasks created by chaining | A configured transition occurred | Two new assignments exist |
| One imported completed activity | Historical state was loaded | It may not be work performed today |

Adding every row as “today's human follow-ups” would mix workload, history and actions. Excluding all plan-generated tasks forever would also be wrong when staff later perform the associated work.

## Copyable counting contract

| Metric | Event that qualifies | Origin to retain | Date basis | Duplicate or imported handling | Evidence sampled | Exclusions visible |
| --- | --- | --- | --- | --- | --- | --- |
| [Assigned workload] | [New open assignment] | [Plan/user/integration/unknown] | [Creation] | [Defined rule] | [Sample tasks] | [Cancelled or superseded] |
| [Performed work] | [Supported action state] | [Origin plus performer where known] | [Relevant action date] | [Separate history] | [Outcome source] | [Unproven completion] |

Use distinct metrics rather than forcing every event into a single productivity score. A workload measure can include generated tasks while a performed-work measure applies different evidence and dates.

## Where can duplicate counting appear?

A workflow may create a task for the salesperson and a review task for the manager. Both can be legitimate, but they represent different roles in one customer action. A synchronised external calendar entry can also appear alongside the CRM reminder.

Trace a small set end to end. Do not deduplicate merely because subjects match; two separate calls can share a template title. Conversely, different titles can refer to the same meeting. Stable references and actual process relationships are stronger evidence.

## What happens when automation changes mid-period?

Annotate the change date and affected population. If a new plan creates more tasks per opportunity, a rise in assignment counts can be a configuration effect rather than increased selling effort. Compare equivalent definitions or show the periods separately.

A retrospective recalculation may be impossible if origin evidence was not retained. State that limitation instead of assigning old activities to mechanisms by guesswork. Improve future recording only after establishing a legitimate measurement purpose.

## How should a target be accepted?

Test a manually created task, a plan-generated task, a chained next step and an imported historical item. The report should distinguish creation from performance and explain where each appears.

Ask staff whether the target would encourage splitting one useful action into several empty updates. Review the effect before attaching commercial or personnel consequences. A well-defined count makes the workload understandable; it does not prove effort, customer value or individual effectiveness on its own.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
