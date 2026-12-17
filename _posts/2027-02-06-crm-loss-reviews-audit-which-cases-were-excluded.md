---
layout: post
title: "CRM Loss Reviews: Audit Which Cases Were Excluded"
date: 2027-02-06 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Reporting", "Data Quality", "Data Analytics", "Lead Management", "Customer Management", "Best Practices"]
hub: sales
description: "Audit exclusions before reviewing CRM losses. Reconcile the eligible cases, evidence and selected sample so missing records do not become a false trend."
faqs:
  - q: "Does a review of complete closing notes represent every lost opportunity?"
    a: "Not necessarily. Selecting only records with good notes can exclude the cases where the process failed to capture evidence. State the population and exclusions explicitly."
  - q: "Should records without enough evidence be removed from the report?"
    a: "They can be separated from a particular qualitative analysis, but their number and reason should remain visible. Missing evidence is itself a finding, not a confirmed commercial reason."
  - q: "Can this worksheet establish a market trend from a few losses?"
    a: "No. It supports a transparent case review and investigation priorities. Broader conclusions require suitable data and an appropriate analytical method."
---

**Short answer:** Reconcile the eligible loss population with the cases actually reviewed before interpreting the findings. Record which opportunities were excluded, why their evidence was unavailable and whether exclusions are related to the problem being investigated. A neat set of complete closing notes can conceal the records most in need of process review.

## Which cases did the reviewer never see?

A manager asks for recent losses with a clear customer explanation. The resulting sample contains well-documented late-stage bids. Early closures, archived records and unanswered proposals with blank notes disappear from the discussion.

The sample can answer a limited question about those documented cases. It cannot automatically describe the full loss population or explain why the missing cases ended.

The existing [lost-reason guide](/blog/2026/11/13/odoo-crm-lost-reasons-review/) addresses the meaning of reasons. This worksheet examines the selection boundary before those reasons are compared.

## What does the product filter actually select?

Odoo's [Pipeline Analysis guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/win_loss.html) distinguishes active, lost and archived filtering and notes that not every archived opportunity is lost. Odoo's [loss guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/pipeline/lost_opportunities.html) also states that lost reasons and closing notes are optional.

These details make the selected population important. A filter for active records or non-empty notes can omit relevant losses. Conversely, including all archived records can add cases that do not meet the agreed loss definition.

No native statistical sampling or automatic explanation of missing notes is claimed here.

## Worked example: twelve eligible cases, five discussed

The following fictional review defines twelve opportunities as eligible under its period and loss rule:

| Review path | Count | Interpretation |
| --- | ---: | --- |
| Complete evidence selected for discussion | 5 | Qualitative findings apply to these cases |
| Blank closing note | 3 | Commercial explanation remains unsupported |
| Relevant archived records omitted by the initial view | 2 | Selection/filter gap to correct |
| Evidence access unresolved | 1 | Appropriate restricted review needed |
| Owner unavailable at first review | 1 | Follow-up still pending |

The counts reconcile to twelve. The five discussed cases are not presented as a representative explanation of all twelve. Nor are the other seven assigned the same reason simply to make the chart complete.

A later review can resolve some gaps, but the original selection and review date should remain understandable. These are invented counts, not a measured loss pattern.

## Copyable exclusion register

Use one row per eligible opportunity, or a controlled summary linked to the complete list:

| Case reference | Eligible under definition? | Selected? | Exclusion reason | Evidence status | Next owner/action |
| --- | --- | --- | --- | --- | --- |
| [Stable record] | [Yes/no and basis] | [Yes/no] | [Specific reason, not a loss label] | [Available, restricted, missing or pending] | [Accountable follow-up] |

At the top, state the eligibility rule, observation period, user/access context and selection method. Keep any deliberate subgroup, such as submitted tenders, distinct from the whole pipeline.

This is an actual worksheet structure to copy, not a promised report download. Protect real case details under the normal access policy.

## Which exclusion patterns deserve investigation?

If missing notes concentrate in early closures, the team may need to investigate qualification or recording practice. If archived cases vanish from a standard review view, the filter needs attention. If one team's cases are inaccessible, the appropriate review route may differ from the general meeting audience.

Do not assume the missing population has worse commercial outcomes than the selected group; it is already a loss review. The question is whether explanations and process circumstances differ in ways the selected sample cannot establish.

An exclusion can be legitimate. A duplicate administrative record may not represent another buying decision. Preserve that reason rather than keeping every identifier in the denominator indiscriminately.

## How should restricted evidence be handled?

Provide an appropriately scoped review by authorised people or an approved summary. Do not broaden access to every private attachment merely to complete a management table.

A summary should distinguish a supported finding from an unavailable detail. If the evidence cannot be shared, the general review may retain only the relevant outcome and limitation.

Avoid copying the restricted material into the exclusion register itself. The register can identify the accountable route without recreating the exposure.

## What should the review conclude?

Separate findings from the discussed cases, findings about the selection process and unresolved questions. A useful action may be improving capture or correcting the view before commissioning a larger commercial investigation.

Do not transform three similar anecdotes into a universal pricing rule. The worksheet makes the evidence boundary clearer; it does not eliminate uncertainty about a small or selectively available population.

## What evidence accepts the method?

Test a documented loss, blank note, archived non-loss, restricted case and genuine duplicate. Two reviewers should reproduce the eligible total and explain why each case was or was not discussed.

The result should show what the review actually covered. It does not certify representativeness, prove market causation or replace the case-level evidence needed for a specific commercial decision.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
