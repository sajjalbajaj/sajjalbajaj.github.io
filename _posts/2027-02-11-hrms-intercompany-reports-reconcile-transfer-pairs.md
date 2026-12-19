---
layout: post
title: "HRMS Intercompany Reports: Reconcile Transfer Pairs"
date: 2027-02-11 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Reporting, Employees, Multi-Company, Data Quality, Migration, Best Practices]
hub: hr
description: "Reconcile paired HRMS transfer movements before combining entity reports. Use a movement worksheet for dates, references and unresolved receiving records."
faqs:
  - q: "Does a departure row in one entity prove the receiving entity recorded the transfer?"
    a: "No. Relate both sides to the supported transfer instruction and reporting definitions. One completed side does not establish the other's outcome."
  - q: "Should a transfer always change group headcount?"
    a: "That depends on the population and measure. Distinguish people, relationships and entity movements rather than applying one arithmetic rule to every report."
  - q: "Can report balancing replace verification of the underlying transfer?"
    a: "No. Equal totals can conceal different people or incorrect dates. Preserve identity and movement references and investigate unresolved pairs."
---

**Short answer:** Reconcile a transfer's outgoing and incoming report records against the same supported instruction before combining entity results. Compare identity, effective dates and report cut-offs. Keep incomplete pairs visible rather than creating a balancing row that makes totals agree without establishing the person's actual position.

## How does one transfer become a reporting discrepancy?

In a fictional group, Entity A reports a transfer out during the month. Entity B's report omits the incoming relationship because its update arrived after extraction. A consolidated presentation shows a decrease and calls it an employee departure from the group.

The outgoing event may be correct for A. The conclusion about the group is unsupported until the receiving position and report basis are established.

This article focuses on paired movements. The [headcount-definition guide](/blog/2026/12/31/hrms-dashboards-reconcile-the-headcount-story/) owns the broader distinction between people and assignments; it should be consulted before choosing what the movement report counts.

## What makes two rows a pair?

Use a supported transfer reference or another approved relationship between the source records. Similar names and equal counts are insufficient. A person can have several changes, and unrelated people can share a name.

Establish whether the reports concern effective events, records entered during the period or a snapshot at extraction. Mixing these bases can create an apparent missing pair even when both systems contain appropriate information.

| Paired element | Question to establish |
| --- | --- |
| Person identity | Do both records concern the intended person? |
| Transfer instruction | What authorised change links them? |
| Outgoing relationship | What ended or moved in A? |
| Incoming relationship | What began or changed in B? |
| Reporting basis | Which dates and populations does each file use? |
| Pair status | Supported, incomplete, conflicting or not a transfer? |

Do not imply that an organisational transfer always changes legal employer. That relationship requires its own supported interpretation.

## What source context is relevant?

The [Odoo 20 multi-company documentation](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) describes company context and authorised access in a shared application environment. The [export documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) provides a mechanism context for extracted data.

Neither establishes that custom entity reports use identical movement definitions or that a consolidated transfer-pair reconciliation exists automatically. Verify the actual report logic, identity references and source coverage.

This worksheet is a proposed review artifact, not an instruction to modify employee histories to fit a target total.

## Which movement worksheet can be reused?

Prepare one row per proposed transfer relationship:

| Field | Review entry |
| --- | --- |
| Transfer reference and authorised scope | ______ |
| Controlled person/relationship references | ______ |
| Outgoing entity, effective date and source row | ______ |
| Incoming entity, effective date and source row | ______ |
| Extraction dates and report definitions | ______ |
| Supported reason for any date difference | ______ |
| Pair status and missing evidence | ______ |
| Entity owner for next action | ______ |
| Effect on the stated consolidated measure | ______ |

Restrict identity details to the authorised reconciliation audience. A presentation may need a qualified movement count without the full personnel crosswalk.

## What happens in the late-extraction example?

The reviewer relates A's outgoing row to the transfer instruction and asks B's owner to establish the receiving relationship. They compare extraction and effective-date definitions rather than assuming both reports describe the same information cut-off.

If B supports the incoming event, the reporting owner determines whether a corrected or qualified consolidation is appropriate. The issued files and later correction remain distinguishable.

If B's evidence remains unavailable, the transfer is an incomplete pair. The reviewer does not convert it into a confirmed group departure or insert a fictional receiving employee to restore the expected total.

The [effective-versus-entry-date rehearsal](/blog/2027/02/04/hrms-transfers-separate-effective-and-entry-dates/) provides a related way to expose those timing differences.

## Which exceptions should be considered?

A proposed transfer can be cancelled, deferred or entered against the wrong relationship. There may also be a genuine departure followed by a separate later hire. Do not force every apparently matching outflow and inflow into a transfer category.

Where concurrent relationships exist, the approved reporting measure must explain them. One person can produce several relationship movements without representing several people leaving the group.

The [person and relationship migration guide](/blog/2027/02/06/hrms-migration-map-people-and-employment-relationships/) helps establish the identity crosswalk. A movement report should use that supported meaning rather than invent a new one from names alone.

## What should acceptance demonstrate?

Use fictional pairs with aligned dates, different extraction cut-offs, a cancelled instruction, a missing incoming row and two similarly named people. Have each entity owner define the expected interpretation before combining results.

Inspect row relationships as well as totals. A report can balance while matching the wrong people, and a legitimate unresolved pair can require a qualification rather than a source edit.

Record who may approve corrections and how the consolidated audience sees limitations. The outcome is an explainable movement statement, not simply a number that agrees with last month's expectation.

*Official company and extraction text re-read on 17 December 2026 from retained December sources. Entities and movements are fictional; no employee transfer or consolidated workforce report was changed.*
