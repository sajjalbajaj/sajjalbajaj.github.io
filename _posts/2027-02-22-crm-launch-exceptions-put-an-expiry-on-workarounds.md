---
layout: post
title: "CRM Launch Exceptions: Put an Expiry on Workarounds"
date: 2027-02-22 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Customer Management", "Team Communication", "Quality", "Best Practices"]
hub: sales
description: "Limit CRM launch workarounds with scope, capacity and expiry conditions. Use a review card that shows who operates the exception and how it will be closed."
faqs:
  - q: "Does accepting a workaround mean the defect is fixed?"
    a: "No. A workaround is a bounded operating response to an unresolved issue. Keep the defect, affected scope and permanent resolution decision visible."
  - q: "Should a workaround expire only on a calendar date?"
    a: "Not always. Capacity, affected records, configuration changes or a failed check can require an earlier review. Define relevant triggers as well as any date."
  - q: "Can a workaround justify launching every sales process?"
    a: "No. Its evidence applies only to the agreed population and operating conditions. Other channels, roles or transactions may need separate decisions."
---

**Short answer:** Give each CRM launch workaround an explicit scope, operating owner, capacity limit and exit condition. Keep the underlying defect open until its resolution is verified. A temporary manual check becomes unsafe when the launch decision assumes a small workload but nobody revisits it after volumes or responsibilities change.

## Which exception is being accepted?

A launch discussion should describe the customer action that could go wrong and exactly how the workaround prevents or detects it. “Sales will check manually” is not enough when the check requires access, expertise or time the assigned team does not have.

Separate three decisions: whether the limited process may start, who will operate the workaround and what evidence will close the issue. An authorised release can contain an unresolved defect without falsely reporting that every scenario passed.

This is narrower than the [general release guidance](/blog/2026/10/30/odoo-user-acceptance-scenarios/). It makes the conditions attached to one temporary CRM exception inspectable after launch.

## What is the native control boundary?

Odoo's [quotation guidance](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes creating and confirming quotations. That does not establish an automatic launch-exception register, workload cap or expiry mechanism.

The card below is a proposed operating artifact. A configuration or technical control may support it, but the release owner must verify what is actually enforced and what still depends on staff action.

## Fictional workaround: review a mapped proposal label

A fictional CRM migration leaves one imported proposal-category label unreliable. The team proposes checking the original category before issuing affected quotations. The initial release contains only one sales team and a small known set of imported records.

| Workaround condition | Initial agreement | Change that requires a decision |
| --- | --- | --- |
| Eligible population | Named imported category only | Another category or team enters scope |
| Required check | Compare approved source before issue | Source becomes unavailable |
| Operating cover | Named trained roles | Reviewer absent without cover |
| Capacity | Reviewed against the expected queue | Backlog exceeds supported handling |
| Exit | Correct mapping and successful retest | Deadline arrives without accepted correction |

The example contains no claim that a manual process is adequate for every launch. Its value is making the assumptions visible so the decision can change when those assumptions stop holding.

## Copyable exception review card

| Field | Record to retain |
| --- | --- |
| Defect and affected customer action | [Failure reference and consequence] |
| Allowed population | [Team/channel/record condition] |
| Workaround steps and evidence | [Who checks what before which action] |
| Capacity and cover | [Practical limit and backup role] |
| Review triggers | [Date, volume, absence or changed condition] |
| Stop or containment action | [What happens if the check cannot be completed] |
| Exit test and owner | [Correction evidence and decision authority] |

Keep the stop action realistic. If the response is to pause proposal issuance for the affected records, tell the people handling those records how to recognise the condition and who can decide next. A card buried in project notes is unlikely to guide live work.

## How should capacity be demonstrated?

Walk through representative cases using the proposed review steps. Record the time and specialist input needed without treating one rehearsal as a guaranteed production rate. Include an ambiguous source record, not only an obvious match.

If the workaround requires a manager to inspect every quotation, consider competing responsibilities and cover. Do not infer spare capacity merely because the initial batch is small. Keep queue age and unresolved exceptions visible to the operational owner.

## What if the permanent fix is delayed?

Reassess the original conditions. An extension should have an authorised reason, updated consequences and a new review point. Copying the old approval date forward hides the fact that a temporary arrangement is becoming a standing process.

A changed defect or expanded scope may invalidate the old workaround entirely. The [fallback planning guide](/blog/2027/02/21/crm-rollback-planning-define-the-point-of-return/) can help structure the separate recovery decision where continued operation is no longer supported.

## How should the exception be closed?

Retest the affected business outcome with the intended role and representative records. Reconcile work accumulated under the workaround before removing its checks. A corrected mapping does not automatically repair every earlier proposal.

Record the final decision and retire temporary instructions so staff do not keep duplicating the old manual review. Closure means the specified risk is handled under accepted evidence, not that every unrelated sales process has been certified.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
