---
layout: post
title: "CRM Ad Returns: Reconcile Spend, Leads and Won Business"
date: 2026-12-31 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Marketing", "Reporting", "Data Analytics", "Sales", "Best Practices"]
hub: sales
description: "Reconcile advertising spend with CRM cohorts and won business. Separate clicks, enquiries and attributed sales before comparing campaign performance."
faqs:
  - q: "Is attributed sales value the same as advertising profit?"
    a: "No. Sales value compared with advertising spend omits margins, refunds, fulfilment costs and other expenses. State the metric and scope rather than labelling that ratio profit."
  - q: "Why do an ad dashboard and CRM show different lead counts?"
    a: "They may count different events, date windows, repeat submissions or identities. Reconcile the underlying records and event definitions before treating one total as incorrect."
  - q: "Does a tracked link prove that an advert caused a sale?"
    a: "No. A tracking parameter records an observed route under a chosen attribution approach. Other interactions, offline activity and missing data can affect the buying decision."
---

**Short answer:** Assess advertising through a reconciled chain from spend to captured enquiries, qualified opportunities and agreed commercial outcomes. Use consistent cohorts and state what each number counts. A large click total is not a CRM result, and attributed sales divided by spend is not net profit.

## Which question is the report answering?

“Did the campaign work?” combines several decisions. Marketing may want to know whether people reached the page. Sales may ask whether those people had a suitable requirement. Management may need to compare the value of won business with the cost of generating it.

Choose the question before joining the reports. A campaign launched late in the month may generate enquiries immediately but close business weeks later. Comparing this month's spend with this month's wins can attach old demand to new expenditure and make both campaigns look misleading.

For a cohort review, follow enquiries originating in the campaign period and report their outcomes as of a stated date. For a current workload review, count open work now. Both can be useful; they should not share an unexplained label.

## What can tracking actually establish?

Odoo's [link tracking guidance](https://www.odoo.com/documentation/20.0/applications/websites/website/reporting/link_tracker.html) documents campaign, medium and source parameters and click statistics for tracked URLs. Its [CRM attribution report guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/track_leads/marketing_attribution.html) explains grouping CRM leads by those parameters and selecting measures and filters.

Those are useful building blocks. They do not establish a complete native advertising cost ledger, automatic identity reconciliation or proof of causal return. Verify how spend reaches the report, how an enquiry retains its source and how later sales are linked.

## How do the numbers reconcile?

Take an explicitly illustrative campaign with 20,000 in spend, 300 landing-page submissions and 240 distinct enquiries after review. Of those enquiries, 60 become qualified opportunities and 12 become won orders. Suppose the linked order value is 120,000, measured on a consistent basis.

The attributed order-value-to-spend ratio is six. It is not six times profit. The cost per distinct enquiry is about 83.33, while cost per qualified opportunity is about 333.33. These arithmetic examples use invented inputs; they are not vendor benchmarks or customer results.

The report should retain the bridge:

| Stage | Reconciliation question |
| --- | --- |
| Ad spend | Which campaigns, charges and period are included? |
| Submissions | Are tests, retries and repeat forms present? |
| Distinct enquiries | What defines the same buying requirement? |
| Qualified opportunities | Which qualification condition was met? |
| Won orders | Are cancellations or duplicate order references excluded appropriately? |
| Reported value | Which currency, tax basis and adjustment date apply? |

A count changing between stages is not automatically leakage. Disqualification can be correct. The point is to explain the change rather than hiding it within a single conversion percentage.

## What about unknown or conflicting sources?

Keep unattributed enquiries visible. Staff may create an opportunity from a telephone conversation after the buyer saw several campaigns. An original source may be missing, while a later email supplies a tracked link. Substituting the latest known value can overwrite the origin without an explicit decision.

Record which source field the report uses and how corrections are handled. Treat a customer's stated discovery source as additional evidence, not necessarily the same fact as a tracked website session. Do not allocate every unknown to the best performing campaign to make the totals complete.

If two systems both claim the same order, compare the attribution models before challenging the arithmetic. Each platform may use its own credit window. Adding platform-reported sales can therefore exceed the company's actual order value.

## What decision follows the comparison?

Compare campaigns at a similar maturity and with comparable definitions. A campaign generating fewer but more suitable enquiries might deserve a different decision from one generating substantial support traffic. Inspect the requirements and rejected cases before changing spend on the basis of a headline ratio.

Agree a review date for immature cohorts. Separate observed outcomes from expected future closes. Show the value still pending rather than presenting the forecast as earned revenue.

## How should the report be accepted?

Select a small sample of orders and trace each back through the enquiry and its source to the included campaign. Then sample spend lines that produced no matched CRM work. Reconcile totals, exclusions, unknowns and the reporting date.

This establishes a defensible management comparison within its stated limits. It does not determine financial recognition, prove incremental sales or recommend an advertising budget. Those require additional evidence beyond CRM attribution.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
