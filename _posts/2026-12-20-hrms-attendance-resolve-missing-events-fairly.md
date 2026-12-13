---
layout: post
title: "HRMS Attendance: Resolve Missing Events Fairly"
date: 2026-12-20 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Attendances, Employees, Data Quality, Payroll, Reporting, Best Practices]
hub: hr
description: "Investigate missing HRMS clock events before classifying an absence. Compare device, schedule and employee evidence, then review the downstream effect."
faqs:
  - q: "Does a missing clock event prove an employee was absent?"
    a: "No. The event may be missing because of a device, integration or recording issue. Establish the facts through the organisation's approved review process before assigning an attendance outcome."
  - q: "Should HR fill a missing check-out with scheduled hours?"
    a: "Only under an approved rule that distinguishes an estimated value from verified attendance. A scheduled finish is not evidence that the person actually left at that time."
  - q: "Does correcting attendance automatically settle payroll?"
    a: "No. Verify which downstream calculations or approved outputs use the changed information and follow their appropriate correction and release process."
---

**Short answer:** Investigate a missing attendance event before turning it into an employee conclusion. Compare the expected schedule, raw recording source, integration state and appropriate employee or manager evidence. Preserve the difference between an observed time, an approved correction and an estimate, then check which downstream records need review.

## What problem does the employee encounter?

Consider an illustrative warehouse employee who checks in at a kiosk but finds no check-out on the following day's record. The manager assumes the employee left early. The employee says the kiosk displayed a confirmation, while IT reports delayed synchronisation during the evening.

None of those statements alone resolves the case. The HRMS record is incomplete, the employee's explanation needs an appropriate review, and the integration may contain evidence that has not reached the application. Treating the missing event as a proved absence would go beyond what is currently known.

This guide concerns attendance evidence and operational review. It does not determine pay entitlement, disciplinary outcomes or local working-time obligations. Those decisions require the organisation's authorised policy and relevant specialist review.

## Which sources should be compared?

Identify the relevant information without collecting unrelated employee data:

| Source | What it can help establish | Important limitation |
| --- | --- | --- |
| Expected schedule | When work was planned | A plan does not prove actual attendance |
| Raw device event | What the recording device captured | Device time and employee mapping may need validation |
| Integration job | Whether an event was accepted, rejected or delayed | A successful job may contain individual exceptions |
| Application record | What the HRMS currently represents | Current display may omit an unprocessed source event |
| Approved correction | What the reviewer accepted and why | A correction should not be disguised as an original device observation |

Odoo 20's [Attendances documentation](https://www.odoo.com/documentation/20.0/applications/hr/attendances.html) describes time-clock records, access and validation behaviour. A third-party clock or gateway still needs its own documented mapping and reconciliation process.

## How should the missing event be classified?

Begin with an unresolved exception rather than selecting the most convenient final category. Determine whether the source contains an event for the relevant employee and time. Check rejected rows, duplicate filters and whether a different date or time zone changes where the event appears.

If an event exists but was not processed, correct the transfer mechanism and verify the resulting record. If the device reference is wrong, resolve the identity mapping before moving the event to another employee. If no reliable source event exists, follow the approved human correction process and preserve the evidence used.

Do not manufacture a clock event merely to make the record look complete. An authorised estimated finish can be represented as such where policy allows it, with its reason and reviewer distinguishable from machine-captured data.

## What does an illustrative investigation show?

The warehouse integration contains a rejected evening event because a device identifier was not mapped after a badge replacement. The corresponding time is plausible, but the team still checks that the identifier belongs to the right employee.

Once the mapping is confirmed, the integration owner repairs the source relationship and processes the event through the agreed mechanism. HR reviews the completed attendance record and checks whether the same mapping affected other events. The employee's initial report becomes useful diagnostic evidence rather than an automatic admission of fault.

A contrasting case has no device event and no reliable corroborating record. That case remains a correction decision under the organisation's policy. The successful technical repair of the first case should not be copied into the second as though it supplied missing evidence.

## Who may correct the record?

Use the actual permissions and approval process. The Odoo attendance guide distinguishes user and approver capabilities; the organisation must verify how its installed version and custom integrations implement them. A person who can inspect a raw event does not necessarily have authority to approve its HR treatment.

Keep the corrected value, reason and supporting reference available to the appropriate reviewer. Avoid unrestricted notes containing personal information unrelated to the event. The employee should have a clear route to question a result through the approved process.

Review repeat causes. A growing list of corrections can indicate device usability, configuration or training problems. It should not automatically be interpreted as employee misconduct or solved by granting every user unrestricted editing access.

## What happens after the correction?

Identify reports, work-time reviews and payroll inputs that depend on the record. Establish whether those outputs are still drafts or have already passed an approval or release boundary. A corrected attendance screen does not prove all downstream results have been refreshed and accepted.

For Odoo 20 specifically, do not reuse old instructions about stored payroll work-entry conflicts without checking the current architecture. The official [work-entry reference](https://www.odoo.com/documentation/20.0/developer/reference/standard_modules/payroll/work_entries.html) describes a changed computation model. Keep version-specific technical procedures separate from the evidence process here.

## What should a rehearsal demonstrate?

Use fictional records to test a delayed event, an unmapped badge, a missing source event and a correction after an output was approved. Ask the reviewer to explain which facts are observed and which are authorised judgements.

The process is usable when every exception has a reasoned next action and its consequences can be traced. Merely reducing the number of blank check-outs does not establish that the attendance data became more accurate.

For the existing correction workflow, read [attendance evidence before payroll](/blog/2026/11/25/odoo-attendance-correction-approval/), retaining its stated product-version scope. For source identity across systems, see [HRMS gateway design](/blog/2026/12/16/hrms-gateways-keep-identity-and-requests-together/).

*Official Odoo 20 attendance and work-entry sources reviewed on 12 December 2026. The kiosk and badge examples are illustrative; no employee event, payroll amount or live device was tested.*

For help designing attendance exception ownership, see [Odoo consulting](/services/odoo-consulting/).
