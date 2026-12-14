---
layout: post
title: "HRMS Loan Balances: Reconcile Scheduled and Actual Recovery"
date: 2027-01-24 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Payroll, Accounting, Finance, Employees, Data Quality, Best Practices]
hub: hr
description: "Reconcile HRMS employee-loan balances from opening amounts and supported movements. Keep scheduled recoveries separate from deductions actually applied."
faqs:
  - q: "Should a loan balance reduce when a scheduled recovery date arrives?"
    a: "Not solely because the date arrived. Establish which recovery was actually applied under the authorised process and how reversals or corrections affect the balance."
  - q: "Does a payslip deduction alone prove the loan ledger is reconciled?"
    a: "No. Relate it to the correct obligation and period, then compare the loan movement and any subsequent correction. The two records can diverge."
  - q: "Does this guide prescribe interest, deduction limits or repayment rights?"
    a: "No. It addresses reconciliation arithmetic and evidence. Applicable terms, legal authority, employee requirements and payroll treatment need specialist review."
---

**Short answer:** Reconcile an employee-loan position from its supported opening balance, authorised additions, recoveries actually applied and related reversals or corrections. Keep the planned schedule separate from the actual movement ledger. A scheduled date passing does not establish that the planned recovery occurred or that the current balance is correct.

## Why does the schedule disagree with payroll?

Consider an illustrative opening balance of 600 accounting units. Two planned recoveries of 120 would project a balance of 360. Payroll evidence instead supports recoveries of 100 in each period, and a later authorised correction restores 20 from one recovery.

The supported net recovery is 180, leaving 420 under the stated simplified example. The difference from the projected 360 is 60. It is explained by two twenty-unit shortfalls against schedule and a twenty-unit restoration.

These are illustrative ledger movements, not recommended repayment terms, a lawful deduction amount or a loan product. No interest or other charge is assumed.

## Which records should be compared?

Identify the obligation and its authorised opening position. Then distinguish the planned schedule from the actual records that change the balance.

| Record | Question it answers |
| --- | --- |
| Approved arrangement | What terms and authority apply? |
| Opening position | What supported balance begins the comparison? |
| Schedule | What recoveries were planned? |
| Payroll result | What relevant amounts were actually applied? |
| Loan movement | What changes were posted to this obligation? |
| Correction or reversal | What later event changed an earlier movement? |

An employee can have more than one obligation. A generic deduction label is insufficient if it does not establish which balance the movement belongs to.

## How should the arithmetic be made reviewable?

Use a movement statement that separates signs and meanings. In the simplified example:

| Movement | Effect on balance |
| --- | ---: |
| Opening position | 600 |
| First applied recovery | -100 |
| Second applied recovery | -100 |
| Authorised restoration | +20 |
| Closing position | 420 |

The schedule remains available as a comparison, not as a substitute for actual movements. A system should not reduce the balance by the planned 240 and then also post the payroll recoveries, which would count the same intended recovery twice.

If the arrangement has interest, charges or other movements, those require their own authorised basis and explicit representation. This guide does not provide their rates or determine whether they are permitted.

## What does Odoo payroll establish?

The [Odoo 20 payroll reference](https://www.odoo.com/documentation/20.0/developer/reference/standard_modules/payroll.html) describes payslip inputs and recurring or one-off salary attachments. The [salary-rule documentation](https://www.odoo.com/documentation/20.0/applications/hr/payroll/salary_rules.html) describes calculation conditions and inputs.

Those mechanisms provide context for tracing a payroll line. They do not establish a complete employee-loan subledger, a legal recovery right or automatic reconciliation between an external schedule and payroll. Verify the actual implementation and approved arrangement.

The earlier [salary-adjustment guide](/blog/2027/01/02/hrms-salary-adjustments-preserve-basis-and-period/) addresses authority and stopping conditions. This follow-up focuses on explaining the balance through supported movements.

## How should a discrepancy be investigated?

Start from the last supported reconciled position rather than an assumed original amount. Compare each later movement with its source and period. Identify missing postings, duplicates, incorrect obligation mapping and reversals not reflected in both records.

A paused recovery may be authorised, unresolved or incorrectly omitted. Establish which before changing the balance. The absence of a payroll line should not automatically become evidence that an employee has defaulted.

If payroll and the loan ledger disagree, identify which record is wrong through the authorised review. Do not force one total to match the other with an unexplained balancing adjustment.

## What happens in the 600-unit example?

The reviewer reconciles the two supported 100-unit recoveries and the later 20-unit restoration. They explain why the actual closing position differs from the original projection.

The schedule's future treatment then requires the appropriate decision under the arrangement. The reviewer does not automatically increase the next payroll deduction to recover the sixty-unit difference. That would be a new action requiring its own authority and applicable review.

The employee can receive a clear movement explanation without unnecessary access to internal payroll notes or other employees' balances.

## What should acceptance testing demonstrate?

Use fictitious obligations with normal recovery, a pause, partial recovery, duplicate import, reversal and two simultaneous balances. Define the expected opening-to-closing arithmetic independently of the system.

Verify that one source movement affects the intended balance once and that a correction links to the original. Check a schedule change separately from an actual posting: changing the plan should not silently rewrite past applied movements.

The process is ready when the current position can be reproduced from authorised evidence and every difference from schedule is explained or owned. A precise balance is not trustworthy if it is merely yesterday's figure minus whatever the calendar expected to happen.

*Official payroll scope reviewed on 13 December 2026. All values are illustrative accounting units; no interest, legal recovery authority, deduction limit or repayment obligation is asserted.*
