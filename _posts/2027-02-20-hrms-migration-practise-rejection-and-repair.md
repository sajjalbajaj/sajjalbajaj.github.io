---
layout: post
title: "HRMS Migration: Practise Rejection and Repair"
date: 2027-02-20 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Migration, Data Import, Data Quality, ERP Implementation, Employees, Best Practices]
hub: hr
description: "Rehearse HRMS import rejection and resubmission with fictional records. Reconcile accepted, rejected and unknown outcomes before repeating a batch."
faqs:
  - q: "Does an import error prove that no records were applied?"
    a: "Do not assume that across products or custom routes. Establish the actual transaction and outcome behaviour and inspect the affected records through the authorised test process."
  - q: "Should a corrected file create a fresh employee each time?"
    a: "The intended update and identity behaviour must be defined. Verify stable references and actual target outcomes so a repair does not accidentally duplicate an existing record."
  - q: "Does this exercise require real employee data?"
    a: "No. Original fictional fixtures can include invalid relationships and ambiguous values without importing private personnel histories."
---

**Short answer:** Test the migration's rejection and repair cycle deliberately, using fictional invalid records and expected outcomes. Determine what was applied, what failed and what remains unknown before resubmitting. A successful clean-file demonstration is insufficient evidence that operators can recover safely from a realistic failure.

## What failure does a perfect sample conceal?

A fictional trial imports only valid starter records. In the later rehearsal, one record has an unresolved relationship and another has an invalid date. The operator corrects the file and sends the whole batch again without checking which earlier records exist.

Depending on the actual interface, that approach can produce duplicates, repeat side effects or leave an unchanged bad relationship. The project needs an observed recovery protocol rather than an assumption that retry means start over.

This article examines the repair cycle. The [cleanup-estimate guide](/blog/2027/02/14/hrms-cleanup-estimates-show-the-samples-blind-spots/) addresses estimating the work; the present pack tests how that work reaches a verified result.

## Which fixture should be prepared?

Use records that expose different failure mechanisms, not many copies of one formatting error.

| Specimen | Deliberate condition | Expected review question |
| --- | --- | --- |
| R1 | Valid person and relationship | What accepted outcome should exist? |
| R2 | Invalid date representation | Which input must be repaired? |
| R3 | Unresolved related reference | Who establishes the intended relationship? |
| R4 | Existing target with a corrected value | Should this update or create under the design? |
| R5 | Repeated source reference | How is repeated submission identified? |

Do not guess specialist answers while constructing the fixture. A row needing an authorised identity decision should remain a decision case until that basis is supplied.

## What does Odoo document?

The [Odoo 20 import reference](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes testing imports, mapping fields, date considerations and External IDs used for updates and relationships.

It does not establish every custom connector's batch semantics or prove an organisation's repair protocol. Verify the actual route and release being tested, including preview versus applied import and any connected automation.

The worksheet should record observed outcomes rather than assume all-or-nothing behaviour merely because another application works that way.

## Which repair-cycle pack can be used?

Complete expected results before execution and preserve each run's actual evidence:

| Step | Evidence required | Observation/reference |
| --- | --- | --- |
| R-A: Capture starting state | Fixture version and existing target references | ______ |
| R-B: Submit the agreed test run | Actual route and input version | ______ |
| R-C: Classify outcomes | Accepted, rejected and unknown distinguished | ______ |
| R-D: Inspect target relationships | Actual identity and values checked | ______ |
| R-E: Authorise repair | Changed facts, owner and evidence recorded | ______ |
| R-F: Resubmit appropriately | Stable references and intended scope | ______ |
| R-G: Reconcile final position | No unsupported duplicates or unresolved rows hidden | ______ |

Avoid storing complete personal data or credentials in the run evidence. Harmless specimen markers can establish which target changed.

## What happens to the invalid-date specimen?

The observer records the actual error and checks the run's target outcome. The responsible owner establishes the intended date and accepted representation, then prepares a versioned correction.

The repair should not quietly change a business date merely to satisfy the parser. A syntactically valid value can still be the wrong employee fact.

After resubmission, inspect the actual target and its related records. A success message is useful but does not replace verification of the field and relationship that previously failed.

## What happens to the unresolved reference?

The data owner determines the supported relationship through the approved crosswalk. The operator does not choose a similarly named person to make the row pass.

The [source-namespace guide](/blog/2027/02/20/hrms-migration-retain-source-id-namespaces/) explains why equal local identifiers from different sources need explicit meaning.

If the relationship remains unresolved, the final reconciliation records it as open with an owner. A repair run can be partly complete without pretending every intended record is accepted.

## Which repeat effects should be checked?

Inspect whether repeated submissions create another employee, another attachment link or another follow-up. The relevant effects depend on the actual workflow and should be included where the project relies on them.

Do not infer that removing a duplicate record reverses a message already sent or work started elsewhere. Those consequences need their own supported resolution.

Test an interrupted response too. The operator should know how to establish the target state before repeating an instruction whose result is unknown.

## What makes the protocol ready for handover?

Ask an authorised operator who did not prepare the fixture to follow the runbook. They should identify outcomes, obtain the right repair decision and reconcile the final state without informal guidance from the original implementer.

Keep the rejected run and successful retest distinguishable. A repaired result should not rewrite the report to suggest the first attempt passed.

The recovery protocol is ready when it can explain every specimen's path from source issue to supported target outcome or owned exception. Counting the final accepted rows alone would conceal whether the process repaired the right facts safely.

*Official import text re-read on 19 December 2026 from the retained December cache. Fixtures and runs are fictional; no personnel import, transaction test or external side effect was executed.*
