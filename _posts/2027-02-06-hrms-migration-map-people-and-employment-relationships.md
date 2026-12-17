---
layout: post
title: "HRMS Migration: Map People and Employment Relationships"
date: 2027-02-06 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, Employees, Data Quality, Multi-Company, Payroll, Best Practices]
hub: hr
description: "Map HRMS source people separately from dated employment relationships. Use a crosswalk to expose concurrent arrangements before choosing target records."
faqs:
  - q: "Should matching names be merged into one employee record during migration?"
    a: "Not on that evidence alone. Establish person identity and the meaning of each employment relationship through authorised sources before choosing the target representation."
  - q: "Can Odoo 20 employee versions be assumed to represent overlapping contracts?"
    a: "No. The cited reference describes successive contracts for an employee and disallows their overlap. Concurrent source arrangements require an explicit supported target design, not a blind version import."
  - q: "Does this worksheet establish the person's legal employment status?"
    a: "No. It organises identity and relationship evidence. Employment classification and the treatment of concurrent arrangements need the appropriate specialist review."
---

**Short answer:** Reconcile the identity of the person separately from each dated employment relationship before deciding how many target records to create. Preserve source references, entity and period, then review the target model's actual constraints. Similar names do not prove a duplicate, and several source rows do not necessarily mean several unrelated people.

## Why does one row per source employee fail?

A fictional migration includes a person who left and later rejoined, another with two simultaneous supported arrangements and two different people who share a name. The source systems all use different identifiers.

Importing one target employee per row could create unnecessary duplicates. Merging every matching name could combine different people or erase concurrent relationships. Treating every extra row as a historical version could also conflict with the target model.

The task is identity and relationship mapping. This article does not decide employment status or prescribe a universal data model for every HRMS.

## Which identities should the crosswalk distinguish?

Keep the source person reference, source employment or assignment reference and target relationship separate. A login, contact and employee record can also serve different purposes.

| Identity layer | Question to establish |
| --- | --- |
| Person | Do supported sources establish that these records concern the same individual? |
| Relationship | Which employer or arrangement does this row describe? |
| Period | When does that relationship apply? |
| Source record | Which system and stable reference supplied the evidence? |
| Target representation | What supported object or relationship will hold it? |
| Unresolved mapping | Which identity or model decision remains open? |

A reused email address or badge can be misleading, just like a shared name. Define evidence suitable to the actual source and authorised review rather than claiming one matching field is always decisive.

## What does Odoo 20 specifically constrain?

The [Odoo 20 employee-version reference](https://www.odoo.com/documentation/20.0/developer/reference/standard_modules/hr/hr_version.html) describes time-dependent data on employee versions and states that the older separate contract model is absent. It describes successive contracts for an employee and explicitly disallows overlap between those contracts.

That is a material boundary for a source containing simultaneous arrangements. Do not assume importing them as versions of one employee is supported merely because versions exist. The design must establish an appropriate target representation and downstream meaning for the actual case.

This article provides no database-write instructions. Confirm the release, localisations, extensions and specialist requirements before implementing a model or migration.

## Which fictional crosswalk exposes the decisions?

The examples below are original specimen relationships, not real employee data.

| Person specimen | Source relationships | Proposed review question |
| --- | --- | --- |
| P-A | R-A1 ends, later R-A2 begins | Does supported history establish one rejoining person? |
| P-B | R-B1 and R-B2 overlap | Which supported target design represents the concurrent arrangements? |
| P-C | One source record named Sam Example | Keep distinct from P-D unless authorised evidence proves otherwise |
| P-D | Another source record named Sam Example | Same display name is not identity proof |
| P-E | Source identifier reused after departure | Which person and interval does each event belong to? |

Do not mark a proposed model mapping accepted simply because an import file can be generated. The representation must preserve the relationships required by payroll, access and reporting.

## What inline mapping record should be completed?

Use one row per source relationship, with controlled references to the evidence supporting person identity:

| Field | Crosswalk entry |
| --- | --- |
| Person specimen or authorised identity reference | ______ |
| Source system and relationship ID | ______ |
| Supported entity and effective interval | ______ |
| Identity decision and evidence owner | ______ |
| Proposed target representation | ______ |
| Model constraint or specialist issue | ______ |
| Dependent outputs to test | ______ |
| Mapping status and next owner | ______ |

Keep unresolved cases visible. Assigning them to a default company or merging them into the first matching name makes the migration look complete while weakening its meaning.

## What happens to the overlapping specimen?

The team confirms what R-B1 and R-B2 represent and why they overlap. It does not relabel them as sequential to satisfy a target constraint.

The solution owner examines supported options and the effects on the actual payroll, access and reporting design. The appropriate business and specialist owners approve the resulting interpretation before import.

If the target cannot represent the required arrangement within the release scope, record that gap and its decision. A successful import of a distorted history is not acceptance evidence.

## How should the crosswalk be tested?

Use the fictitious specimen set to demonstrate the proposed target relationships, then ask independent reviewers to answer concrete questions. Which person is this history about? Which relationship applies on a given date? Which source reference explains the result?

Check a downstream sample such as an authorised report or payroll test separately. A correct person count does not establish that the right relationship feeds that output.

The [headcount-definition guide](/blog/2026/12/31/hrms-dashboards-reconcile-the-headcount-story/) addresses why people and assignments can produce different totals. Do not use one headline count as a substitute for this identity crosswalk.

## What makes the mapping ready for migration?

Preserve accepted decisions, unresolved cases and model limits. Confirm that rejected or repaired records retain their source references so a later rerun does not create another interpretation of the same relationship.

The mapping is ready when the organisation can explain both who the person is and what each relevant relationship means in the target. Neither row counts nor name matching can establish that outcome alone.

*Exact Odoo 20 employee-version documentation retrieved and reviewed on 15 December 2026. All identities are fictional; no legal classification, target-model implementation or personnel import was performed.*
