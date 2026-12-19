---
layout: post
title: "HRMS Time Data: Trace Rounding Across Boundaries"
date: 2027-02-15 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Timesheets, Reporting, Accounting, Data Quality, Integration, Best Practices]
hub: hr
description: "Trace HRMS time differences through units, display precision and rounding stages. Use a worked comparison before changing entries or downstream rules."
faqs:
  - q: "Does 1.30 decimal hours mean one hour and thirty minutes?"
    a: "No. Under a decimal-hour interpretation, 1.30 hours is one hour and eighteen minutes. Establish the source format before treating a value as hours and minutes."
  - q: "Should a report total equal the sum of its rounded displayed lines?"
    a: "Not necessarily. It may total higher-precision values before rounding. Establish the actual calculation order and the intended reporting requirement."
  - q: "Does this guide specify lawful payroll or billing rounding?"
    a: "No. It diagnoses representations and arithmetic. Applicable wage, customer and accounting treatment require the relevant authorised and specialist review."
---

**Short answer:** Trace a time difference through its unit, stored or exported precision, display format and rounding stage before changing the underlying work record. Summing rounded lines can differ from rounding their unrounded total. Those arithmetic facts explain possible mechanisms without establishing which payroll or customer treatment is authorised.

## Why do two correct-looking displays disagree?

A fictional export contains three entries of twenty minutes. Another view displays each as 0.33 decimal hours and adds the displayed values to produce 0.99. A source-based total still reports one hour.

The difference can arise from representation and calculation order rather than missing work. Changing one employee entry to force the displays to agree could corrupt otherwise accurate source evidence.

This article addresses precision boundaries. It does not recommend a payroll rounding interval, a billing increment or an employment entitlement.

## What units should be established first?

Write down the unit and format at every boundary. A colon-separated time, decimal hours and a duration in minutes are different representations.

| Value under stated interpretation | Meaning |
| --- | --- |
| 1:30 as hours:minutes | Ninety minutes |
| 1.50 decimal hours | Ninety minutes |
| 1.30 decimal hours | Seventy-eight minutes |
| 90 as minutes | Ninety minutes |

These examples assume the formats explicitly stated in the table. A column heading such as Time alone does not establish which interpretation an interface uses.

## Which stages need tracing?

Identify what the source records, what the interface exports and what the receiver calculates. A screen can display fewer digits than the underlying value.

The [Odoo 20 Timesheets documentation](https://www.odoo.com/documentation/20.0/applications/services/timesheets.html) provides the context of time entries and period totals. It does not establish the precision and conversion rules of every external export, custom report or payroll integration.

Verify those rules in the actual release and interfaces. The arithmetic worksheet below is a diagnostic proposal, not a claim that Odoo uses a particular rounding sequence.

## How does the twenty-minute example work?

Twenty minutes is one third of an hour. If the chosen display rounds each line to two decimal places, three displayed lines of 0.33 add to 0.99. The exact underlying durations still total sixty minutes, or 1.00 hour when the aggregate is displayed to two decimals.

The hundredth-of-an-hour display difference corresponds to thirty-six seconds. This is illustrative arithmetic, not a measured loss or a finding about a live system.

The reviewer must establish which calculation the report intends to communicate. They should not assume that summing visible rounded cells reproduces the total's basis.

## Which comparison worksheet can be reused?

Complete the unit and precision columns explicitly. Leave policy conclusions with the authorised owner.

| Boundary | Unit/format | Input evidence | Conversion/rounding rule | Result | Owner |
| --- | --- | --- | --- | --- | --- |
| Source activity | ______ | ______ | ______ | ______ | ______ |
| Entry or import | ______ | ______ | ______ | ______ | ______ |
| Line display | ______ | ______ | ______ | ______ | ______ |
| Aggregate report | ______ | ______ | ______ | ______ | ______ |
| Receiving process | ______ | ______ | ______ | ______ | ______ |

Add a specimen reference and the calculation order for each case. A label saying two decimals is insufficient if nobody knows whether rounding occurs before or after summing.

## Which competing causes should be ruled out?

A difference can also arise from missing entries, different periods, filters, duplicate import or an incorrect unit conversion. Precision should not become an excuse to dismiss a substantive source problem.

First reconcile the population and relevant dates. Then compare the same durations through the selected boundaries. This prevents a rounding explanation being used for two reports that never included the same work.

The [time-purpose guide](/blog/2027/01/07/hrms-project-time-keep-attendance-and-cost-distinct/) addresses differences between attendance, project effort and downstream quantities. Establish that those meanings align before treating the problem as arithmetic alone.

## How should an authorised rule be reviewed?

Identify the process and applicable arrangement. A display convention need not govern a customer charging quantity, and neither automatically determines wages. Those choices require the appropriate review.

If a technical conversion fails to implement an agreed rule, record the mismatch and its affected scope. If the rule itself is undecided, do not let the current interface behaviour become the default policy silently.

Preserve source evidence and approved corrections. A downstream presentation change should not rewrite the recorded work merely to make a report look tidy.

## What should acceptance testing include?

Use fictional durations that expose the boundaries: exact halves, thirds, values close to a stated rounding boundary and a value presented in the wrong unit. Define the expected interpretation independently of the receiver's output.

Compare line values and aggregate values through the actual interfaces. Record any precision lost in export and whether the next process receives the intended unit.

The diagnostic is ready when the reviewer can reproduce where the difference arises and identify the owner of the relevant rule. A small numerical gap is neither automatic proof of missing effort nor authority to change payroll treatment.

*Official Timesheets text re-read on 19 December 2026 from the retained December cache. Numerical examples are original arithmetic; no live report, payroll rule or billing calculation was tested or changed.*
