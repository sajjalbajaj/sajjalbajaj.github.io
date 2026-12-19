---
layout: post
title: "CRM Credit Reviews: Explain the Customer Group Exposure"
date: 2027-02-17 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Customer Management", "Planning", "Data Quality", "Documents", "Team Communication", "Best Practices"]
hub: sales
description: "Explain customer group exposure before a CRM credit review. Keep legal debtors, open orders and uncertain items distinct in a finance-owned reconciliation."
faqs:
  - q: "Does a shared brand mean customers share one credit limit?"
    a: "No. Group membership, legal responsibility and any approved shared limit are different matters. Finance must define the relevant policy and debtor scope."
  - q: "Can CRM opportunity value be added directly to overdue invoices?"
    a: "Not without a clear purpose and basis. An unconfirmed opportunity, an open order and a posted receivable represent different states and can overlap."
  - q: "Does this worksheet enforce a credit block in Odoo?"
    a: "No. It is a proposed review artifact. Any warning, approval or enforced restriction must be verified in the actual deployment and authorised finance process."
---

**Short answer:** Prepare a customer-group credit review by separating the commercial group, legal debtor records and the transactions finance chooses to assess. Reconcile overlaps and uncertain items before presenting a combined figure. CRM can provide sales context, but neither a shared brand nor a consolidated chart establishes shared liability or an enforceable group credit limit.

## What does the proposed group represent?

A sales team may call several customers one account because they share a brand or central procurement contact. Finance may invoice different legal entities with separate terms and responsibilities. Those perspectives can both be useful without being interchangeable.

Begin with the entities in scope, their verified debtor references and the business reason for reviewing them together. A group view might support a concentration discussion even when decisions remain separate for each debtor.

The [account-role guide](/blog/2026/12/16/crm-accounts-separate-buyer-bill-to-and-delivery-site/) distinguishes commercial and contracting roles. This article builds a proposed exposure worksheet across those identities; it does not decide who is legally responsible for another entity's debt.

## Which source defines the product boundary?

Odoo's [Contacts documentation](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) describes company and individual relationships, related contacts and application-dependent fields. It does not establish a universal group credit-enforcement model from those relationships.

Have finance confirm which records and amounts belong in its approved assessment. Technical implementers should verify the actual source records, refresh timing and available controls. Do not create an automated block from this article's illustrative arithmetic.

## Fictional example: a number with overlapping components

A fictional supplier sells to two entities under one operating brand. A salesperson presents 94,000 as exposure by adding every visible amount. Finance reconstructs the components:

| Component | Amount in the example | Review treatment |
| --- | --- | --- |
| Debtor A posted open invoices | 40,000 | Reconcile to the finance source at cutoff |
| Debtor B posted open invoices | 20,000 | Keep debtor identity separate |
| A confirmed order still showing 15,000 | 15,000 | 5,000 already invoiced; avoid counting that part twice |
| A current unconfirmed opportunity | 12,000 | Proposed future business, not a posted receivable |
| Unmatched payment notification | 7,000 | Unresolved evidence; do not silently subtract |

These figures illustrate categorisation only. The worksheet supports a finance-owned decision about which components to include. It does not prescribe a credit formula or establish the status of an unmatched payment.

## Copyable exposure reconciliation

| Group label | Legal debtor reference | Component/source reference | State and cutoff | Gross amount/currency | Overlap with another row | Uncertainty | Finance disposition |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Commercial grouping] | [Verified identity] | [Invoice/order/opportunity] | [Status/time] | [Original basis] | [Linked component] | [Missing or disputed fact] | [Include/exclude/review] |

Keep original currencies visible until finance defines a conversion basis. A combined amount without a date and rate can change simply because the comparison basis changed. Do not hide that movement inside apparent customer behaviour.

## How should disputes and pending items appear?

A disputed invoice is still a specific finance item requiring an authorised treatment. A promised payment, bank notification or salesperson's assurance should not automatically remove it. Record the evidence and unresolved state without making accounting entries through the worksheet.

Likewise, avoid adding a full sales order and its invoices as if they were independent future obligations. Reconcile how the source represents invoiced and uninvoiced portions. If the source cannot support that distinction reliably, show the gap rather than producing a confident total.

## What does the salesperson need to know?

Sales needs the permitted next action and relevant scope, not necessarily all financial details. A finance conclusion may allow one specified proposal while retaining other restrictions. Communicate the operational decision through appropriate access.

The [credit-hold guide](/blog/2027/01/29/crm-credit-holds-keep-sales-promises-within-the-decision/) addresses that downstream promise. This worksheet prepares the grouping evidence before finance reaches its decision.

## How is the review accepted?

Ask finance to trace a sample row back to the debtor and transaction source, explain an overlap and identify each unresolved item. Check that the same amount cannot enter twice through different sales and accounting views.

Acceptance is a comprehensible, bounded assessment basis and a named authorised decision. It is not a guarantee of payment, a determination of liability or proof that the CRM will prevent every action contrary to policy.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
