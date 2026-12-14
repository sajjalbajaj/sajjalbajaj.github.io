---
layout: post
title: "HRMS KPI Changes: Preserve Historical Comparisons"
date: 2027-01-22 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Reporting, Data Analytics, Performance Management, Employees, Data Quality, Best Practices]
hub: hr
description: "Compare HRMS KPIs using their metric versions, populations and exclusions. Explain a definition change before presenting an apparent workforce improvement."
faqs:
  - q: "Can the same KPI name conceal a changed calculation?"
    a: "Yes. A denominator, time boundary, exclusion or source change can alter meaning while the label stays the same. Preserve the relevant definition version."
  - q: "Should old KPI results always be recalculated under the new definition?"
    a: "Not automatically. Decide whether a restated comparison is useful and supported by available evidence, while preserving the originally issued figures and their definitions."
  - q: "Does a higher value after a metric change prove employee performance improved?"
    a: "No. Establish comparability and other relevant context before attributing a difference to performance. The changed calculation itself may explain the movement."
---

**Short answer:** Compare workforce KPIs only after identifying their definitions, populations and relevant versions. A changed denominator or exclusion can create an apparent improvement without any change in work. Preserve the originally issued results and explain any restated comparison rather than presenting unlike calculations as one continuous trend.

## How can a KPI improve without operational improvement?

In an illustrative HR service report, “requests completed on time” originally includes every request due in the period. A later version excludes cases waiting on another team. The displayed percentage rises, and a presentation attributes the increase to better team performance.

The work may have improved, stayed the same or worsened. The new percentage alone does not establish which. Part of the change comes from a different population in the denominator.

This article focuses on definition changes. The earlier [scorecard guide](/blog/2026/12/30/hrms-scorecards-check-what-a-metric-rewards/) addresses incentives and what a metric rewards within one definition.

## Which parts of the definition need a version?

Record enough information to reproduce the measure's meaning, not only its formula name:

| Definition element | Example change |
| --- | --- |
| Population | All due requests becomes only closed requests |
| Numerator | Completed before deadline becomes closed at any point |
| Denominator | Waiting cases are removed |
| Time boundary | Due date changes to completion date |
| Exclusions | Certain teams or case types disappear |
| Source and status mapping | A new system classifies completion differently |

A small configuration edit can be a material definition change. Treating it as a technical correction should not prevent the reporting owner from assessing its impact on interpretation.

## How should a proposed metric revision be reviewed?

Explain the problem the revision is intended to solve. A legitimate exclusion may make a metric more useful for one purpose while making it less comparable with earlier reports.

Identify the intended decision and audience. A team-management indicator and an organisation-wide service-outcome measure may need different scopes. Avoid making one metric serve both purposes without explaining the limitation.

Have the responsible owner approve the new definition and its effective reporting period. Record what will be communicated about the break in comparability. A more useful measure is still a changed measure.

Odoo's [export and import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) provides a related data-extraction context. It does not establish a versioned KPI repository or validate the meaning of a custom report. This article treats KPI Studio as a requested capability and describes requirements to verify in the actual reporting design.

## What would a worked comparison reveal?

Suppose an illustrative old report includes twenty due requests, with fifteen completed on time. Its result is 75%. The new definition excludes five waiting requests, leaving fifteen included cases, all completed on time. It now reports 100%.

These figures describe the same underlying example under different definitions. The twenty-five-percentage-point difference does not establish a corresponding improvement in employee performance.

A useful review shows both definitions and the effect of the exclusion. It also asks whether waiting requests should be reported separately so the service consequence remains visible. Excluding them from a team-control measure should not make them disappear from the organisation's view of unresolved work.

## When is a restated historical series appropriate?

A restated series can help compare periods under one definition if the historical evidence supports the calculation. Identify the restated version and preserve the original issued series.

Do not fabricate missing historical fields to create a neat trend. If the new exclusion cannot be reconstructed reliably, state that earlier periods are not directly comparable or provide an appropriately qualified comparison.

The [snapshot-report guide](/blog/2027/01/13/hrms-snapshot-reports-stop-rewriting-past-headcount/) addresses preserving what was issued. A KPI-definition revision adds another dimension: even unchanged source records can produce a new meaning.

## What should dashboard users see?

Provide an accessible explanation of the definition and material changes. A chart annotation, version reference or supporting note can make a discontinuity understandable without overwhelming the ordinary view.

Keep tooltips and exported files consistent with the displayed metric. An updated dashboard paired with an old spreadsheet definition can recreate the confusion in another channel.

Avoid silently applying the new metric to employee targets or completed assessments. Any change to performance expectations needs its own authorised process, as discussed in [preserving review baselines](/blog/2027/01/03/hrms-goals-preserve-the-review-baseline/).

## What should acceptance testing establish?

Use a fictional dataset with included, excluded, late and waiting cases. Calculate the old and proposed measures independently and identify why they differ. Have another reviewer reproduce the result from the documented definition.

Test the effective transition period, exports and any restated historical series. Confirm that the original issued values remain distinguishable from later calculations.

The outcome should be an explainable measure whose changes do not impersonate changes in workforce performance. A consistent label and a precise percentage cannot establish comparability when the underlying question has changed.

*Official extraction scope reviewed on 13 December 2026. The twenty-request example is illustrative arithmetic, not a measured improvement or a recommended performance target.*
