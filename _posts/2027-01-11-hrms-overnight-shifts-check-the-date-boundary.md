---
layout: post
title: "HRMS Overnight Shifts: Check the Date Boundary"
date: 2027-01-11 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Planning, Scheduling, Attendances, Time Off, Payroll, Data Quality]
hub: hr
description: "Trace HRMS overnight shifts through local time, date boundaries and report definitions. Explain differences before changing attendance or payroll inputs."
faqs:
  - q: "Should an overnight shift always belong entirely to its start date?"
    a: "That is an operational reporting choice, not a universal rule. Establish the appropriate allocation for each reporting, payroll and policy purpose through authorised review."
  - q: "Can a time-zone display difference mean the attendance is wrong?"
    a: "Not necessarily. Compare the underlying timestamps and the time zone used by each view before altering the source record. The same event can display on different local dates."
  - q: "Does this guide specify overtime or public-holiday pay treatment?"
    a: "No. Applicable working-time, payroll and holiday requirements depend on the jurisdiction and arrangement. The guide concerns timestamp and reporting evidence."
---

**Short answer:** Investigate overnight-shift differences from the actual start and end instants, the relevant local time zone and each report's allocation rule. Keep roster, attendance and payroll interpretations distinct. A shift crossing midnight can be represented differently for legitimate purposes, so establish the intended date boundary before changing employee records.

## How can one shift appear on two different days?

Consider an illustrative shift from 22:00 on Monday to 06:00 on Tuesday at a site using one local time zone. The roster reports it under Monday because that is its start date. An attendance report splits the interval at midnight. A central dashboard uses another time zone and displays a different date window.

All three views may describe aspects of the same interval. A discrepancy does not establish which view is wrong until their definitions are understood.

A real error can still exist: the import may have interpreted a local timestamp as though it were UTC, or a missing check-out may have extended the interval. The diagnosis must distinguish representation from incorrect source evidence.

## Which timestamps should be compared?

Identify the original event values, their time-zone meaning and the display conversion. A timestamp without an understood zone or offset is ambiguous when records move between systems.

Separate the scheduled shift from recorded attendance. The roster represents intended cover; attendance represents recorded events under its configured process. Copying the schedule into attendance to eliminate a difference would replace evidence with an assumption.

| Element | Review question |
| --- | --- |
| Scheduled interval | What cover was planned at the site? |
| Source events | What check-in and check-out evidence exists? |
| Source time context | What zone or offset gives those values meaning? |
| Display zone | How is the current user or report presenting the interval? |
| Allocation rule | Which reporting day or period receives the interval? |
| Downstream interpretation | What does payroll or another process do with it? |

The same interval can need different allocation rules for different purposes. Those choices should be explicit and approved rather than hidden in a report filter.

## What happens at midnight and period end?

Check whether the reporting window includes whole shifts, events whose start lies in the window or only the portion of an interval within the window. Each definition can produce a different daily result.

The issue becomes more visible at month end. A shift beginning in one month and ending in another may be selected by one report and omitted by another if their boundaries are incompatible. Reconcile the actual interval before concluding that hours are missing.

Public holidays, overtime and other payroll classifications require their own jurisdictional and policy review. A reporting choice to place the shift under Monday does not determine the legal or payroll treatment of work after midnight.

## How does the Odoo documentation help?

The official [Planning documentation](https://www.odoo.com/documentation/20.0/applications/services/planning.html) provides the shift and resource-scheduling context. The separate [Attendances documentation](https://www.odoo.com/documentation/20.0/applications/hr/attendances.html) addresses recorded check-in and check-out activity.

Neither source, by itself, establishes the correct date-allocation rule for a custom report or the employer's payroll arrangement. Verify the installed release, integration and relevant configuration. This guide does not claim that a particular setting automatically resolves all overnight-shift cases.

## What would the Monday-night investigation establish?

The reviewer first confirms the site and event time context. They compare the scheduled interval with the supported attendance events, then view those same instants through the time zones used by the reports.

If the underlying events agree, they inspect each report's allocation definition. The correction may be a misleading label or an inappropriate comparison rather than a change to employee attendance.

If the import applied the wrong time context, the authorised team corrects that mechanism and follows the appropriate route for affected records and downstream outputs. Moving one timestamp manually without fixing the import would leave future shifts exposed to the same problem.

The [project-time reconciliation guide](/blog/2027/01/07/hrms-project-time-keep-attendance-and-cost-distinct/) explains another reason totals can differ: records may represent different work purposes even when their dates align.

## What additional cases need attention?

Where relevant to the location, include daylight-saving transitions. A displayed local start and end time may not establish elapsed duration without the appropriate offset context. Do not assume every location changes clocks or uses the same transition date.

Check employees working away from their normal site, future roster changes and late check-outs. A user's profile time zone may not be the intended site-reporting zone. The process should identify which context governs the decision rather than silently using whichever setting is easiest to access.

## What should an acceptance exercise demonstrate?

Use fictitious intervals crossing midnight, month end and a relevant offset change. Include a missing check-out and an event imported with incorrect time context. Define the expected roster, attendance and report representations before testing.

Ask reviewers to trace one interval through the source, display and allocation. Confirm that legitimate differences remain explainable and that an actual timestamp error is not dismissed as a display issue.

The practical outcome is a report whose boundaries people can understand. A clean daily total is useful only when it represents the intended interval and purpose without silently changing the evidence of the employee's work.

*Official application scope reviewed on 13 December 2026. Scenarios are illustrative; no overtime, holiday-pay or working-time entitlement is prescribed.*
