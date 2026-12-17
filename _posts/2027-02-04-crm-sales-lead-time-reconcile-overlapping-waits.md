---
layout: post
title: "CRM Sales Lead Time: Reconcile Overlapping Waits"
date: 2027-02-04 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Reporting", "Planning", "Data Quality", "Activities", "Business Intelligence", "Best Practices"]
hub: sales
description: "Reconcile overlapping waits in CRM sales lead time. Use a worksheet separating elapsed duration from customer waits, internal waits and effort."
faqs:
  - q: "Can customer and internal waiting days always be added?"
    a: "No. The intervals can overlap. Reconcile their union before subtracting them from an elapsed period, and preserve the category overlap for diagnosis."
  - q: "Does elapsed time outside recorded waits equal salesperson effort?"
    a: "No. It is only time not classified as waiting under the selected evidence. Actual working effort needs its own appropriate records and definition."
  - q: "Does Odoo automatically reconstruct this interval worksheet?"
    a: "No such capability is assumed. Its pipeline reporting provides relevant analysis views, but the proposed waiting ledger requires adequate event evidence and a verified implementation."
---

**Short answer:** Reconcile sales waiting time as dated intervals, because customer and internal waits can overlap. Keep total elapsed duration, the union of recorded waits and actual effort as different measures. Subtracting two overlapping wait totals independently can make a sales cycle appear shorter without explaining what the team actually did.

## Which duration is being measured?

An opportunity can remain open while a buyer reviews funding, a technical team assesses feasibility and a salesperson prepares another part of the proposal. These events can happen concurrently.

Choose the boundaries of the sales-cycle question: first qualified entry to proposal, proposal to decision or another defined interval. Use a consistent calendar or working-time basis. A report mixing calendar days with scheduled working days will not reconcile merely because all its columns are labelled “days”.

The existing [pipeline bottleneck guide](/blog/2026/12/10/crm-pipeline-bottleneck-analysis/) identifies outstanding decisions. This article supplies an interval method for measuring waits without counting overlap twice.

## What evidence supports a waiting interval?

A recorded request can establish when the team began waiting for an answer. A response may establish its end. A current stage labelled “waiting” does not necessarily reconstruct when the condition started or whether several conditions were active.

Odoo's [Pipeline Analysis guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/win_loss.html) describes reporting views and date filters. It does not establish a complete native clock that classifies customer and internal waiting for every opportunity.

Use the proposed worksheet only where evidence supports the intervals. Mark uncertain start or end times instead of inventing a precise duration.

## Worked example: twelve elapsed days

The following fictional example uses elapsed days on one shared time basis. Each interval includes its start and excludes its end, so adjacent boundaries do not add another day.

| Event | Start | End | Duration |
| --- | ---: | ---: | ---: |
| Overall interval | Day 0 | Day 12 | 12 |
| Internal feasibility wait | Day 2 | Day 6 | 4 |
| Customer information wait | Day 4 | Day 9 | 5 |
| Overlap of the two waits | Day 4 | Day 6 | 2 |

Adding the two waits gives nine category-days, but only seven distinct elapsed days were covered by a wait: 4 + 5 - 2 = 7. The interval from Day 2 to Day 9 is the union in this simple case.

Twelve minus seven leaves five elapsed days not classified as waiting by this ledger. It does not establish five days of labour, productive selling or avoidable delay. The salesperson may have done useful work during some waiting intervals and may have no recorded effort during other intervals.

## Why keep the category totals if they overlap?

The internal four-day wait and customer five-day wait still answer useful process questions. They identify the decisions outstanding and the owners involved. The problem occurs when those overlapping totals are presented as additive portions of the overall timeline.

Keep two views: category exposure for diagnosis and non-overlapping elapsed coverage for reconciliation. Label both so a manager does not add them again in a presentation.

For several disjoint waits, combine the intervals appropriately rather than assuming one continuous wait from the earliest start to the latest end. A gap where no wait is recorded should not disappear inside a broad minimum-to-maximum span.

## Copyable interval worksheet

Use a row for each supported waiting condition:

| Opportunity | Wait condition | Start evidence/time | End evidence/time | Calendar basis | Owner | Known gap |
| --- | --- | --- | --- | --- | --- | --- |
| [Reference] | [Specific unanswered decision] | [Source and timestamp] | [Source and timestamp or open] | [Elapsed or defined working time] | [Responsible role] | [Uncertainty] |

Then add a reconciliation block:

| Reconciliation item | Value to calculate |
| --- | --- |
| Overall interval | [Defined start to cutoff or decision] |
| Total by wait category | [Retained separately, may overlap] |
| Union of supported waits | [Distinct covered duration] |
| Time not classified as waiting | [Overall minus union] |
| Effort | [Separate measure, if evidenced] |

The filled example above demonstrates the arithmetic. Use an appropriate controlled record for real opportunities rather than placing customer conversations in an unrestricted worksheet.

## Which exceptions change the interpretation?

An open wait needs a stated observation cutoff. A response received in another channel may end the actual wait earlier than the CRM update. Identify the relevant event rather than treating import time as the business event automatically.

A paused project or a deliberately scheduled future decision can also look like delay. Record why the interval exists before treating its duration as poor performance.

Where the customer supplied incomplete information, the first response may not end the defined wait. Apply the agreed completion condition consistently and preserve the distinction between receiving something and resolving the question.

## What should the team change after the calculation?

Use the timeline to investigate a specific dependency. A lengthy internal review can require clearer inputs or specialist capacity. A deliberate buyer timetable may require a more realistic forecast rather than more chasing.

Do not claim that removing every recorded wait would shorten the cycle by the sum of category totals. Some waits overlap, some are necessary and the work can change when a dependency changes.

## What evidence accepts the method?

Test overlapping, adjacent and separated intervals, plus one open wait and one uncertain timestamp. A second reviewer should reproduce the distinct duration and explain why it differs from the category sum.

The useful result is a defensible timeline and a more precise process question. It does not prove labour effort, establish a causal delay saving or certify that the CRM retains every needed event.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
