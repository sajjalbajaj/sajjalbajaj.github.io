---
layout: post
title: "HRMS Migration: Check Attachments Against Person Identity"
date: 2027-02-13 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, Documents, Privacy, Data Quality, Employees, Best Practices]
hub: hr
description: "Check HRMS attachment identity after a test import. Use forward and reverse samples to verify person, relationship, source and permitted retrieval."
faqs:
  - q: "Does matching the number of imported files prove attachments reached the right people?"
    a: "No. Counts can agree while documents are linked incorrectly. Verify person and relationship references, provenance and retrieval through the intended roles."
  - q: "Should files with the same employee name be grouped together automatically?"
    a: "Not on that evidence alone. Use the approved identity crosswalk and investigate ambiguous names or reused source references."
  - q: "Does a document appearing in an employee folder establish correct access?"
    a: "No. Check actual file and folder permissions and the relevant ordinary-user routes. A sensible folder label is not sufficient security evidence."
---

**Short answer:** Check migrated attachments in both directions: from a source document to its intended person and from a target person to the documents now visible there. Verify relationship, provenance and access as well as file counts. A successful upload does not establish that private history belongs to the record or audience receiving it.

## What error can equal file counts conceal?

A fictional test import moves ten personnel files. All ten appear in the target, but two people share a display name and one source relationship reference was reused. A document lands under the wrong person while another target record is missing its intended history.

The migration count is correct. The identity relationships are not. Opening only a few familiar filenames may fail to reveal the problem.

This article supplies an attachment acceptance sample. [Person and employment-relationship mapping](/blog/2027/02/06/hrms-migration-map-people-and-employment-relationships/) should establish the accepted crosswalk before files are moved.

## What must the expected relationship contain?

Identify the source file and the person or relationship it belongs to. Keep document version and status clear where they matter. A draft and an issued letter can have similar names but different meaning.

| Relationship | Review question |
| --- | --- |
| Source identity | Which system and stable file reference supplied this document? |
| Person | Which supported individual does it concern? |
| Employment context | Does it relate to a particular entity or period? |
| Document meaning | Draft, issued, corrected or another authorised status? |
| Target location | Which record and retrieval route should hold it? |
| Permitted audience | Who should and should not retrieve it? |

Do not include real personnel documents in a general test pack. Original harmless specimens can exercise ambiguous identities and permissions without copying sensitive histories.

## What do the primary sources establish?

The [Odoo 20 import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes data-transfer mechanisms. The [Documents reference](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) explains document organisation and access associated with folders and files.

These sources do not prove the correctness of a migration's identity mapping or every attachment route. Verify the actual importer, storage, links and ordinary-user permissions. A file-centred import and a record-centred document view can require different acceptance checks.

This is a sampling design, not a guarantee that reviewing a small set establishes correctness across every file.

## Which bidirectional worksheet can be used?

Complete expected mappings before the test import and observed mappings afterwards:

| Sample | Source file/reference | Expected person/relationship | Observed target | Access result | Difference/owner |
| --- | --- | --- | --- | --- | --- |
| Forward ordinary case | ______ | ______ | ______ | ______ | ______ |
| Forward ambiguous name | ______ | ______ | ______ | ______ | ______ |
| Forward old relationship | ______ | ______ | ______ | ______ | ______ |
| Reverse target-person review | ______ | ______ | ______ | ______ | ______ |
| Reverse unexpected attachment | ______ | ______ | ______ | ______ | ______ |

Forward review asks where a known specimen went. Reverse review asks what arrived under the selected target person, including anything not expected there. Both are needed to expose different classes of error.

## What happens in the duplicate-name example?

The reviewer compares the two target people with the approved source crosswalk. Each specimen contains a harmless distinctive reference, allowing the relationship to be verified without relying on the shared name.

The incorrect attachment is recorded as a mapping failure. The team identifies the source rule that created it and reviews other potentially affected records rather than treating the one file move as the whole fix.

If repair is authorised, the retest checks both the intended person and the person who previously received the wrong file. Correct presence is insufficient while inappropriate access remains elsewhere.

## How should missing or unexpected files be classified?

Distinguish a source exclusion, failed transfer, incorrect link, duplicate representation and permission-limited view. A user unable to see a file does not prove it was never imported, while an administrator seeing it does not prove the intended reviewer can retrieve it.

Unrecognised provenance should remain an exception. Do not invent a source reference to satisfy a mandatory field. The responsible data owner needs to establish what the file is and whether it belongs in the chosen route.

The [live-history versus archive guide](/blog/2027/02/06/hrms-migration-choose-live-history-or-an-archive/) addresses placement. This acceptance pack checks whether the approved placement and identity were actually achieved.

## How should access be tested?

Use ordinary test roles that represent the intended audience and a role that should be denied. Inspect the actual download or retrieval route, not only a folder title.

Check linked copies and file relationships after correction. Removing one visible link should not be described as erasing every copy unless the implementation supports and verifies that outcome.

Record minimal appropriate evidence. Screenshots of real documents in an unrestricted defect tracker would create another disclosure while investigating the first.

## What makes the sample ready for acceptance?

State why the specimens cover the identified risks and what remains outside the review. Include a repaired mapping, a renamed source file and a record with several historical relationships if those occur in scope.

Ask another reviewer to reproduce the source-to-person and person-to-file checks. The evidence should establish observed relationships and access for the selected cases, with unresolved coverage limits stated honestly.

The useful outcome is supported linkage and retrieval, not merely a green file-count reconciliation. Private history must be attached to the correct person in meaning as well as in the database.

*Official import and Documents text re-read on 17 December 2026 from retained December sources. Files and people are fictional; no personnel attachment was imported or redistributed.*
