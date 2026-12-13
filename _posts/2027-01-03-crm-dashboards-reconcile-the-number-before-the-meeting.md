---
layout: post
title: "CRM Dashboards: Reconcile the Number Before the Meeting"
date: 2027-01-03 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Dashboards", "Reporting", "Business Intelligence", "Data Quality", "Best Practices"]
hub: sales
description: "Reconcile CRM dashboard totals at the record level. Check measures, dates and record grain before presenting a sales count or conversion rate for review."
faqs:
  - q: "Why can two CRM dashboards show different totals?"
    a: "They may use different record types, filters, dates or measures. Compare the definitions and underlying records before assuming that a calculation is wrong."
  - q: "Does the Count measure always mean distinct customers?"
    a: "No. Odoo documents Count as the number of filtered records. Its business meaning depends on the report model; opportunity records, contacts and order lines are different populations."
  - q: "How should a CRM conversion rate be defined?"
    a: "State the starting population, qualifying outcome and observation window. Dividing unrelated monthly totals can create a plausible percentage that does not describe a coherent group of enquiries."
---

**Short answer:** Reconcile a CRM dashboard by identifying what one row represents, which records qualify and what the selected measure calculates. Trace the headline number back to those records before discussing performance. A correct calculation over the wrong population can be more misleading than an obvious arithmetic error.

## What is one unit in this report?

A sales meeting can show customers, contacts, enquiries, opportunities, quotations and order lines on adjacent charts. Each is a legitimate unit, but they are not interchangeable. One company can have several contacts and opportunities; one opportunity can lead to a multi-line order.

Write a short metric definition beside every important dashboard measure: unit, population, relevant date, calculation and exclusions. “Active pipeline count” needs a definition of active. “Sales this month” needs a decision about whether the date is confirmation, expected close or another event.

Odoo's [reporting guidance](https://www.odoo.com/documentation/20.0/applications/essentials/reporting.html) explains that a measure aggregates the selected numeric field for the filtered records and that Count counts those records. This supports an important diagnostic question: what does the chosen report model represent? The measure's label alone cannot answer it.

## How can a correct count become a misleading business number?

In an illustrative exported analysis, three opportunities produce five product-detail rows after related product information is added. Counting rows returns five. Calling the result “five opportunities” is incorrect unless the report deliberately preserves opportunity-level uniqueness.

This is a general data-join example, not a claim that Odoo's standard pipeline report duplicates opportunities. Inspect the actual report or integration. A custom export, spreadsheet lookup or external analytics model can change the grain even when the source CRM records are correct.

Keep a reconciliation bridge between the source identifiers and the displayed total. Do not conceal the mismatch by manually typing the expected number into a presentation.

## Which dates define the population?

Suppose twenty enquiries arrive in December. Eight have become opportunities by the review date and two of those are won. Separately, six opportunities created in earlier months close during December. These facts can support several different metrics, but six divided by twenty is not automatically December enquiry conversion.

For a cohort conversion measure, follow the December enquiries and state the observation date. For a completed-sales measure, count the opportunities closing in December regardless of origin. Avoid naming both “December conversion”.

A cohort that has had two days to develop should not be compared as if it had the same maturity as one observed for two months. Show pending outcomes and revisit the comparison at an agreed point.

## What else should be checked before a meeting?

Use a compact reconciliation sheet:

| Check | Evidence to inspect |
| --- | --- |
| Record grain | Example identifiers supporting one displayed unit |
| Filters | Owner, status, company and included archive states |
| Date definition | Field selected and exact reporting window |
| Measure | Sum, count or other calculation with its basis |
| Duplicates | Repeated business identifiers and legitimate multiple records |
| Currency | One reporting basis or clearly separated amounts |
| Refresh | When the data and calculation last updated |

Also compare the user's normal dashboard with the exported detail. Differences in access can create different totals without a mathematical defect. A management total may intentionally cover more records; explain that scope rather than trying to make every user's view identical.

## How should disputed totals be resolved?

Select one difference and trace it. If a record is included in one dashboard but excluded in another, identify the specific condition. Then decide which definition belongs to the business question. Repeating the report without changing or understanding its definition is unlikely to resolve the disagreement.

Preserve the agreed definition and an example set. If the metric changes later, mark the change so a trend does not appear to improve merely because the denominator shrank. Historical snapshots and current recalculations need clear labels.

For hidden operational records, the separate [saved view diagnostic](/blog/2027/01/03/crm-saved-views-find-work-hidden-by-the-filter/) addresses selection at the work queue level. Dashboard reconciliation additionally concerns aggregation and the meaning of the reported unit.

## When is the dashboard ready for use?

An authorised reviewer should be able to reproduce a sample total from its underlying identifiers and explain one included and one excluded case. A second user should understand the same definition without relying on the original author.

This establishes a consistent management measure within the stated population. It does not make the figure a causal explanation, a financial statement or a prediction. The dashboard should support the next decision with a defensible number and visible limitations.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
