---
layout: post
title: "HRMS Time Exports: Agree the Receiver's Data Contract"
date: 2027-02-22 12:00:00 +0530
editorial_track: hrms
tags: [HR, Timesheets, Integration, Reporting, Data Quality, Employees, Accounting, Best Practices]
hub: hr
description: "Define HRMS time exports through the receiving team's purpose and field meanings. Use a data dictionary for units, periods, identity and accepted versions."
faqs:
  - q: "Does matching column names establish a correct time integration?"
    a: "No. The sender and receiver must agree what the values mean, including units, periods, population and decision state. Identical labels can conceal different interpretations."
  - q: "Can every approved time entry be sent for every downstream purpose?"
    a: "No. Establish the receiving purpose, applicable authority and permitted data. A project review does not automatically authorise payroll or customer billing."
  - q: "Does this dictionary prescribe a standard Odoo export layout?"
    a: "No. It defines requirements to verify against the actual release, export route and receiving system."
---

**Short answer:** Agree the meaning and permitted use of each exported time field with the receiver before treating a file as an interface. Define identity, units, period, included population and accepted version. A file that parses successfully can still send a correct value with the wrong business meaning.

## How does a valid file produce an invalid interpretation?

A fictional project exports a column labelled Hours and a date labelled Period. The receiving team interprets Hours as the quantity it may charge and Period as the payment month. The sender intended recorded project effort and the date the work occurred.

There is no missing column. The interface lacks a shared meaning. Adding more fields would not resolve that ambiguity unless their purpose is defined.

This article supplies a receiver-oriented dictionary. The [rounding-boundary guide](/blog/2027/02/15/hrms-time-data-trace-rounding-across-boundaries/) addresses numerical representation; the data contract determines which representation and purpose must be passed.

## What should the receiving purpose establish?

Name the operation the receiver will perform and the authority it needs. Reporting, costing, payroll preparation and invoicing are different uses, even when they start from related work records.

Identify which decisions are already supported and which the receiver must still make. Avoid a generic approved flag whose meaning changes between teams.

| Contract question | Meaning to agree |
| --- | --- |
| Identity | Which person, relationship and work reference? |
| Quantity | Duration, accepted effort or another defined measure? |
| Unit | Minutes, decimal hours or another explicit representation? |
| Period | Work date, reporting period or processing period? |
| Population | Which entries are included and excluded? |
| Version | Which reviewed values does the file represent? |
| Permission | What may the receiver retrieve and do with them? |

Do not send a complete personnel extract merely because a narrower interface takes more preparation.

## What does Odoo documentation support?

The [Odoo 20 export reference](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes choosing fields and exporting records. It provides a transfer mechanism, not a shared business definition for each custom file.

The [Timesheets documentation](https://www.odoo.com/documentation/20.0/applications/services/timesheets.html) provides the project-time context. Neither establishes that the receiver's accounting or payroll interpretation follows automatically from a field label.

Verify the actual version, configuration and receiving interface. This article does not claim a universal native time-export contract.

## Which inline dictionary can be reused?

Complete one row per meaningful field, retaining the agreed interface version:

| Field | Source meaning | Unit/format | Missing-value rule | Receiver use | Decision owner |
| --- | --- | --- | --- | --- | --- |
| Person reference | ______ | ______ | ______ | ______ | ______ |
| Work relationship | ______ | ______ | ______ | ______ | ______ |
| Quantity | ______ | ______ | ______ | ______ | ______ |
| Period | ______ | ______ | ______ | ______ | ______ |
| Review reference | ______ | ______ | ______ | ______ | ______ |
| Correction reference | ______ | ______ | ______ | ______ | ______ |

A blank value should not silently become zero, a default employee or an accepted decision unless the authorised design establishes that treatment.

## What happens in the fictional Hours/Period example?

The teams state that the export represents recorded project effort for a defined work period. They identify the additional decision the receiver needs before its intended financial use.

They revise the dictionary and specimen expectations accordingly. The exercise does not prescribe that a column must be renamed in every product; it requires that its meaning remains understandable through the actual route.

A sample with a corrected entry checks whether the receiver can distinguish replacement from additional effort. A new file should not cause both versions to count without the intended correction relationship.

## How should interface changes be reviewed?

Changing a unit, period basis or population can break the contract while preserving the same file shape. Give such changes an owner and review route.

Retain which dictionary version governed an earlier file. A later explanation should not reinterpret yesterday's export through a revised definition without identifying that change.

The [time-review acceptance guide](/blog/2027/02/08/hrms-time-reviews-define-the-unit-of-acceptance/) helps establish the entry/version boundary before it is represented in the export.

## What demonstrates readiness?

Use fictional entries with ordinary values, missing references, a correction and a representation that would expose a unit misunderstanding. Ask the receiver to state the business meaning before processing them.

Inspect the actual output and the receiver's interpreted result, not only whether upload succeeded. Include a denied or excluded population where the interface needs an access boundary.

The contract is ready when both owners can explain what the file establishes and what remains their responsibility. A technically accepted export is useful evidence of transfer, but not proof that its values were interpreted appropriately.

*Official export and Timesheets text re-read on 19 December 2026 from retained December sources. Files and values are fictional; no integration, payroll or billing action was executed.*
