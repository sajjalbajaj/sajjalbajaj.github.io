---
layout: post
title: "CRM Stage Age: Investigate Imported History"
date: 2027-02-05 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Migration", "Data Import", "Data Quality", "Reporting", "Sales Management", "Planning", "Best Practices"]
hub: sales
description: "Diagnose CRM stage age after importing historical records. Separate original creation, stage entry and import dates before using ageing to assign work."
faqs:
  - q: "Is opportunity creation date the same as stage-entry date?"
    a: "No. A record may exist long before entering its current stage. Establish which date the ageing measure uses and whether the needed history is supported."
  - q: "Does importing an old creation date restore the complete stage journey?"
    a: "No. One historical date cannot reconstruct every transition. Keep original, imported and reconstructed information clearly labelled and verify the actual destination fields."
  - q: "Should all imported dates be replaced with the migration date?"
    a: "Not as a general correction. That can hide real age and distort history. Identify the faulty measure or mapping and apply an authorised, evidence-based repair."
---

**Short answer:** Diagnose imported stage age by tracing which date the report actually uses. Keep original record creation, supported stage entry and destination import time distinct. An old creation date can make a recently proposed deal look stale, while a fresh import date can hide a genuinely long-running requirement.

## What does the alarming number represent?

A new CRM starts showing opportunities as hundreds of days old. Staff assume the migration failed or the sales team ignored the records. Before changing anything, identify the measure's label, selected field and reporting cutoff.

“Record age”, “time in current stage” and “time since the last customer response” are different quantities. A migration can preserve one correctly while another remains unavailable.

Use the earlier [history migration guide](/blog/2026/12/11/crm-migration-history-attachments/) for transferring notes and attachments. This worksheet concerns whether an operational ageing number has the evidence and date semantics it claims.

## What does the documented import support?

Odoo's [import and export guidance](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) documents field mapping, date interpretation and identifiers for imported records. It does not guarantee that every historical field is writable or that a normal import reconstructs the full sequence of stage transitions.

Verify the actual destination model and supported method. Do not assume a field can be loaded merely because a spreadsheet column uses the desired name.

Date-format interpretation also matters. A day-month inversion can produce a different age from a correct date used for the wrong purpose; these are separate problems.

## Worked example: one opportunity, three dates

A fictional opportunity was created in the old CRM on 1 July 2026. Its current proposal was first established on 18 January 2027, supported by the source record. It was imported on 20 January. The review cutoff is 5 February.

| Date or measure | Supported meaning | What it cannot establish alone |
| --- | --- | --- |
| 1 July 2026 | Original opportunity creation | Continuous time in proposal |
| 18 January 2027 | Supported entry to the current proposal condition | Every earlier stage visit |
| 20 January 2027 | Destination import event | Customer demand beginning that day |
| 5 February 2027 | Review cutoff | Another customer decision |

On an elapsed-date basis,18 January to 5 February is eighteen days. That can support current-stage duration only if the stage condition and intervening events justify it. The older creation date describes a different age; the import date describes an administrative event.

These are fictional dates and a simple calendar calculation, not a measured system result or a promise of native stage-history preservation.

## Copyable date-provenance worksheet

Complete a row for each date feeding the report:

| Field/measure | Source meaning | Destination meaning | Evidence reference | Format/timezone | Validation result |
| --- | --- | --- | --- | --- | --- |
| [Date name] | [Original event or administrative timestamp] | [How the report uses it] | [Source and mapping] | [Known basis] | [Supported, ambiguous or unavailable] |

Then select one opportunity and reproduce its displayed age independently under the intended definition. If the result differs, identify whether the cause is field selection, data mapping, date parsing or missing events.

The worksheet should not imply that every supported historical event becomes a standard destination field. A controlled reference may be needed where the implementation cannot preserve the desired structure.

## How should missing stage-entry evidence be handled?

Keep it unknown or describe an explicitly limited estimate. A current-stage snapshot can establish that the opportunity was in that stage by the snapshot date; it does not prove it entered exactly then.

Do not set every missing stage-entry date equal to creation or import merely to avoid blanks. That produces a precise but unsupported metric.

Where future measurement matters, define an approved prospective event or snapshot process. A later system improvement should not be presented as recovered historical evidence for the earlier period.

## What action follows the diagnosis?

If the report uses the wrong date, correct its definition through the authorised process. If parsing is wrong, assess the affected records and supported repair. If the required history does not exist, adjust the claim and prioritisation method rather than rewriting dates arbitrarily.

Review dependent queues and alerts. A mistaken stale-deal flag can create inappropriate chasing even if the main dashboard is corrected.

Use a normal user's report view during validation. Different filters or access can produce an apparent disagreement unrelated to the date calculation.

## What should acceptance include?

Test an old record with a recent stage entry, a recently imported old stage, an ambiguous date format and a record with no trustworthy transition evidence. Confirm each receives an appropriate measure or visible limitation.

The result should let the team explain why a record appears old before assigning a customer action. It does not restore unavailable history, authorise unsupported date edits or prove that a long elapsed period represents neglect.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
