---
layout: post
title: "HRMS Migration: Retain Source ID Namespaces"
date: 2027-02-20 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, Data Import, Data Quality, Employees, Integration, Best Practices]
hub: hr
description: "Preserve HRMS source references when several systems reuse the same IDs. Use a namespace crosswalk for migration, repair and retrieval after retirement."
faqs:
  - q: "Does source employee ID 100 identify the same person in every system?"
    a: "No. Establish the source namespace, record type and supported identity relationship. Equal local IDs can refer to different people."
  - q: "Can an Odoo External ID be treated as proof of real-world person identity?"
    a: "No. It is a technical reference for records and imports. The business identity mapping needs separate authorised evidence."
  - q: "Should historical source references disappear after the old system closes?"
    a: "Define the traceability and retention requirements before retirement. Relevant repairs and enquiries may need a controlled way to interpret the old references."
---

**Short answer:** Preserve the namespace and meaning of every source reference before mapping it to a target record. Local IDs can collide across systems or record types. Keep an authorised crosswalk and interpretation route so a later repair can identify the intended source relationship even after the source application is retired.

## How does a harmless local ID create the wrong update?

A fictional migration combines two HR sources. Each has an employee numbered 100, but the records concern different people. A repair file later contains only 100 and an updated field value.

The target operator cannot establish which source record the correction concerns. Choosing the first matching target would convert an incomplete technical reference into a personnel error.

This article concerns reference namespaces and later traceability. [Person and employment-relationship mapping](/blog/2027/02/06/hrms-migration-map-people-and-employment-relationships/) owns the separate decision about who a record represents.

## What should a source reference contain?

Identify the source system and record type as well as its local value. Consider whether a source reuses identifiers across time or organisational partitions.

| Reference element | Question to establish |
| --- | --- |
| Source namespace | Which source system or governed partition? |
| Record type | Person, employment relationship, attachment or another object? |
| Local identifier | What exact value did the source use? |
| Applicable history | Could the identifier have been reused? |
| Target reference | Which accepted target record or relationship? |
| Mapping decision | What evidence and owner support the link? |

Do not turn a concatenated label into proof that the underlying identity is correct. Namespacing prevents one type of collision; it does not replace business mapping.

## What does the Odoo import reference establish?

The [Odoo 20 import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes External IDs as identifiers useful for updates and recreating record relationships. It also warns about conflicts where records share an External ID.

That gives a technical reason to govern references. It does not supply a complete namespace policy, establish a person's identity or prove every custom importer handles repeat files correctly.

Verify the exact target model, mapping and import route before using a reference for updates. This article does not prescribe production identifier values or database-write commands.

## Which crosswalk can be reused?

Prepare fictional examples first, then use authorised restricted evidence for actual source mapping:

| Source namespace | Type/local ID | Accepted target | Evidence/owner | Reuse or retirement note | Status |
| --- | --- | --- | --- | --- | --- |
| Source A | Person / 100 | ______ | ______ | ______ | ______ |
| Source B | Person / 100 | ______ | ______ | ______ | ______ |
| Source A | Relationship / 100 | ______ | ______ | ______ | ______ |
| Earlier source partition | Person / 100 | ______ | ______ | ______ | ______ |

The same visible number in four rows should not force the same target. Conversely, two source references can legitimately map to one supported person while preserving different source histories.

## What happens in the ambiguous repair-file example?

The receiving owner rejects or holds the update as unresolved under the agreed process because its namespace is missing. They ask the source owner for the supported reference rather than searching names until one looks plausible.

The repaired file identifies the appropriate source and accepted target mapping. The test then verifies the intended record and confirms that the other specimen was not changed.

Preserve the original ambiguous submission and its correction relationship as required by the process. A clean final file alone can hide the failure that the repair protocol should prevent.

## What should survive source retirement?

Identify which old references remain necessary for authorised retrieval, correction and audit questions. Keep their meanings and owners accessible through the approved retention arrangement.

A crosswalk whose only explanation lives in a former administrator's memory is not a usable retirement plan. Neither is an unrestricted spreadsheet containing unnecessary personnel details.

The [archive-placement guide](/blog/2027/02/06/hrms-migration-choose-live-history-or-an-archive/) helps decide the controlled retrieval route. It does not imply that every source reference must remain publicly visible or live indefinitely.

## Which related records need the same discipline?

Attachments, approvals and open requests can use their own source identifiers. A correct person map does not automatically make those child-record references unambiguous.

Check relationship imports and repair files that refer to an earlier imported record. A collision can attach valid content to the wrong person even when every file transfers successfully.

The [attachment identity acceptance guide](/blog/2027/02/13/hrms-migration-check-attachments-against-person-identity/) supplies a targeted verification after those relationships are imported.

## What establishes readiness?

Use fictional sources with equal local IDs, different record types, an accepted many-source-to-one-person mapping and a reused identifier. Include a correction arriving after the source has been retired in the test scenario.

Ask another reviewer to locate the intended target from the reference and controlled crosswalk. Verify that incomplete or conflicting references remain unresolved rather than falling back to the first match.

The reference design is ready when identifiers remain interpretable through migration and later repair. A unique target key is useful, but the organisation must still explain which source fact it represents and why.

*Official import text re-read on 19 December 2026 from the retained December cache. Systems, IDs and updates are fictional; no source retirement, personnel import or identity decision was performed.*
