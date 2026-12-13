---
layout: post
title: "HRMS Leave Calendars: Explain Conflicting Balances"
date: 2026-12-20 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Time Off, Calendar, Employees, Data Quality, Reporting, Best Practices]
hub: hr
description: "Reconcile HRMS leave balances through allocations, approved requests, pending work and calendars. Explain which date and policy each displayed total uses."
faqs:
  - q: "Can two different leave balances both be correct?"
    a: "Yes, if they measure different things, such as remaining allocated entitlement and availability after pending requests. Compare definitions, dates and included states before treating the difference as an error."
  - q: "Does adding a holiday always reduce a leave request?"
    a: "Not universally. The result depends on the applicable calendar, policy and configured treatment. Verify the intended rule and the installed system's behaviour."
  - q: "Should leave data be changed to match a spreadsheet total?"
    a: "Only after the difference is explained and the appropriate correction is approved. The spreadsheet may use another date, employee scope or definition of available leave."
---

**Short answer:** Explain a leave balance by showing its components, the date it represents and the request states included. Allocation, earned entitlement, approved leave, pending requests and calendar treatment can produce different legitimate totals. Reconcile those definitions before changing employee data or describing one screen as wrong.

## What question is the employee really asking?

An employee may ask, “Why do I have eight days on one screen and five on another?” They need to know what leave they can request and how existing requests affect that decision. A technical answer about refresh timing is insufficient if the screens actually represent different quantities.

Consider an illustrative policy with ten allocated days, two approved days and three requested days awaiting a decision. One view shows eight after approved leave. Another reserves pending requests and shows five. The arithmetic can be consistent while the labels remain confusing.

These numbers are a worked example, not an entitlement rule. The organisation must determine the applicable policy, employment terms and local requirements. This guide provides a reconciliation method rather than legal advice about leave availability.

## Which components need to be identified?

Start with a ledger of the events behind the balance:

| Component | Question to answer |
| --- | --- |
| Opening or allocated amount | Which approved source established the starting value? |
| Accrual | What period and qualifying inputs produced the increase? |
| Approved requests | Which requests consume the defined balance? |
| Pending requests | Are they reserved, displayed separately or excluded? |
| Adjustments | Who approved the correction and its reason? |
| Expiry or carryover | Which applicable policy governs the date boundary? |

Odoo's [Time Off documentation](https://www.odoo.com/documentation/20.0/applications/hr/time_off.html) describes requests, balances, allocations and accrual plans. It does not settle the organisation's entitlement interpretation or guarantee that every custom report uses the same definition.

## Why does the as-of date matter?

A balance today and a projected balance at a future request date answer different questions. An accrual due later may belong in a forecast without being available immediately. A report extracted before an adjustment may legitimately differ from the current record.

Write the date beside the total during investigation. Check the time zone where event timing matters, especially when a batch process or integration runs around a date boundary. Avoid comparing a historical export with a live screen as though both were the same snapshot.

Preserve the distinction between correcting an earlier mistake and applying a new policy prospectively. Changing a current allocation can have a different meaning from restating the balance that governed an earlier request.

## How can calendars explain an unexpected duration?

The employee's work pattern, relevant holidays, request units and applicable policy can affect how a duration is interpreted. A request covering two calendar dates need not represent two working days for every employee.

Confirm which calendar and work schedule apply to the person for that period. A part-time arrangement, a location change or a schedule effective date may explain why another employee's apparently similar request is not a valid comparison.

Do not edit a shared holiday or work calendar merely to repair one unexplained request. Establish the affected population and test the intended change before applying it to other employees. An isolated manual adjustment can also conceal a recurring calendar problem, so investigate the cause as well as the immediate total.

## What does the eight-versus-five example establish?

The reviewer identifies ten allocated days, two approved days and three pending days. They confirm that the first display reports remaining allocation while the second reports availability after reservation. No numerical correction is required under that illustrative definition.

The useful improvement is an explanation or clearer presentation. The employee can see the pending request and understand how its approval, rejection or withdrawal changes the future state. Silently adding three days would produce a new error while appearing to satisfy the original complaint.

A second case contains an approved request counted twice after an integration replay. That is a data issue, not a labelling issue. The reviewer traces the two records to the same source action and approves the supported correction. Similar symptoms can therefore need different remedies.

## Who owns a disputed interpretation?

The HR policy owner resolves the entitlement definition with appropriate advice. The application or integration owner explains the calculation and record behaviour. A line manager may confirm operational context without having authority to rewrite the policy.

Give the employee a clear statement of the finding, the included events and any remaining decision. Avoid exposing another employee's circumstances as a shortcut for explaining the comparison. Use a fictional example when a general demonstration is sufficient.

## How should acceptance be tested?

Prepare representative fictional cases: no pending leave, a pending request, a withdrawn request, a holiday crossing, a changed schedule and an approved adjustment. State the expected definition before looking at the calculated result.

Have a normal employee and an authorised reviewer explain the same case from their respective views. The screens need not display identical information, but the values should be reconcilable under the intended policy and access rules.

For configuration context, see [Time Off setup](/blog/2026/09/28/how-to-set-up-time-off-odoo/). For the distinction between effective dates and eligibility, read [HRMS policy-rule design](/blog/2026/12/18/hrms-policy-rules-separate-dates-and-eligibility/).

*Official Odoo 20 Time Off sources reviewed on 12 December 2026. The balance arithmetic is illustrative and is not a statutory leave calculation or an observed employee entitlement.*

For help reconciling policy meaning with application outputs, see [Odoo consulting services](/services/odoo-consulting/).
