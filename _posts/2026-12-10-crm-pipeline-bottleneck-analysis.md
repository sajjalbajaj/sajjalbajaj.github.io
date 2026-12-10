---
layout: post
title: "CRM Pipeline Bottlenecks: Find Where Deals Stall"
date: 2026-12-10 09:00:00 +0530
tags: [CRM, Odoo, Odoo 20, Sales, Sales Management, Lead Management, Reporting, Data Analytics]
hub: sales
description: "Find CRM pipeline bottlenecks using deal cohorts, stage evidence and next actions. Separate slow decisions from weak qualification and misleading totals."
faqs:
  - q: "Does a crowded CRM stage prove there is a bottleneck?"
    a: "No. A large stage can reflect a recent increase in enquiries, a naturally long buying step or old records that were not updated. Compare entry volumes, age and customer evidence."
  - q: "How should stage conversion be calculated?"
    a: "Define a cohort and count how many of its opportunities reach the next agreed milestone within a stated observation period. Dividing today's stage totals does not measure a historical conversion rate."
  - q: "Does Odoo Pipeline Analysis contain a complete stage event history?"
    a: "Do not assume that a current pipeline report supplies every historic transition needed for a custom funnel calculation. Verify the available records and use a controlled event capture or snapshot method when required."
---

**Short answer:** Find a CRM pipeline bottleneck by examining a defined group of opportunities, the evidence required to progress and the next decision still outstanding. A crowded column alone is insufficient. Separate records that genuinely await a customer decision from weakly qualified deals, missing updates and internal delays.

## What question should the pipeline review answer?

“Why do we have so many proposals?” is a starting point, not a diagnosis. A manager needs to know which proposals received customer attention, which are awaiting an internal revision, and which have no meaningful next conversation.

This guide focuses on analysing flow after stages exist. Use the [pipeline setup article](/blog/2026/09/24/how-to-set-up-crm-pipeline-odoo/) to design the stages themselves. The analysis method can be used with other CRM systems; product reporting references below are for Odoo 20.

Odoo's [Pipeline Analysis documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/win_loss.html) describes graph, pivot, cohort and list views with filters. Check the active user and date filters before presenting totals. The proposed funnel investigation is an additional business analysis, not a claim that a standard report automatically reconstructs every stage transition.

## How do you avoid misleading conversion rates?

Suppose today's pipeline contains 40 qualified opportunities and 20 proposals. Dividing 20 by 40 gives 50%, but it does not establish that half of those qualified opportunities became proposals. The proposals may belong to an earlier group, and some of the qualified opportunities may have arrived yesterday.

Instead, define a cohort such as all enquiries accepted as qualified during a particular month. Keep their identities fixed, follow the same milestone definitions and record how many progress within the observation window. Mark cases that are still open rather than treating them as lost.

Use historical stage events only when their completeness has been verified. If the CRM does not retain the needed history, start a dated snapshot or approved tracking process for future analysis. Do not invent transition dates by copying the current stage back across earlier months.

## Which evidence distinguishes the causes?

| Symptom | Evidence to inspect | Likely next action |
| --- | --- | --- |
| Many proposals without a response | Sending record and agreed review meeting | Confirm receipt and a useful next conversation |
| Technical reviews take a long time | Outstanding questions and specialist workload | Assign a technical decision owner |
| Deals sit in negotiation | Actual unresolved commercial points | Decide which terms can be changed |
| Expected closing dates keep moving | Buyer evidence and prior date assumptions | Reassess the forecast rather than shifting every card |
| Salespeople disagree about qualification | Notes supporting the same entry condition | Clarify the qualification decision |

The table is a diagnostic aid. A missing activity can be a missing record of completed work, so ask the owner before deciding the customer was ignored.

## What does a cohort example reveal?

Consider an illustrative group of 60 qualified opportunities. By the agreed review date, 36 have reached a proposal and 24 have not. Proposal progression within that window is 36 / 60, or 60%.

Inspecting the remaining 24 reveals three different groups: ten still lack a confirmed requirement, eight await specialist feasibility work, and six have no agreed next step. These are not one bottleneck. The first group raises a qualification question, the second a capacity question, and the third an ownership question.

Assign a different action to each group and review the same cohort again. A later increase in proposal count is useful only if the proposals meet the same milestone definition. Sending low quality proposals simply to move cards would improve the apparent number while weakening the process.

## How should pipeline findings affect the forecast?

Odoo's [Forecast report](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/forecast_report.html) organises opportunities around expected closing dates. That is a planning view, not confirmation that a buyer has committed.

When a bottleneck changes the likely decision date, update the underlying assumption and record why. Keep an opportunity's value, probability and timing as separate judgements. A large deal can be real but unlikely to close this month; moving its date without reviewing the customer evidence hides that distinction.

## What should the next review contain?

Bring the cohort definition, observation window, record list and a small number of explained exceptions. Review whether the assigned actions removed the actual blocker. Compare similar sales motions separately where their buying cycles differ substantially.

If people spend the entire meeting arguing about which records count, resolve the definitions before commissioning another dashboard. Consistent measurement makes later automation more useful.

For the operating habits behind the records, read [CRM activities and reporting](/blog/2026/08/20/activities-forecasting-and-reporting-in-odoo-crm/) and [CRM lost reasons](/blog/2026/11/13/odoo-crm-lost-reasons-review/).

*Official Odoo 20 reporting references were checked on 10 December 2026. The cohort calculations and investigation categories are original illustrative examples; no live reporting test is claimed.*

For a practical review of pipeline definitions and reporting, see [Odoo consulting services](/services/odoo-consulting/).
