---
layout: post
title: "HRMS Reimbursements: Separate Approval and Settlement"
date: 2026-12-27 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Expenses, Employees, Finance, Payments, Reporting, Best Practices]
hub: hr
description: "Trace HRMS reimbursements from an employee claim to the settlement outcome. Separate approval, accounting records, payment attempts and failed items."
faqs:
  - q: "Does approving an expense prove the employee was reimbursed?"
    a: "No. Approval, accounting processing and settlement are separate stages. Confirm the evidence of the actual payment outcome through the authorised process."
  - q: "Should every approved expense create a payment to the employee?"
    a: "Not necessarily. Establish who originally paid and how the expense should be treated. Company-paid costs and employee-paid claims can require different handling."
  - q: "Can a failed payment simply be submitted again?"
    a: "First establish the actual outcome and the authorised recovery route. Repeating an instruction whose status is unknown can create a duplicate settlement risk."
---

**Short answer:** Keep expense approval, accounting treatment and employee settlement distinguishable. An approved claim establishes a decision under the relevant process, not that money reached the intended employee. Reconcile the accepted claims with their actual payment outcomes and give unresolved or failed items a clear owner.

## What does the employee experience when statuses are unclear?

Consider an illustrative employee who submits two travel claims and sees both marked approved. The employee expects payment, but one item is waiting for processing and the other has a payment exception. HR replies that everything is approved because that is the only status visible in its summary.

The employee's question concerns settlement, while HR's answer concerns an earlier decision. Both statuses may be accurate within their narrow meanings. The process needs a way to connect them and explain what remains incomplete.

This article concerns evidence and workflow design. It does not determine expense eligibility, tax treatment, accounting entries or payment authority. Those decisions require the organisation's applicable policy, financial controls and relevant professional review.

## Which stages should be separated?

Use clear operational meanings rather than one broad paid-or-unpaid flag:

| Stage | What it may establish |
| --- | --- |
| Submitted | The employee has presented a claim |
| Reviewed or approved | The authorised reviewer accepted the claim under the process |
| Prepared for processing | Required information is ready for the next financial step |
| Payment instructed | An authorised route submitted the intended settlement |
| Outcome confirmed | Evidence establishes the relevant completed or failed result |
| Exception unresolved | A responsible person must investigate before completion is claimed |

The exact product states can differ. Map them to the business meanings and preserve any gaps. An application status should not be given a stronger meaning than its actual process supports.

## What does the expense record need to show?

Identify the employee, claim reference, supporting evidence, approved amount and relevant period. Establish who paid the original cost and which treatment the organisation approved. A company-paid expense should not be assumed to create the same employee reimbursement as an employee-paid claim.

Keep corrections and partial decisions explicit. A reviewer may accept part of a claim and request clarification about another part. The employee needs to understand the accepted scope without the record being presented as wholly rejected or wholly settled.

Odoo's [Expenses documentation](https://www.odoo.com/documentation/20.0/applications/finance/expenses.html) distinguishes submission, processing and reimbursement topics. Verify the configured payment method and related records in the actual environment rather than inferring settlement from the approval screen.

## What does a simple reconciliation reveal?

In an illustrative batch, two employee-paid claims are approved for 700 and 500 units, giving an approved total of 1,200. The first has a confirmed settlement outcome, while the second remains unresolved after a rejected instruction.

The process can account for 1,200 units as 700 confirmed and 500 requiring resolution. Reporting the entire approved amount as paid would overstate completion. Reporting nothing would hide the successful first item.

The arithmetic does not establish which financial record or bank event provides the appropriate confirmation. That evidence must be defined with the responsible finance owner and the actual payment route. The figures are not a recommendation about reimbursement entitlement.

## How should a payment exception be investigated?

Identify the instruction reference, destination information used at the time and outcome evidence from the authorised route. Distinguish an explicit rejection from an unknown status. A missing acknowledgement is not always proof that no payment occurred.

Have the authorised owner decide any correction or resubmission. HR should not repeatedly request another payment merely because its own screen lacks confirmation. A coordinated recovery process needs to check the earlier instruction before creating another.

If recipient information is wrong, follow the organisation's verification process before changing it. Preserve the original payment context so the team can explain which destination was used for the earlier attempt and what changed afterwards.

## Who should communicate with the employee?

Name a continuing contact who can obtain the relevant finance status and explain the next step. The employee should not need to contact several departments to discover whether a claim is awaiting approval, processing or recovery.

Give an accurate update without inventing a completion date. If the responsible team has accepted an investigation but has not established the final outcome, state that distinction. An apology or a closed HR ticket does not establish reimbursement.

Limit shared evidence to the recipient's need. A batch file can contain other employees' details, so an individual status enquiry should not be answered by distributing the entire payment output.

## What if reimbursement uses payroll?

Keep the source claim linked to the intended payroll period and relevant processed component. An approved expense reaching a payroll input is another handover, not necessarily the final settlement outcome.

Verify the actual payslip and payment process with the financial owner. A claim processed later than expected may need an explanation of both the earning or expense period and the settlement period. Do not silently change the underlying dates to make the current report easier to reconcile.

## What should acceptance testing include?

Use fictional employee-paid and company-paid costs, a partially approved claim, a rejected payment and an instruction whose result is temporarily unknown. Ask the reviewer to identify the current state and responsible next action for each.

Compare individual claim identities as well as the total. Two opposite employee-level errors can leave a grand total unchanged. The process is dependable when each person receives an explainable outcome and unresolved items remain visible.

For related calculation boundaries, read [HRMS payroll input review](/blog/2026/12/26/hrms-payroll-inputs-explain-a-calculation-difference/). For a communication request that needs clarification, see [HRMS email replies](/blog/2026/12/25/hrms-email-keep-replies-attached-to-the-right-work/).

*Official Odoo 20 Expenses sources reviewed on 12 December 2026. Claims, amounts and payment exceptions are illustrative. No claim was approved, payment instructed or financial treatment determined for a real employee.*

For help defining handovers between HR and finance, see [Odoo consulting services](/services/odoo-consulting/).
