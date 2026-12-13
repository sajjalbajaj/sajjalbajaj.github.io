---
layout: post
title: "HRMS Exports: Reconcile Who Was Left Out"
date: 2026-12-23 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Reporting, Employees, Data Quality, Privacy, Data Analytics, Best Practices]
hub: hr
description: "Reconcile HRMS export scope, filters and record identities before trusting totals. Investigate missing employees without broadening access unnecessarily."
faqs:
  - q: "Does a successful HRMS export contain every employee?"
    a: "Not necessarily. Selection, filters, permissions, company context and reporting dates can change the population. Define the intended scope and reconcile it against the output."
  - q: "Can matching row counts prove an export is correct?"
    a: "No. Duplicate or substituted rows can preserve the total while changing the population. Compare stable record identities and relevant totals as well as the count."
  - q: "Should access be widened to fix missing export rows?"
    a: "Only through an approved access decision where the task is legitimate. A missing row may reflect a correct restriction, a filter or an unresolved definition rather than insufficient permissions."
---

**Short answer:** Define the employee population an HRMS export should represent, then reconcile record identities, filters and relevant totals against that scope. A file downloading without errors proves little about completeness. Investigate omissions and duplicates without assuming that every recipient is entitled to every employee record.

## Why does an export discrepancy matter?

Consider an illustrative HR analyst preparing a workforce report for an authorised internal review. The agreed population contains 120 employees, but the exported file contains 100 rows. The analyst assumes twenty records are missing and asks for administrator access.

Several explanations remain possible. A saved filter may exclude one group, the current company context may be narrower, the requested date may differ from the source list, or the analyst may correctly lack access to part of the intended population. Each explanation requires a different decision.

This article concerns reporting accuracy and controlled data handling. It does not authorise an export or prescribe which employee information a recipient may receive. Confirm the purpose, audience and required fields through the organisation's approved process.

## What should the scope statement contain?

Record the definition before selecting rows:

| Scope element | Example question |
| --- | --- |
| Population | Which employees or employment relationships are included? |
| Date | Is this current information or an as-of snapshot? |
| Status | How are starters, leavers and inactive records treated? |
| Organisation | Which companies, locations or departments belong in scope? |
| Fields | Which values are required for the recipient's purpose? |
| Identity | Which stable reference allows a row to be reconciled? |

“All employees” is often too ambiguous. A payroll population, current headcount and everyone employed at any point in a period can legitimately differ. Use the definition required for the decision rather than the easiest total to obtain.

## How do product export tools affect the result?

Odoo's [export and import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes selecting records and fields for export. It establishes a tool capability, not that a particular saved selection represents the intended workforce.

Inspect active filters, selected records and company context in the installed interface. Confirm whether the extraction is based on the current screen, a saved report or a custom integration. Two routes can use different definitions even when their output columns look similar.

Retain enough extraction context to reproduce the file. The field list, selection criteria, time and responsible person can be more valuable than a filename such as “final report”, which says nothing about the underlying population.

## What does the 120-versus-100 example reveal?

The analyst first compares stable employee references. Ten omitted records are outside the selected company and another ten are excluded by an inactive-record filter. The business owner confirms which of those records belong in the requested reporting population.

If a restricted group is legitimately required, an authorised person or approved reporting process prepares the appropriate output. The analyst does not obtain broad access simply to make the number match. If the group was outside the intended purpose, the original expectation of 120 needs correction instead.

Keep the reconciliation decision visible. A corrected total without an explanation leaves the next analyst unable to determine whether the change was a scope revision, a permission decision or a repaired extraction.

## Why is row identity more useful than count alone?

An output of 120 rows can still contain two copies of one employee and omit another. A joined report may create several rows per person, making a row count different from an employee count. Define the unit of analysis before treating the total as headcount.

Compare the required identities and inspect duplicates, unexpected additions and missing records separately. Where relationships are involved, decide whether one employee with several assignments should produce one row or several. The answer depends on the reporting question, not a universal spreadsheet rule.

For numerical measures, reconcile by meaningful categories as well. A matching grand total can hide an incorrect allocation between companies or departments. Avoid releasing unnecessary detail merely to simplify the investigation; use an authorised comparison method.

## What should happen to exported files?

Keep them in the approved location with the intended audience and retention treatment. An accurate export can still create a privacy problem if shared more widely than its purpose requires. Removing a column label does not necessarily make the underlying data anonymous.

If the output is corrected after distribution, identify the superseded version and communicate the change appropriately. A recipient may continue using an earlier file unless the correction process makes the current version clear.

Do not edit figures manually to agree with a preferred total while leaving the extraction rule unexplained. If a controlled manual adjustment is necessary, preserve its basis, owner and relationship to the original output.

## Which acceptance cases should a report builder test?

Use fictional employees representing different companies, statuses and effective dates. Include a person with more than one relevant relationship and a record the test user should not access. Verify expected inclusion and exclusion, not only the file's appearance.

Ask another authorised reviewer to reproduce the scope. The process is ready when they can explain the population, locate the extraction definition and reconcile the output without relying on the original analyst's memory.

For the permissions behind reporting, read [HRMS access reviews](/blog/2026/12/19/hrms-access-reviews-test-what-each-role-can-do/). For date-sensitive interpretation, see [HRMS policy and effective dates](/blog/2026/12/18/hrms-policy-rules-separate-dates-and-eligibility/).

*Official Odoo 20 export sources reviewed on 12 December 2026. The employee counts and reconciliation are illustrative; no personnel export or access change was performed.*

For help making HR reporting reproducible and reviewable, see [Odoo consulting](/services/odoo-consulting/).
