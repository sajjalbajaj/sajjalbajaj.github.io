---
layout: post
title: "HRMS First Release: Define the Included Population"
date: 2027-02-10 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Planning, Employees, Data Quality, Multi-Company, Best Practices]
hub: hr
description: "Define the employee population covered by an HRMS first release. Use a scope sheet for arrangements, locations, exclusions and changes before acceptance."
faqs:
  - q: "Does a first release include everyone with an employee record?"
    a: "Not necessarily. Define the supported processes, arrangements and effective population. Imported records, access eligibility and operational scope can differ."
  - q: "Can excluded groups simply keep using the old process?"
    a: "Only with an explicit operating arrangement, owner and communication. The transition must explain where those employees obtain service and how cross-boundary work is handled."
  - q: "Does grouping employees establish that their legal arrangements are equivalent?"
    a: "No. A release grouping is an implementation decision, not a legal classification. Relevant employment and payroll questions require specialist review."
---

**Short answer:** State which people, organisational contexts and employee processes the first HRMS release supports, with an effective scope and an owned route for exclusions. Record how the population is identified and what changes need review. “All employees” is insufficient where locations or arrangements have materially different requirements.

## Why does a feature-complete release still leave employees unsupported?

A fictional project tests office employees at one site and announces that the employee portal is ready. Another location uses a different request route, and several working arrangements need review steps the portal has not covered.

The software may support every demonstrated feature. The announcement has extended that evidence to an untested population. Employees outside the original sample now encounter a process that cannot deliver its promised outcome.

This article defines release population scope. The earlier [fictional UAT population guide](/blog/2027/02/02/hrms-uat-data-cover-roles-without-copying-people/) explains how to create test specimens; the scope decision determines what those specimens must represent.

## Which dimensions should be defined?

Identify differences that can change the supported outcome. Do not collect extra personal characteristics just because a spreadsheet has room for them.

| Scope dimension | Decision to establish |
| --- | --- |
| Organisational context | Which entities and locations participate? |
| Process | Which requests or transactions are included? |
| Arrangement | Which working and employment conditions have been reviewed? |
| Timing | Which starters, existing staff or effective periods are covered? |
| Access route | Which ordinary user journeys are supported? |
| Exclusion | Where does a person obtain service outside this release? |

A person can be included for one process and excluded from another. The scope should not force a single yes/no label to conceal that distinction.

## What does the source documentation establish?

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) describes employee information and related HR capabilities. It does not establish that the organisation's entire workforce has been analysed or accepted for a particular rollout.

The [multi-company reference](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) provides an organisational configuration context. The release team must still decide which actual entities, processes and differences are supported.

These are planning requirements, not a claim that a universal rollout-scope feature exists in the installed application.

## Which scope sheet can the project use?

Complete a row for each materially different process/population combination:

| Field | Release scope entry |
| --- | --- |
| Population definition and authorised source | ______ |
| Included process and period | ______ |
| Material difference from tested standard | ______ |
| Accepted requirement or pending review | ______ |
| Representative test reference | ______ |
| Explicit exclusion and reason | ______ |
| Continuing service route and owner | ______ |
| Communication requirement | ______ |
| Change trigger before launch | ______ |

The population source matters. A mailing list, current employee count and accepted process population may not be identical. Reconcile the intended recipients rather than assuming one source proves all three.

## How would the second location be handled?

The release owner compares its request process with the accepted scope. If the difference is supported and demonstrated, the relevant evidence is linked before the announcement is expanded.

If it is outside scope, the organisation defines a continuing route and explains the boundary to the affected employees. The exclusion should not leave them with an unusable portal and no clear alternative.

An unsupported arrangement becomes an owned decision, not a default classification chosen to make the population appear complete. Legal or payroll differences remain with the appropriate specialists.

## What should happen when the population changes?

A new entity, location or arrangement can appear between test completion and launch. Establish a review trigger and responsibility for comparing it with the accepted scope.

Do not silently add it to a distribution list and treat communication as implementation acceptance. Conversely, an employee transferring between included groups should not disappear from support because one system has not received the updated reference.

The [entity-map guide](/blog/2027/02/04/hrms-entity-maps-separate-employer-and-service-owner/) helps distinguish the relationships that may drive routing and scope. They should not be collapsed into one ambiguous company label.

## How should acceptance be checked?

Reconcile the supported population against representative scenarios and exclusions. Ask a reviewer to select a fictional person and process and identify which route applies and why.

Include an excluded process for an otherwise included employee, an unreviewed arrangement and a future starter. Verify that the ordinary user experience matches the stated boundary instead of exposing a dead-end form.

Record incomplete evidence as a limitation. A general statement that everyone follows the same policy is not enough where the workshop has already identified meaningful differences.

## How can the scope remain useful after launch?

Keep the population definition and exclusion owner current. Use it when evaluating support issues: an actual defect, a scope gap and a newly requested capability are different delivery questions.

Review whether temporary exclusions are approaching their decision date. An unowned “later phase” note can become a permanent service gap without anyone explicitly choosing it.

The first release is clear when employees and operating teams can identify the supported route for their actual case. That clarity depends on a reviewed population and process boundary, not a broad launch announcement.

*Official Employees and company text re-read on 17 December 2026 from retained December sources. Population examples are fictional; no workforce group was classified legally or launched into a new process.*
