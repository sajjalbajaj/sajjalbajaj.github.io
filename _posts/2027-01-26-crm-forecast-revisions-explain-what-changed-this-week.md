---
layout: post
title: "CRM Forecast Revisions: Explain What Changed This Week"
date: 2027-01-26 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Reporting", "Sales Management", "Planning", "Business Intelligence", "Data Quality", "Customer Management", "Best Practices"]
hub: sales
description: "Explain weekly CRM forecast revisions with a movement bridge. Separate new deals, timing, value and probability changes even when the total is flat."
faqs:
  - q: "Does an unchanged forecast total mean nothing changed?"
    a: "No. New opportunities, losses, timing movements and revised values can offset one another. Review the underlying movements rather than only the closing total."
  - q: "How can a forecast bridge avoid double counting?"
    a: "Define mutually understandable movement rules and a consistent comparison basis. A deal with several changed fields needs an agreed attribution method for the bridge, not a full-value entry in every category."
  - q: "Does a current CRM forecast reproduce last week automatically?"
    a: "Not necessarily. Preserve the appropriate dated snapshot or point-in-time evidence. Re-running today's report may reflect later edits and different filters."
---

**Short answer:** Explain a forecast revision by reconciling the opening view to the closing view through identifiable movements. Separate new work, losses, timing and changed assumptions on a consistent basis. A flat headline total can conceal a materially different risk profile and a different set of customer decisions.

## Which two views are being compared?

Define the reporting population, currency basis, expected-close window and value measure before analysing movement. An unweighted pipeline total and a weighted forecast cannot be compared as though only the customer decisions changed.

Preserve the relevant dated view or supported history. Today's report with a filter labelled “last week” may not reconstruct values and assumptions as they existed at that time.

Odoo's [forecast reporting guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/forecast_report.html) documents forecast analysis using opportunity timing and measures. It does not establish that every historical forecast snapshot and change explanation is retained automatically.

## How can a flat number conceal significant change?

Consider an illustrative forecast opening at 200,000. New opportunities add 50,000, losses remove 20,000, revised values add 10,000 and deals moving beyond the period remove 40,000. The closing total remains 200,000.

The arithmetic reconciles, but the population changed. The new work may be earlier in qualification than the deals that moved out. A manager looking only at the total would miss the change in evidence and timing.

These invented figures illustrate a movement bridge. They are not a sales performance result or a recommendation to use those categories without adapting them to the report's actual definition.

## What belongs in the movement bridge?

Choose a clear classification:

| Movement | Question it should explain |
| --- | --- |
| New included work | Which opportunities entered the defined population? |
| Won, lost or removed | Which records left and under what outcome? |
| Timing change | Which expected-close changes moved value across the window? |
| Commercial value change | What scope or estimate changed? |
| Probability or category change | Which assessment changed on otherwise comparable work? |
| Basis correction | Did currency, filtering or data correction alter the report? |

The categories need an agreed order or method where several fields change on one deal. Otherwise the same opportunity can be counted more than once in the bridge.

## How should several changes on one opportunity be explained?

Suppose a deal increases in scope and moves to a later month. Decide how the movement analysis treats the value increase and period exit. The detailed record can preserve both facts, while the additive bridge must avoid allocating the full amount to both categories.

Document the calculation convention and provide a drill-down reference. Do not make the report appear precise by hiding an unexplained residual in “other”. Some residual can remain during investigation, but it should be visible and owned.

Also distinguish a corrected data entry from a changed customer requirement. A typo repair should not be presented as new commercial growth.

## Which movements need management attention?

Review the business meaning after the arithmetic. A timing movement can reflect a customer's real dependency, a late data cleanup or an unsupported optimistic date being corrected. These explanations lead to different next actions.

Ask whether a changed probability rests on new evidence or only a periodic manual adjustment. Keep model output and salesperson judgement distinguishable where both are used.

Do not reward the team for preserving the headline total by adding speculative new opportunities to replace delayed work. The aim is an accurate view, not a stable number at any cost.

## What evidence should be retained?

Keep the two comparison bases, underlying identifiers and explanations for material movements. Access should remain appropriate to the commercial information involved.

Where the system cannot provide point-in-time values, state the reconstruction limit. A manually reviewed bridge can still be useful, but should not be described as an exact automatic audit of every change.

## How is the revision review complete?

The bridge should reconcile the opening and closing totals, with every material movement supported or explicitly unresolved. Sample a new deal, a timing exit, a changed value and a corrected record.

The useful outcome is an explanation of why the forecast changed and what decision follows. It does not establish that the forecast will be achieved, certify predictive accuracy or convert an expected-close date into a customer commitment.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
