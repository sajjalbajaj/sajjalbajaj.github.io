---
layout: post
title: "CRM UAT: Carry a Delivery Exception Across Teams"
date: 2027-02-08 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Implementation", "Customer Management", "Data Quality", "Team Communication", "Planning", "Best Practices"]
hub: sales
description: "Test a CRM customer journey with a delivery exception. Carry the condition across sales and operations before treating a won opportunity as ready."
faqs:
  - q: "Does an end to end CRM test need every application?"
    a: "No. Choose a defined customer decision and the necessary record boundaries. This example tests one delivery exception across sales and operations, rather than every financial or fulfilment process."
  - q: "Is a successful quotation confirmation enough?"
    a: "Not for this acceptance question. Verify how the receiving team sees the unresolved delivery condition and what it is allowed to promise."
  - q: "Should a failed test be repaired by editing the expected result?"
    a: "Only if the business requirement genuinely changes through review. Preserve a defect or unresolved requirement instead of redefining success to match the demonstration."
---

**Short answer:** Test whether an unresolved delivery condition survives the sales handover and governs the next operational decision. Follow one fictional requirement through the ordinary user roles and inspect the resulting records. A quotation can confirm successfully while the receiving team still receives an unsupported delivery promise.

## Which customer exception is the test about?

Choose one concrete condition before opening the application. In this example the customer wants equipment installed on a particular date, but site access is not yet confirmed. Sales can prepare a commercial offer; operations cannot assume the requested date is an approved appointment.

This narrows a large journey into a testable question: can both teams recognise what remains conditional? The general [sales handover guide](/blog/2026/11/15/odoo-sales-delivery-handover/) defines the business responsibility. The test pack below makes that responsibility observable.

## What does the documented product flow establish?

Odoo's [quotation guidance](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes quotations and confirmation into sales orders. That flow does not prove that a particular service product creates the intended operational record or enforces site-readiness conditions.

Verify the actual products, installed applications and configuration. This article provides an acceptance scenario, not a claim that every standard Odoo installation implements its proposed handover.

## Fictional test pack: requested date without confirmed access

Use designated test contacts and disable real customer communication through the approved test arrangement.

| Step | Role | Input or action | Expected evidence |
| --- | --- | --- | --- |
| T 1 | Sales | Record requested date and unconfirmed site access | Request and condition remain distinct |
| T 2 | Sales | Prepare the agreed limited offer | Document wording does not promise confirmed attendance |
| T 3 | Authorised commercial user | Apply permitted confirmation process | Accepted scope reference is retained |
| T 4 | Operations | Open the receiving work as an ordinary user | Unresolved access condition is visible |
| T 5 | Scheduler | Attempt to plan attendance | Defined review or restriction prevents an unsupported promise |
| T 6 | Responsible owner | Record fictional access confirmation | Authorised next action becomes identifiable |

These are expected business results, not guaranteed native button behaviours. The implementation may use a controlled checklist, reviewed activity or another supported design.

## What should the tester actually record?

Capture the relevant record references, role and observed result for each step. A screenshot of the salesperson's note is insufficient if the operations role cannot retrieve it.

Use the following result row for each test:

| Test ID | Record/version | Actual role | Observed result | Evidence reference | Pass, fail or unresolved | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| [T 1 to T 6] | [Fictional identifiers] | [Normal account] | [What happened] | [Controlled artifact] | [Supported judgement] | [Next decision] |

Do not store credentials or unnecessary private information in the evidence pack. A test record can demonstrate the boundary without containing a real customer's access arrangements.

## Which competing failures can look identical?

The condition might be absent from the source, omitted by the mapping, hidden by permissions or displayed but ignored by an unclear operating rule. Each needs a different correction.

Ask whether the receiving role can explain the current commitment without the salesperson verbally completing the story. A guided demonstration can hide a missing link because its presenter knows the background.

Also inspect the customer-facing output. An internal note saying provisional does not repair an email that confidently states a confirmed installation date.

## What are the negative and recovery cases?

Repeat the scenario with missing confirmation, contradictory confirmation and a changed requested date. Verify that each follows the defined review path rather than receiving the same automatic success state.

If the mapping is corrected, rerun the affected boundary and its related output. Preserve the initial failure and correction reference. Do not claim the full journey passed because the first source field now looks right.

A limitation can remain acceptable only through an explicit business decision with an owned working arrangement. The test team should not invent that acceptance on behalf of the sponsor.

## What makes the journey ready?

Sales and operations should agree on the scope actually committed, the condition still open and who can resolve it. The evidence must show that ordinary users reach that understanding through the implemented records.

This test establishes one exception path within a defined configuration. It does not certify the complete CRM, prove legal acceptance or demonstrate every downstream invoice and delivery outcome.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
