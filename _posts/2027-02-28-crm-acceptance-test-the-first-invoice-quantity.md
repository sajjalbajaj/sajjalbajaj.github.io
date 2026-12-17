---
layout: post
title: "CRM Acceptance: Test the First Invoice Quantity"
date: 2027-02-28 10:00:00 +0530
editorial_track: crm
tags: [CRM, Sales, Invoicing, Quality, ERP Implementation, Data Quality, Odoo, Odoo 20]
hub: sales
description: "Test the first invoice after a CRM handover using fictional partial delivery. Reconcile policy, quantities and record links with a worked acceptance pack."
faqs:
  - q: "Does winning the CRM opportunity establish the quantity to invoice?"
    a: "No. Establish the accepted sales scope and the configured invoicing policy. Ordered quantity, delivered quantity and the invoice quantity can represent different stages of the transaction."
  - q: "Should the test always expect an invoice for delivered quantity?"
    a: "No. Define the intended policy before testing. Odoo documents ordered-quantity and delivered-quantity policies; the expected result must match the applicable configuration and business arrangement."
  - q: "Does the worked example establish accounting or tax treatment?"
    a: "No. It is a controlled quantity-and-linkage exercise using fictional goods and tax-excluded values. Financial treatment, tax and posting decisions require their own appropriate review."
---

**Short answer:** Test one fictional sale from the accepted CRM context into its first draft invoice, with the intended invoicing policy established in advance. Use a partial delivery so the exercise can distinguish ordered and delivered quantities. Verify the linked records and calculation rather than accepting a successful opportunity stage as evidence of the billing outcome.

## What does this exercise add to a sales handover?

A handover explains what the receiving team needs to know. An acceptance exercise checks whether a defined journey produces the expected result under controlled conditions. This article provides a filled quantity test pack rather than another general handover checklist.

For the broader operating process, use [turning a won deal into deliverable work](/blog/2026/11/15/odoo-sales-delivery-handover/). Keep the shared [ERP acceptance worksheet](/resources/erp-acceptance-evidence/) for the actual observed results. Nothing below is a claim that the test has been run.

## Which fictional fixture exposes a policy mismatch?

Use one harmless product, one customer and one accepted quote revision in a controlled environment. The fixture contains ten units at 100 currency units each, excluding tax, freight and discounts. Only six units have a supported completed delivery in the example.

| Fixture element | Defined value |
| --- | --- |
| Opportunity | TEST-DEAL-01 |
| Accepted quote revision | TEST-QUOTE-01-R2 |
| Sales order | TEST-ORDER-01 |
| Product | TEST-GOODS-A |
| Ordered quantity | 10 units |
| Confirmed delivered quantity | 6 units |
| Unit price | 100 currency units, excluding tax |
| Previous invoiced quantity | 0 units |

Keep these references distinct from production records. Do not use a real customer or create a financial entry merely to make the example look realistic.

## What must be agreed before executing the test?

Confirm the intended policy for the test product and the expected first-invoice quantity. Odoo's [invoicing-policy documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/invoicing/invoicing_policy.html) describes ordered-quantity and delivered-quantity policies. It also states that changing the general setting applies to newly created products, while existing products need their own configuration review.

That distinction matters in a test copied from a demonstration database. The current global setting does not establish the effective policy on every existing product.

Define the receiving role and expected draft state as well. The exercise is not permission to bypass an invoice review, post a document or collect payment.

## How do the two expected outcomes differ?

The same fixture supports two separate controlled cases. Do not change policy during an uncontrolled live transaction; prepare each case under the agreed test arrangement.

| Case | Defined policy | Expected first-invoice quantity | Expected tax-excluded line amount |
| --- | --- | ---: | ---: |
| A | Delivered quantities | 6 | 600 |
| B | Ordered quantities | 10 | 1,000 |

The arithmetic is simply quantity multiplied by the defined unit price. It is not a revenue-recognition conclusion. Under case A, four units remain outside this first invoice's expected quantity. Under case B, the invoice quantity does not establish that all ten units have physically arrived.

## What should the reviewer trace?

Start with the accepted quote revision and establish that the order concerns the same customer, product, quantity and commercial scope. Then inspect the delivery evidence relevant to case A and the resulting draft invoice.

Check identifiers as well as totals. An invoice for 600 can still be wrong if it concerns another order or contains a different product. Conversely, a correct record link does not rescue a quantity of ten where the controlled case expected six.

Record the effective configuration and the source of the quantity. Do not manually edit the draft to the expected amount and then report that the configured flow passed.

## Which negative cases make the pack useful?

Include an attempt before a supported delivery under the delivered-quantity arrangement, an existing product with a different effective policy and a partial delivery followed by later completion.

For the later completion case, reconcile what was already invoiced before deciding the remaining expected quantity. The pack's initial fixture assumes zero previous invoicing; changing that input changes the test and must be recorded.

Also include a quote revision that changes the accepted quantity. The reviewer should determine which version is authorised before using any expected amount from this example.

## What does the observed-result sheet contain?

| Field | Record after the controlled test |
| --- | --- |
| Case and configuration reference | ______ |
| Customer, product and source-record links checked | ______ |
| Expected and observed quantity | ______ |
| Expected and observed line amount | ______ |
| Delivery and prior-invoice evidence | ______ |
| Difference, owner and required correction | ______ |
| Retest result and next authorised decision | ______ |

Keep an unsuccessful result. A mismatch can expose a wrong fixture, misunderstood rule or implementation problem; it should not be hidden by changing the expectation afterwards.

The journey is accepted for its defined scope when the quantity, calculation and linked evidence agree under the intended configuration, and any remaining decision is explicit. A won opportunity, created order or draft invoice alone does not establish that result.

*Official invoicing documentation reviewed on 15 December 2026. All records, quantities and results above are fictional expected cases; no invoice, stock movement or payment was created.*
