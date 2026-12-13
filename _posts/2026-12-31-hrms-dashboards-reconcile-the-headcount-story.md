---
layout: post
title: "HRMS Dashboards: Reconcile the Headcount Story"
date: 2026-12-31 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Dashboards, Reporting, Data Analytics, Employees, Data Quality, Best Practices]
hub: hr
description: "Reconcile HRMS headcount dashboards through employee scope, assignments and effective dates. Explain different workforce totals before changing the chart."
faqs:
  - q: "Can headcount and assignment counts legitimately differ?"
    a: "Yes. One person may have more than one relevant assignment. Define the reporting unit and compare stable identities before treating different totals as errors."
  - q: "Does current employee status answer a historical headcount question?"
    a: "Not necessarily. Establish the intended as-of date and the historical information needed. Today's status can differ from the state that applied in the earlier period."
  - q: "Should dashboard users see the same workforce total?"
    a: "Only where they use the same definition, date and authorised scope. Different access or organisational responsibilities may legitimately produce different views."
---

**Short answer:** Explain a headcount dashboard by defining who counts, which unit is counted, the relevant date and the viewer's permitted scope. Reconcile the underlying identities before changing the display. Different totals can reflect legitimate definitions, data errors or access boundaries, and those causes need different treatment.

## Why do workforce dashboards disagree?

Consider an illustrative organisation with one report showing 100 people and another showing 110 rows. HR assumes ten employees are missing. The second report actually joins people to assignments, and ten people have a second included assignment.

Both outputs can be generated successfully while answering different questions. A management discussion about missing staff will be misleading until the unit is established. A chart labelled headcount should not silently represent assignment rows.

This article provides reporting design and reconciliation guidance. It does not define statutory workforce reporting or determine which relationships count as employment in a particular jurisdiction.

## Which workforce quantities need distinct labels?

Several useful measures can coexist:

| Measure | Required definition |
| --- | --- |
| People | Which unique individuals belong in the population? |
| Employment records | Which relationships or records are included? |
| Assignments | Which organisational placements are counted? |
| Planned capacity | Which workload assumptions are being represented? |
| Available capacity | Which absences or constraints affect the defined period? |
| Starters and leavers | Which event and date govern entry or exit? |

Do not substitute one measure for another because the data is easier to retrieve. A planned workload total and an available-person count can support different decisions even when displayed on the same page.

## How should the reporting date be specified?

Distinguish current state, an as-of snapshot and movements during a period. “Employees in December” could mean active at month end, employed at any time in the month or assigned to a department when an event occurred.

Record the chosen interpretation and its authoritative dates. An employee moving departments can appear in different places depending on the question. That is not automatically a duplicate, but it can become a double count if the report combines incompatible definitions.

Odoo's [Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) provides the employee-data context. A custom dashboard still needs its own population and historical-state design. Do not assume a current form reconstructs every earlier workforce snapshot.

## How should the 100-versus-110 example be investigated?

Compare stable person references and the relationship rows contributing to each output. The reviewer identifies 100 unique people and 110 included assignments. They then confirm which quantity the business decision actually requires.

If management needs people, the report should use the appropriate distinct-person definition. If it needs assignments, the 110 can remain useful with a clear label. The correction is not to delete ten rows blindly or make both charts show the same number regardless of meaning.

A contrasting case has an unintended repeated join producing extra rows for every document attached to an employee. That is a query or data-model issue. Its symptom resembles multiple assignments, but the explanation and repair differ.

## How does authorised scope affect the view?

A local manager and a central HR analyst can legitimately see different populations. A dashboard should make its organisational scope understandable without disclosing restricted employee details through totals or drill-downs.

Review the data retrieval and the presentation route. Hiding a menu or showing a company selector is not sufficient evidence that a custom dashboard enforces the intended boundary. Use ordinary-user tests against fictional records or another authorised arrangement.

If a legitimate reporting task needs a wider population, use the approved access or reporting process. Granting broad administrative access to make charts agree can create an unrelated privacy problem.

## What should users be able to inspect?

Provide the definition, period and source context alongside the measure or in a clear reference. Allow authorised reviewers to reconcile the total through an appropriate record list or controlled comparison method.

Keep meaningful exceptions visible: unknown dates, incomplete relationships and records awaiting classification can affect the interpretation. Excluding them without explanation may produce a cleaner chart while reducing its reliability.

Odoo's [export documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) can support data retrieval in a relevant implementation, but a successful file is not a certification of the dashboard's logic.

## What should happen after a definition changes?

Record the version and effective comparison boundary. A new headcount definition can improve reporting while making old trends incompatible. Explain any restatement rather than presenting it as a change in the workforce itself.

Preserve issued reporting context where the organisation needs to explain earlier decisions. A live dashboard can change when source records are corrected; an earlier management pack may need a controlled correction instead of an unexplained refresh.

## How should acceptance be demonstrated?

Use fictional cases with one person and one assignment, one person and two assignments, a department transfer, a starter, a leaver and an excluded organisational scope. State the expected contribution to each measure before rendering the chart.

The reviewer should explain both the total and the exceptions. Matching a preferred spreadsheet number is not sufficient if the underlying populations differ. The useful outcome is a reproducible workforce story tied to a clear business question.

For row-level reconciliation, see [HRMS exports](/blog/2026/12/23/hrms-exports-reconcile-who-was-left-out/). For the meaning of a measure, read [HRMS scorecard definitions](/blog/2026/12/30/hrms-scorecards-check-what-a-metric-rewards/).

*Official Odoo 20 employee and export references reviewed on 13 December 2026. Counts and joins are illustrative. No actual workforce, historical headcount or statutory report was assessed.*

For help agreeing workforce definitions before dashboard development, see [Odoo consulting](/services/odoo-consulting/).
