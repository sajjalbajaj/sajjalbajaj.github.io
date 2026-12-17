---
layout: post
title: "HRMS Project Pickers: Test Lookalike Work Names"
date: 2027-02-01 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Timesheets, Project, Data Quality, Training, Employees, Best Practices]
hub: hr
description: "Test HRMS project selection with lookalike work names and missing context. Use a specimen matrix to make the right allocation distinguishable before entry."
faqs:
  - q: "Does a unique project ID make every choice clear to employees?"
    a: "Not necessarily. The identifier can be unique in the database while the visible choices remain indistinguishable. Test what the ordinary user actually sees and understands."
  - q: "Should a project name include private customer information to make it distinctive?"
    a: "Use the minimum appropriate context for the intended audience. Clear selection should not require exposing confidential commercial or personal details."
  - q: "Does this article prescribe a standard Odoo project-picker customisation?"
    a: "No. It defines selection and training requirements. Verify the available views, permissions and supported options before choosing a configuration or custom change."
---

**Short answer:** Test whether the person recording time can distinguish the permitted work choices using the information actually visible in the selector. Database uniqueness is insufficient when names, tasks or customer contexts look alike. Build a small specimen set and record where additional approved context or a clearer operating convention is needed before any real entry is created.

## Why does the wrong project get selected despite careful training?

Consider a fictional employee assigned to two implementations. Both visible project names are “Implementation”, and both have a task called “Review”. One belongs to a customer engagement; the other is internal preparation for a later project.

The employee selects the first search result. The database records a valid project and task, so no technical error occurs. The employee did not have enough visible context to make the intended distinction reliably.

This is a selection-design task. Once an incorrect allocation has already affected downstream work, use [time-correction reconciliation](/blog/2027/01/29/hrms-timesheet-corrections-keep-payroll-and-billing-aligned/). Requiring a later correction is not a substitute for making the choices understandable.

## What should be compared in the actual selector?

Inspect the ordinary role's view, not just the administrator's project form. Search results, recent choices, mobile layouts and task sublists can display different context.

| Selection element | Question for the reviewer |
| --- | --- |
| Project label | Can the employee recognise the intended work? |
| Task label | Is the same task name used under several projects? |
| Supporting context | Which permitted customer, team or reference is visible? |
| Availability | Are inactive or irrelevant choices still offered? |
| Search behaviour | Do realistic terms find the intended record? |
| Role access | Can the employee see only appropriate information and choices? |

A naming convention can help, but its usefulness must be tested. An abbreviation familiar to the project office may be meaningless to a new employee.

## What product facts are established?

The [Odoo 20 Timesheets documentation](https://www.odoo.com/documentation/20.0/applications/services/timesheets.html) describes recording time against projects and tasks and explains that project settings and user permissions affect timesheet use.

It does not establish that the visible labels in a particular deployment distinguish every assignment or that a proposed extra column is supported in every selector. Review the actual version, device and configuration before recommending a technical change.

This article's worksheet is vendor-independent acceptance guidance. It is not a claim that the requested HRMS already offers a specific project-picker feature.

## How should the fictional specimen set work?

Create harmless work records that deliberately expose ambiguity. The example below uses invented references and no real customer information.

| Specimen | Visible name under review | Intended distinction |
| --- | --- | --- |
| P-A | Implementation / Review | Customer engagement A, current phase |
| P-B | Implementation / Review | Internal preparation, non-customer work |
| P-C | Implementation / Review | Earlier closed phase that should not be used for new work |
| P-D | Support / Review | Separate service activity with its own owner |

Give the test user a short task description, such as “record today's internal preparation for the next phase”. Ask which choice they would use and what visible evidence supports it. Do not reveal the answer through a facilitator hint that ordinary employees will not receive.

## What should be recorded when a choice is ambiguous?

Capture the search phrase, displayed choices, selected option and the user's reasoning. The purpose is to identify the missing distinction, not to blame the person for choosing between identical labels.

Use this inline review sheet:

| Field | Entry |
| --- | --- |
| User role and device | ______ |
| Work instruction supplied | ______ |
| Search phrase and visible results | ______ |
| Chosen specimen and stated reason | ______ |
| Missing or misleading context | ______ |
| Proposed naming or workflow change | ______ |
| Privacy and access review needed | ______ |
| Recheck result | ______ |

The last field remains blank until the proposed change is actually reviewed. A specimen table is a test design, not evidence that the test has passed.

## Which changes should be considered first?

Consider whether a clearer approved naming convention, task description or assignment instruction resolves the ambiguity. Do not jump to custom code before establishing what context the employee needs.

Also review irrelevant choices. A historical project may need to remain available for authorised correction while being inappropriate for routine new allocation. The organisation must define that distinction and verify what the tool can enforce.

Any supporting context must respect the audience. Adding a confidential contract value to every search result would introduce an unnecessary disclosure while trying to solve a naming problem.

## What if one label serves several legitimate uses?

A general project name can be acceptable when another reliable visible field provides the necessary distinction. The acceptance criterion is the employee's ability to identify the intended work from permitted information, not a universal demand for long names.

Where the task itself is unclear, return to the work owner. A better selector cannot decide whether a meeting belonged to one engagement or another when the business assignment was never established.

Training should teach the clarification route for those cases. The [time-record teach-back](/blog/2027/02/01/hrms-time-training-check-what-learners-can-explain/) supplies a related method for checking interpretation rather than button familiarity.

## What makes the selection design ready?

Recheck the specimens through the intended ordinary roles and devices after the proposed change. Include similar labels, missing optional context, an earlier phase and a record the role must not access.

Acceptance should show that the intended distinction is usable without exposing extra information or relying on administrator knowledge. A valid saved entry proves that the system accepted a reference; it does not prove the employee could reasonably choose the right one.

*Official Timesheets text reviewed on 15 December 2026 from the retained 13 December cache. Specimens and test instructions are fictional; no selector was changed or allocation test performed in production.*
