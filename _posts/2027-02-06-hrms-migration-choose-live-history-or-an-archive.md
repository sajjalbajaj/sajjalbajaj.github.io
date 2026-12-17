---
layout: post
title: "HRMS Migration: Choose Live History or an Archive"
date: 2027-02-06 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, Documents, Data Quality, Employees, Privacy, Best Practices]
hub: hr
description: "Choose where HRMS personnel history should remain usable after migration. Map each record to a purpose, retrieval route and authorised retention review."
faqs:
  - q: "Should every old personnel attachment be imported into the live HRMS?"
    a: "Not automatically. Establish the operational purpose, required retrieval, access and applicable retention or preservation review for each record type."
  - q: "Does an archive mean the organisation no longer needs to test access?"
    a: "No. Verify who can retrieve the required history, how identity is matched and whether the actual response meets the agreed purpose without unnecessary disclosure."
  - q: "Does this article decide which employee records may be deleted?"
    a: "No. Deletion, retention and preservation require the appropriate jurisdictional and organisational review. The worksheet identifies decisions, not a universal retention schedule."
---

**Short answer:** Decide where personnel history belongs by the legitimate use it must support after migration. Compare live operational data, a controlled historical retrieval route and unresolved specialist decisions. Do not import the whole archive by default or call a folder an archive without proving that authorised users can find the correct person's required evidence.

## Why is “bring all history” an incomplete requirement?

A fictional migration team proposes moving every old employee attachment into the new HRMS. The source includes obsolete draft letters, approved historical documents, duplicate scans and a few records still supporting active decisions.

Importing everything could place irrelevant or sensitive material in ordinary workflows. Importing only current profiles could leave authorised reviewers unable to explain an earlier decision. Neither choice is adequate without a purpose-based review.

This article concerns placement and retrieval requirements. It does not prescribe record-retention periods or determine whether any document may legally be erased.

## Which uses justify live operational history?

Ask whether the record is needed to calculate, route or decide current work. Historical information used by an active process may need a structured representation rather than a scanned attachment hidden in a folder.

Other history may be needed only for an authorised occasional review. That can require a controlled archive and retrieval process rather than inclusion in every employee view. The correct choice depends on the actual requirement and specialist review.

Keep the evidential meaning. A draft, issued document and later correction should not become three equivalent attachments with identical labels. The relationship can matter more than the file count.

## What source guidance is relevant?

Odoo's [import and export documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes mechanisms for moving data. Its [Documents documentation](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) provides a document-management context.

These sources do not establish a complete personnel archive, a lawful retention schedule or the meaning of every source file. Verify target capabilities, permissions, identifiers and retrieval needs before assuming that a successful upload supplies the required historical evidence.

For retiring one obsolete field and its dependencies, see [the field-retirement guide](/blog/2027/01/15/hrms-field-retirement-remove-data-without-breaking-work/). Migration requires a broader decision about where different histories will remain usable.

## Which inline worksheet should the migration team complete?

Use one row for each meaningful record class, then sample actual source categories through an authorised restricted process.

| Field | Decision entry |
| --- | --- |
| Record class and source owner | ______ |
| Post-migration purpose | ______ |
| Live process that depends on it | ______ |
| Proposed placement and representation | ______ |
| Person/relationship identity key | ______ |
| Required audience and retrieval route | ______ |
| Retention or preservation question | ______ |
| Quality issue and authorised handling | ______ |
| Acceptance query and expected evidence | ______ |

If the purpose cannot be stated, do not invent one to justify moving the data. Route the question to the appropriate owner and record the dependency on that decision.

## What does a fictional three-class example reveal?

The team identifies a current adjustment basis used by payroll, an issued historical role letter needed for occasional review and an obsolete unissued draft.

The active adjustment needs the appropriate live process representation and source relationship. The historical letter needs a controlled identity-linked retrieval route. The draft needs an authorised retention or disposal decision rather than automatic publication in the employee portal.

These are proposed categories for discussion, not legal outcomes. The organisation's actual requirements could lead to different placements, and the worksheet should preserve that authority.

## How should duplicates and corrections be handled?

Distinguish duplicate files from different versions or related evidence. Equal filenames do not establish equal content, and equal content does not necessarily establish that both source relationships are redundant.

Where a corrected document supersedes an earlier issue, preserve the required relationship and authoritative status. Do not migrate only the most recently modified file without establishing what that timestamp means.

Uncertain identity mapping should block an inappropriate attachment move. A clean folder structure is not worth linking a private document to the wrong person.

## What does archive acceptance need to prove?

Give an authorised reviewer a concrete question: retrieve the issued role letter for the fictional person and period, identify whether it was corrected and explain the source reference. Measure whether the designed route can answer that question, not merely whether the file exists somewhere.

Test an unrelated user who should not receive it. Archive access and live-HRMS permissions can be different systems, so verify the actual retrieval boundary.

Include a person with several historical relationships and a renamed source record. The archive should not depend solely on a display name remaining unchanged.

## How should placement decisions remain reviewable?

Keep the class-level decision, specialist dependencies and acceptance evidence together. If a retention decision is still pending, state the temporary controlled arrangement and its owner without presenting it as a permanent conclusion.

Update the employee-support process so staff know which authorised route handles historical questions. A migration can preserve records technically while making them practically inaccessible because nobody knows where to ask.

The migration is ready in this area when current work and legitimate historical review both have a supported route. “All files imported” and “archive created” are technical statements; the useful outcome is accurate, appropriately restricted retrieval for the purposes the organisation actually needs.

*Official data-transfer and document text reviewed on 15 December 2026 from retained December sources. Record classes and acceptance questions are fictional; no personnel file was migrated, erased or assigned a retention period.*
