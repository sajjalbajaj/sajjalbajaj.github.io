---
layout: post
title: "HRMS Salary Adjustments: Preserve Basis and Period"
date: 2027-01-02 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Payroll, Accounting, Employees, Data Quality, Compliance, Best Practices]
hub: hr
description: "Review HRMS deductions, loans and salary adjustments through their authority, period and stopping condition. Trace each result without assuming a rate."
faqs:
  - q: "Does a configured deduction rule establish that a deduction is lawful?"
    a: "No. The calculation can run without establishing the legal or contractual basis. A qualified reviewer must confirm the applicable authority, limits and employee requirements."
  - q: "Why can an agreed deduction continue for an extra period?"
    a: "A recurring input, stale balance, incorrect end condition or duplicate source can keep it active. Trace the resulting line back to its approved schedule and remaining position."
  - q: "Should a historical payslip simply be overwritten to correct an adjustment?"
    a: "The permitted correction process depends on the payroll arrangement and local requirements. Preserve the original decision and use the approved adjustment process rather than silently changing issued history."
---

**Short answer:** Connect every salary adjustment to its authorised basis, applicable period, calculation source and stopping condition. Reconcile recurring deductions or repayments against the approved schedule and actual prior results. A mathematically correct payslip line can still be wrong because it applies to the wrong period, repeats a completed adjustment or lacks the required authority.

## What makes a recurring adjustment difficult to diagnose?

In an illustrative payroll, an employee's approved advance recovery is scheduled over several periods. The final agreed recovery appears, but the same amount is deducted again in the following run. The payroll rule calculates exactly as configured. The failure is that its input remained active after the agreed stopping point.

Another employee has a one-off correction entered twice: once through an imported adjustment and once manually. Each entry looks reasonable in isolation. Together they produce a duplicate result.

These are process and data questions before they are formula questions. Neither example establishes any real client's arrangement, a lawful deduction amount or a universal rule for employee loans.

## What evidence belongs behind an adjustment?

Distinguish the authority for the adjustment from its implementation. A reviewer should be able to establish:

1. The approved reason and the employee or obligation it concerns.
2. The applicable jurisdictional, contractual and policy review.
3. The amount or calculation basis, without relying on an unexplained free-text label.
4. The first applicable period and any end date, balance or other stopping condition.
5. The source used by payroll and any approved revision.
6. The actual results already applied and any later correction.

The evidence should be accessible to the roles that need it without exposing sensitive personal circumstances across the organisation. A generic deduction code may be appropriate on a broad operational report while detailed supporting records remain restricted.

## How does this relate to Odoo salary rules?

The [Odoo 20 salary-rule documentation](https://www.odoo.com/documentation/20.0/applications/hr/payroll/salary_rules.html) explains that rules belong to salary structures, have conditions and calculation methods, and are processed in sequence. It also describes employee and payslip inputs and warns that creating or modifying rules should be done only when necessary.

That provides a technical context for tracing a result. It does not determine whether a specific deduction is permitted or which statutory limits apply. The [developer payroll reference](https://www.odoo.com/documentation/20.0/developer/reference/standard_modules/payroll.html) also distinguishes the generic payroll engine from country localisations. Verify the installed release and localisation rather than importing another country's examples as employee entitlements.

No rate, interest treatment, repayment priority or legal consent standard is prescribed here. Those decisions require the responsible payroll and specialist review.

## How should an unexpected line be traced?

Start with the employee, period and specific line. Identify its rule and the input actually used. Was it a recurring employee value, a one-off payslip input, an imported schedule or a separate attachment? Do not infer the source from the line's display name alone.

Compare that source with the approved schedule. Inspect effective dates, remaining balance and any condition intended to stop future application. Check whether a revised decision replaced the original or accidentally created an additional active input.

Then reconcile prior results. A planned repayment and an amount actually applied are different records. If a past period was reversed or adjusted, establish how that event affected the remaining position. Subtracting the original schedule automatically can misstate what remains.

Finally, inspect other sources for the same obligation. An import and a manual entry may use different references even when they represent one agreed item. The reviewer needs a business identity for that obligation, not merely confidence that two database rows have different IDs.

## What happens in the extra-period example?

The payroll reviewer compares the active input to the approved recovery schedule and the previously applied lines. The evidence shows that the intended stopping condition was not reflected in the input used by the new run.

Before issuing the run, the authorised team follows its correction procedure and confirms the resulting employee line. It also checks the next eligible period to establish that the condition no longer repeats. A change that fixes today's net figure but leaves the recurring source active would not address the cause.

If the incorrect payslip was already issued or a payment occurred, the matter follows the approved correction and employee communication process. The team preserves the earlier result and the decision explaining the adjustment. This guide does not assume that editing a historical document is a permitted remedy.

For a related source-to-result investigation, see [explaining a payroll calculation difference](/blog/2026/12/26/hrms-payroll-inputs-explain-a-calculation-difference/).

## What should acceptance testing prove?

Use fictitious obligations and payroll periods. Cover a one-off item, a recurring schedule, its final applicable period, a changed approval, an imported duplicate and a reversal of a previous result. Include an employee outside the intended eligibility scope.

The expected outcome must be defined by the authorised payroll reviewer before testing. Establish both the line that should appear and the line that should not appear in the following period. Inspect the calculation basis and resulting remaining position, not just the final net total.

A controlled process can explain each active adjustment and why it should continue or stop. It also leaves a reviewable trail when the approved basis changes. That is the practical requirement before anyone trusts a recurring input to run without further attention.

*Official source scope reviewed on 13 December 2026. All payroll scenarios are illustrative and jurisdiction neutral. No statutory deduction rates, loan terms or compliance guarantees are provided.*
