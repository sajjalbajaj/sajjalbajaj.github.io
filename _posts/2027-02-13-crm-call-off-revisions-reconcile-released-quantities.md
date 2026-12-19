---
layout: post
title: "CRM Call-Off Revisions: Reconcile Released Quantities"
date: 2027-02-13 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Customer Management", "Planning", "Data Quality", "Documents", "Team Communication", "Best Practices"]
hub: sales
description: "Reconcile CRM call off revisions before reporting released quantities. Separate superseded orders, new releases and framework limits in a movement ledger."
faqs:
  - q: "Should every call off revision be added to released quantity?"
    a: "No. A revision may replace an earlier instruction rather than add another order. Preserve the reference and approved effect of each change."
  - q: "Does a framework ceiling establish committed demand?"
    a: "Not by itself. The applicable arrangement and actual authorised releases need separate interpretation. This guide does not determine legal obligations."
  - q: "Does this require native blanket sales agreement support?"
    a: "No such capability is assumed. Define the record model and verify the actual product implementation before relying on it."
---

**Short answer:** Reconcile each call-off to its current supported revision before adding released quantities. Keep replacement instructions, genuinely new releases and the framework limit separate. Counting every document version as additional demand can overstate work even when the agreement and order references all appear valid.

## Which quantity is the report describing?

A framework can contain an overall limit or planning envelope while releases identify particular requested work. Their commercial and legal meaning depends on the actual arrangement.

The existing [multi-site deal guide](/blog/2027/01/18/crm-multi-site-deals-keep-one-sale-from-becoming-two/) separates central value and local visibility. This worksheet addresses a different record problem: releases that change through several versions.

Do not infer a binding purchase from an agreement title or unused ceiling. Obtain the appropriate commercial and specialist interpretation.

## What does the product source support?

Odoo's [quotation documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes offers and order confirmation. It does not establish that every deployment has a native framework release model with automatic version reconciliation.

The ledger below is a proposed requirement. Verify how the selected system identifies a release, revision and resulting operational order.

## Fictional release ledger

An illustrative arrangement has a planning limit of 500 units. Release A initially requests 100 units, then an approved revision replaces that quantity with 60. Release B separately requests 30.

| Record | Document quantity | Relationship | Contribution under the stated example |
| --- | ---: | --- | ---: |
| A revision 1 | 100 | Superseded by A revision 2 | 0 current units |
| A revision 2 | 60 | Current supported A release | 60 |
| B revision 1 | 30 | Separate release | 30 |
| Framework limit | 500 | Planning boundary, not another release | 0 additional units |

The supported current released total is 90 units under these assumptions. Adding 100+60+30 would produce 190 and count the replacement as new demand. Subtracting 90 from 500 can describe unused envelope arithmetic, but does not prove the customer will order the remainder.

These figures are fictional and do not prescribe contractual treatment.

## Copyable revision reconciliation

| Release ID | Revision | Replaces/adds/cancels | Approved evidence | Current quantity | Operational reference | Unresolved effect |
| --- | --- | --- | --- | --- | --- | --- |
| [Stable release] | [Version] | [Explicit relationship] | [Source decision] | [Supported amount] | [Order/delivery link] | [Owned question] |

Keep a separate framework row for its applicable period and limit basis. Do not use a matching document name as proof that two releases are the same order.

## What if work already started?

A quantity revision may arrive after fulfilment begins. Establish the work already performed and the authorised change process; the current requested quantity alone cannot erase prior delivery.

Separate released, delivered and cancelled quantities where the operating model requires them. A reduction in future work can differ from reversing completed work.

If the evidence does not show whether a document replaces or adds, stop the additive calculation at that unresolved boundary and assign clarification. Do not choose whichever interpretation makes the total fit the framework.

## How should repeated messages be treated?

The same release can arrive through several channels or be retransmitted after an acknowledgement failure. Its stable reference and business context should guide repeat handling.

A changed quantity is not necessarily another release, while a similar quantity can belong to a genuine new order. Review identity and change meaning together.

Do not delete the old revision simply to reduce the count. It can explain why an operational instruction or earlier report differed.

## What should the acceptance test cover?

Use a new release, replacement revision, cancellation, repeated message and a revision after partial fulfilment. Reconcile each with the current supported instruction and related work.

The responsible reviewer should reproduce the total without counting superseded versions and should explain unresolved effects separately.

This establishes a controlled reporting basis within the stated arrangement. It does not certify legal commitment, provide universal native framework support or turn an unused envelope into forecast demand.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
