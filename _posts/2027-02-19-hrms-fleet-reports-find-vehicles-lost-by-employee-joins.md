---
layout: post
title: "HRMS Fleet Reports: Find Vehicles Lost by Employee Joins"
date: 2027-02-19 13:00:00 +0530
editorial_track: hrms
tags: [HR, Fleet, Reporting, Employees, Data Quality, Asset Management, Data Analytics, Best Practices]
hub: hr
description: "Check HRMS fleet reports for vehicles hidden by employee-only joins. Use a population ledger for unassigned assets, non-employee drivers and successors."
faqs:
  - q: "Should a fleet report contain only vehicles with employee drivers?"
    a: "That depends on its stated purpose. A complete asset report can need unassigned vehicles and non-employee drivers, while an employee-benefit report may use another reviewed population."
  - q: "Does a lower joined row count prove vehicles are missing from the fleet register?"
    a: "No. A relationship or filter can exclude existing assets. Reconcile the intended population and classify exclusions before changing source records."
  - q: "Can a future driver be counted as the current employee user?"
    a: "Not by assumption. Keep planned and actual assignment meanings distinct and verify the reporting requirement."
---

**Short answer:** Define whether the report counts assets, current drivers or an employee-related population, then reconcile what each join and filter excludes. Unassigned vehicles and non-employee drivers can disappear from an employee-centred extract without being absent from the fleet register. Preserve those categories instead of creating artificial employee records to repair a report total.

## How does a correct register become an incomplete report?

A fictional fleet has six vehicles. Two have current employee drivers, one has a non-employee driver, two are unassigned and one has a planned successor but no current driver. An extract retains only rows with a matching current employee.

The output contains two vehicles and is presented as the complete fleet. The source register has not necessarily lost four records; the report's relationship requirement excludes them.

This article focuses on population loss through joins. The [headcount guide](/blog/2026/12/31/hrms-dashboards-reconcile-the-headcount-story/) owns the broader distinction between people and assignments.

## Which report purpose must be established?

Name the business question before choosing a starting table or current-user filter. Asset availability, current employee use and a benefit-review population need not contain the same rows.

| Purpose | Population question |
| --- | --- |
| Fleet inventory | Which assets belong in the relevant register scope? |
| Current use | Which supported holder relationship applies now? |
| Planned allocation | Which future relationship is being considered? |
| Employee-related review | Which records meet the defined employee arrangement and period? |
| Historical analysis | Which relationship applied during the relevant interval? |

The purpose should be understandable to recipients. Calling every view “fleet headcount” obscures what it measures.

## What does Odoo explicitly document?

The [Odoo 20 vehicle reference](https://www.odoo.com/documentation/20.0/applications/hr/fleet/new_vehicle.html) describes driver and future-driver information and states that a driver need not be an employee.

That is a concrete reason to review an employee-only join. It does not establish that a particular standard Odoo report has the fictional defect described here. Inspect the actual extract, filters and custom logic before identifying its cause.

The article proposes a reconciliation method, not a query implementation or a universal employee-benefit population.

## Which population ledger can be used?

Start from a controlled fictional asset set and record expected inclusion before running the report:

| Specimen category | Asset-register scope | Intended report inclusion | Observed inclusion | Exclusion reason/owner |
| --- | --- | --- | --- | --- |
| Current employee driver | ______ | ______ | ______ | ______ |
| Non-employee driver | ______ | ______ | ______ | ______ |
| No current driver | ______ | ______ | ______ | ______ |
| Future driver only | ______ | ______ | ______ | ______ |
| Earlier driver relationship | ______ | ______ | ______ | ______ |
| Asset outside the stated scope | ______ | ______ | ______ | ______ |

An excluded row is not automatically wrong. It needs a reason consistent with the stated report purpose.

## What happens in the six-vehicle example?

For a complete asset report under the fictional scope, the reviewer expects all six relevant vehicles. They inspect the employee match and identify which four categories it removes.

The report owner decides how those assets should be represented. A blank employee value can remain an explicit category rather than an error repaired by assigning a dummy employee.

For a different report concerned only with a reviewed employee arrangement, two current employee-driver rows might be an appropriate population. That conclusion still requires the intended period and eligibility basis; it cannot be inferred from the join alone.

## How should planned and current relationships be handled?

Keep their meanings clear in columns, filters and totals. A future successor may be an employee without being the current user of the asset.

Joining both relationship types can also duplicate a vehicle if the report does not preserve its counting unit. The problem can therefore be overcount as well as exclusion.

The [current-to-future driver guide](/blog/2027/02/12/hrms-fleet-changes-reconcile-current-and-future-drivers/) addresses the underlying transition. The report should reflect that supported relationship rather than decide it through whichever link is easiest to retrieve.

## Which other causes should be ruled out?

Company scope, archived records, date filters and permission-limited views can alter the population too. A broad administrator export and a local ordinary-user report may not be comparable.

Separate those explanations from a join failure. The aim is not to make all users see the same fleet, but to verify each intended report against its authorised purpose and audience.

Protect unnecessary personal details when reviewing exclusions. The asset-reference and relationship class may be sufficient for a general reconciliation, with supporting identity evidence restricted appropriately.

## What establishes acceptance?

Run the ledger through the actual report route using the intended ordinary roles. Reconcile unique asset references as well as totals and examine both missing and duplicated specimens.

Ask another reviewer to explain the population from the report description and filters. If they cannot tell whether unassigned assets should appear, the specification remains incomplete even when the arithmetic is correct.

The useful output states what is included and why. A missing employee relationship is a fact to interpret, not an automatic reason to erase a vehicle from the report or invent personnel data.

*Exact Fleet text re-read on 19 December 2026 from the retained 15 December cache. Vehicles and quantities are fictional; no live report, source register or employee relationship was changed.*
