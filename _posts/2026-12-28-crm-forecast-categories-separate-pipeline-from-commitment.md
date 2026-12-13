---
layout: post
title: "CRM Forecast Categories: Separate Pipeline from Commitment"
date: 2026-12-28 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales", "Reporting", "Sales Management", "Planning", "Customer Management", "Best Practices", "Business Intelligence"]
hub: sales
description: "Define CRM forecast categories using buyer evidence and timing. Keep active pipeline, likely decisions and commitments distinguishable in a sales review."
faqs:
  - q: "Is a CRM stage automatically a forecast commitment?"
    a: "No. A stage describes the process state under its definition. A commitment category needs an agreed evidence standard and a realistic decision period."
  - q: "Can weighted pipeline be added to committed value?"
    a: "Only under a model that explicitly avoids overlap. The same opportunity should not be counted twice merely because two views use different labels."
  - q: "Does Odoo provide every proposed category in this guide?"
    a: "No such claim is made. Odoo documents expected closing and weighted calculations; custom forecast categories require a verified design in the installed environment."
---

**Short answer:** Define forecast categories by the evidence and planning question they represent. Keep active opportunities, plausible near-term outcomes and a supported commitment distinct. A stage, probability or expected closing date can inform the review without independently proving that a customer has committed to buy.

## What question should a category answer?

A sales manager may want to know the total active market opportunity, the deals realistically under consideration this month and the minimum outcome the team is prepared to explain as a commitment. Those are different views of the same underlying work.

Write the category definitions before drawing a dashboard. If one manager uses “commit” for a verbal indication and another requires a defined approval milestone, the combined report will not have one meaning. More precise formatting cannot repair that inconsistency.

Odoo 20's [Forecast documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/forecast_report.html) describes expected closing dates and prorated revenue. It does not establish that every classification proposed here is available as a standard category. This guide defines a business reporting method that needs its own supported implementation.

## Which evidence should distinguish the categories?

Use a manageable set with clear entry and review rules. For example, active pipeline can include valid opportunities still undergoing discovery. A stronger near-term category might require a confirmed decision process and evidence that the timing remains plausible. A commitment category needs the business's approved standard, with unresolved assumptions visible.

| Review dimension | Evidence to inspect | Assumption to avoid |
| --- | --- | --- |
| Requirement | The buyer's current need and proposal scope | An old enquiry is still an active purchase |
| Decision process | Known next approval or selection step | A friendly contact controls the purchase |
| Timing | Current buyer or process evidence | Moving a date makes the deal more likely |
| Commercial uncertainty | Outstanding conditions and their owner | A high entered probability removes conditions |

The example labels are not a universal sales methodology. Choose terms the team can apply consistently and explain to the people using the report.

## What does an illustrative forecast review show?

A team has three opportunities in the same Proposal stage. One awaits an initial buyer review, one is in a documented purchasing decision due this month and one has a material technical question unresolved. The stage alone does not tell management how each belongs in the near-term outlook.

The review separates the evidence instead of assigning the same commitment status to all three. A later customer response can change the classification without requiring the business to pretend that the earlier estimate was certain.

Contrast an opportunity whose expected date changes only because the month ended. That administrative adjustment should prompt a timing review. It is not new evidence of customer readiness.

## How should category totals be reconciled?

Identify whether categories are mutually exclusive or nested. If the committed opportunities are already included in the full pipeline, adding both totals overstates the combined opportunity base. Make the relationship clear on the report.

Preserve one stable opportunity reference across views. Keep the amount convention and reporting period consistent. A first-year contract value and a monthly recurring amount should not be combined silently; use the [deal value guide](/blog/2026/12/19/crm-deal-values-separate-amount-timing-and-commitment/) to establish that definition first.

## What should the manager challenge?

Ask what changed since the previous review and which fact supports the current category. A category should not become a punishment or a target users must satisfy regardless of evidence. Otherwise the process encourages optimistic relabelling and conceals uncertainty.

Keep exceptions named and owned. An opportunity can remain worth pursuing while being unsuitable for this month's commitment. The purpose is a more useful planning conversation, not eliminating every uncertain deal from the CRM.

## How should the classification be tested?

Give several reviewers the same representative opportunities and the written definitions. Compare their category choices and reasons. Disagreement may reveal an unclear rule, missing customer facts or a genuine judgement that should be recorded.

Check that the saved view and export use the intended fields, dates and filters. Ask management to reproduce a small total from the underlying opportunity list. The report is ready when people can explain both inclusion and exclusion without relying on the chart's appearance.

For flow analysis rather than near-term classification, read [pipeline bottleneck diagnosis](/blog/2026/12/10/crm-pipeline-bottleneck-analysis/). Keep forecast confidence, amount and operational stage distinct enough to review honestly.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
