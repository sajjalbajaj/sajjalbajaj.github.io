---
layout: post
title: "HRMS Variable Pay: Preserve the Earning Decision"
date: 2026-12-27 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Payroll, Sales, Finance, Employees, Data Quality, Best Practices]
hub: hr
description: "Trace HRMS variable pay from an approved earning basis to the correct employee and period. Keep eligibility, calculation, adjustments and payment distinct."
faqs:
  - q: "Does a commission formula establish that an employee earned the amount?"
    a: "No. The earning basis, eligibility, period and approval must also be established under the applicable arrangement. Correct arithmetic can still use the wrong business facts."
  - q: "Should earning period and payroll processing period always match?"
    a: "Not necessarily. A later processing period can contain an earlier earning or adjustment where the authorised arrangement permits it. Preserve both periods and their explanation."
  - q: "Does this article prescribe a commission rate?"
    a: "No. The numerical example is illustrative. Actual remuneration terms, applicable obligations and payroll treatment require the appropriate review."
---

**Short answer:** Connect variable pay to the approved basis on which it was earned, the employee entitled to it and the periods in which it is earned and processed. Keep eligibility, arithmetic, approval and settlement distinguishable. A correctly calculated number is not sufficient when the underlying sale, allocation or earning condition is wrong.

## What causes an employee to dispute variable pay?

Consider an illustrative sales employee expecting a commission. The payroll input contains a value, but the employee cannot connect it to the relevant transactions. Sales believes one deal belongs in an earlier period, finance has recorded a later adjustment and payroll received only a total.

The amount may be right or wrong. The immediate problem is that the earning decision has been separated from its supporting facts. Recalculating the total without reconstructing those facts risks producing another unexplained result.

This guide describes operational requirements for variable pay. It does not determine contractual entitlement, prescribe a commission scheme, supply statutory rates or decide tax treatment. The applicable arrangement and jurisdiction need the appropriate authorised review.

## What should an earning record explain?

Identify the basis that makes an amount eligible for processing:

| Element | Review question |
| --- | --- |
| Employee | Which person or approved allocation receives the earning? |
| Basis | Which transaction, target or performance event supports it? |
| Rule version | Which agreed arrangement applied to that event? |
| Earning period | When did the event qualify under that arrangement? |
| Processing period | In which payroll period will it be handled? |
| Approval | Who accepted the business facts and any exception? |
| Adjustment link | Does the amount correct or reverse an earlier earning? |

Do not let a spreadsheet total become the only surviving record of those decisions. Keep the source detail in an approved location and provide the necessary reference to payroll without distributing unnecessary commercial or employee information.

## Why do eligibility and calculation need separate checks?

A formula can be applied accurately to an ineligible transaction. A valid transaction can also be allocated to the wrong employee or included twice. Those are business-data errors that changing the percentage will not resolve.

Confirm the event that qualifies the earning under the reviewed arrangement. An opportunity marked won, an invoice, a collected payment and a completed service are different events. The organisation must decide which one applies rather than allowing an integration to choose silently because one status is easier to read.

When responsibilities are shared, retain the approved allocation method. A later account-owner change should not automatically rewrite who was entitled to an earlier earning unless the arrangement explicitly requires that treatment.

## How does an illustrative calculation help?

Suppose a fictional reviewed scheme applies 2% to 100,000 units of eligible business for a particular earning record. The simple calculation produces 2,000 units before any other applicable treatment. This rate is an example, not a recommendation.

Now suppose the same 100,000-unit basis appears twice because two exports included the transaction. Each calculation is arithmetically correct, but the combined input is wrong. The reviewer needs transaction identity and scope evidence to recognise the duplicate.

A second case contains a legitimate later adjustment. It should reference the original earning and explain the authorised treatment rather than appearing as an unrelated unexplained negative or positive amount. The employee and reviewer need to understand what changed.

## What should payroll receive?

Provide the approved employee, amount or supported input, processing period and source reference. Include the evidence needed to distinguish new earnings from adjustments and repeat submissions. Establish how rejected or incomplete inputs return to the responsible commercial owner.

Odoo's [salary-rule documentation](https://www.odoo.com/documentation/20.0/applications/hr/payroll/salary_rules.html) describes configurable calculation rules and inputs. It does not define the employer's commission eligibility or guarantee that a custom earning process is implemented correctly.

The [Odoo 20 payroll developer overview](https://www.odoo.com/documentation/20.0/developer/reference/standard_modules/payroll.html) provides the relevant architecture context. Verify the installed localisation, rules and input path before mapping a business earning into a payslip.

## How should late or corrected earnings be handled?

Preserve both the original earning period and the approved processing decision. A late entry is not automatically a current-period earning merely because it was entered today. The appropriate treatment depends on the arrangement and relevant requirements.

Record the reason for correction and its link to any earlier processed item. Before an input is resubmitted, establish whether the earlier attempt was rejected, remains pending or was already processed. A missing local confirmation does not prove that payroll never received it.

Keep correction authority clear. A salesperson explaining a transaction does not necessarily authorise payroll treatment, and a payroll operator's technical ability to edit an input does not establish the underlying commercial decision.

## What should a reconciliation compare?

Compare approved earning records with accepted payroll inputs and the relevant processed components. Investigate missing records, duplicate identities, different amounts and changed periods separately.

Do not rely only on matching grand totals. An overstatement for one employee and understatement for another can cancel out. The employee-level and earning-level relationships matter even when the batch total looks correct.

Rehearse a normal earning, shared allocation, duplicate submission, late correction and employee reassignment. The reviewer should explain the basis and final treatment without reconstructing everything from email threads.

For the resulting calculation investigation, read [HRMS payroll variance review](/blog/2026/12/26/hrms-payroll-inputs-explain-a-calculation-difference/). For altered approvals, see [HRMS changed requests](/blog/2026/12/21/hrms-approvals-recheck-a-changed-request/).

*Official Odoo 20 payroll sources reviewed on 12 December 2026. The scheme, rate and amounts are illustrative and do not represent contractual advice, actual earnings or a completed payroll calculation.*

For help making variable-pay inputs reviewable, see [Odoo consulting services](/services/odoo-consulting/).
