---
layout: post
title: "HRMS Project Time: Keep Attendance and Cost Distinct"
date: 2027-01-07 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Timesheets, Attendances, Project, Accounting, Reporting, Best Practices]
hub: hr
description: "Reconcile HRMS attendance, project effort and billable time without treating them as equal. Explain gaps through purpose, allocation and approved evidence."
faqs:
  - q: "Should attendance hours automatically become project timesheets?"
    a: "Not without a justified, reviewed allocation process. Presence and project effort answer different questions, and some attended time may concern other work, breaks or activities."
  - q: "Does approved project time automatically mean it is billable?"
    a: "No. Billing depends on the customer arrangement, applicable project settings and authorised review. Time can be valid internal effort without being chargeable to a customer."
  - q: "Is an attendance and timesheet difference always an employee error?"
    a: "No. It can reflect different scopes, dates, missing entries or legitimate non-project activities. Investigate the definitions and records before assigning a cause."
---

**Short answer:** Keep attendance, project effort, costing and customer billing distinct, then reconcile their relationships where the organisation needs them. A person being present does not establish which project they worked on, and an approved timesheet does not automatically authorise billing. Investigate differences using the purpose and evidence behind each record.

## Why can equal hours still be wrong?

Consider an illustrative consultant with eight recorded attendance hours. To clear a daily completeness warning, an import assigns all eight hours to a customer project. In fact, the day included internal training and work on a second engagement.

The attendance and timesheet totals now match perfectly. The allocation is still wrong, and a later invoice or margin report could inherit that error. Equality has been achieved by discarding the distinctions the organisation needed.

The objective is not to make every total identical. It is to explain the relationship between them under the relevant policies and customer arrangements.

## What question does each record answer?

Define the intended purpose before creating validation rules:

| Record | Business question |
| --- | --- |
| Attendance | What presence or check-in evidence is recorded? |
| Project timesheet | What effort is attributed to this work item? |
| Approved effort | What allocation has the responsible reviewer accepted? |
| Cost entry | What costing basis is applied to the relevant effort? |
| Billable quantity | What may be charged under the customer arrangement? |

These records can share a date and employee without representing the same quantity. Travel, training, leave and internal work require an explicit classification appropriate to the operation. This guide does not prescribe wage treatment, working-time rules or billable entitlements.

## How does Odoo Timesheets fit the distinction?

The official [Odoo 20 Timesheets documentation](https://www.odoo.com/documentation/20.0/applications/services/timesheets.html) describes logging, viewing and validating time across projects and employees. It also describes project and task context and the role of timesheets in time-and-material invoicing.

The documentation contains timer and manual-entry workflows, but their availability does not prove that every elapsed minute belongs to the selected project. The user and reviewer still need an appropriate allocation basis. A timer can help capture duration while an incorrect project selection produces misleading data.

The [Attendances documentation](https://www.odoo.com/documentation/20.0/applications/hr/attendances.html) addresses a different record context. Verify the actual configuration and any automation joining these sources before relying on a report that presents them as equivalent.

## How should an unexplained difference be investigated?

First align the comparison: employee, company, date window and time zone. A report using the attendance start date can differ from one using the timesheet date without either total being a complete description of the day.

Then compare scope. Does the timesheet report exclude internal projects or unapproved entries? Does attendance include a missing check-out? Have leave or other non-project activities been represented through an appropriate route?

Inspect allocation evidence rather than filling the largest gap automatically. Ask which work occurred and which record supports the classification. If an entry needs correction, preserve the reason and required approval rather than rewriting history to satisfy a completeness indicator.

Finally, examine downstream effects. A corrected project may affect cost attribution, customer reporting or billing eligibility. The responsible owners should know whether those processes already consumed the earlier version.

## What happens in the consultant example?

The reviewer establishes that the eight-hour import was a default allocation, not evidence of project effort. They compare the relevant work records and obtain the authorised correction. The internal training and second engagement are represented through the appropriate categories.

The billing reviewer separately checks the customer arrangement and the supported billable quantity. Valid effort may remain non-billable. The finance reviewer assesses any costing consequence through the approved accounting process.

A contrasting case involves fewer timesheet hours because one project report hides unapproved entries. The action is to resolve the review state, not create duplicate effort to match attendance. The same numerical gap can have a different cause.

For presence corrections, see [resolving missing attendance events](/blog/2026/12/20/hrms-attendance-resolve-missing-events-fairly/), which addresses the evidence behind the attendance record itself.

## What should a useful reconciliation report show?

Show the definitions and exclusions alongside the values. Separate missing allocation, pending approval, recorded non-project work and a source-data problem rather than grouping every difference under “unproductive time”.

Avoid using a completeness report as an automatic employee-performance judgement. It may reveal administrative timing or classification differences, not the quality or value of the work performed.

Assign ownership for each exception. An employee may clarify activity, a project lead may approve allocation and finance may review billing. One person's ability to edit a timesheet does not mean they have authority over every downstream decision.

## How should acceptance testing be designed?

Use fictional days containing internal work, two projects, leave, an interrupted timer and a corrected allocation after approval. Include a non-billable project and a billable project governed by the relevant demonstration arrangement.

Verify that legitimate differences remain explainable and that incorrect allocation is not accepted merely because totals match. Inspect what changes after correction in the project view, cost report and billing queue.

A trustworthy process preserves the meaning of each record. It can reconcile the day without turning presence into an unsupported invoice or an unexplained judgement about an employee.

*Official documentation reviewed on 13 December 2026. Examples are illustrative and do not establish pay, working-time or customer-billing entitlements.*
