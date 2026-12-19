---
layout: post
title: "CRM Cutover Conflicts: Resolve Competing Field Edits"
date: 2027-02-10 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Migration", "Data Import", "Data Quality", "Reporting", "Sales Management", "Implementation", "Best Practices"]
hub: sales
description: "Resolve CRM cutover conflicts using base, source and destination values. Protect customer work when both systems receive edits during the cutover window."
faqs:
  - q: "Should the newest timestamp always win a cutover conflict?"
    a: "No. It may record import or processing time, and two edits may affect different facts. Compare the base and the actual changed fields before applying an approved resolution."
  - q: "Can two changed fields sometimes be combined?"
    a: "Yes, if they are compatible and the responsible reviewer approves the result. Related fields may also form one decision and should not be combined independently without checking meaning."
  - q: "Does Odoo import provide automatic three-way conflict resolution?"
    a: "No such native capability is assumed. The documented identifiers and update mechanisms are building blocks; the conflict ledger and resolution policy require a verified design."
---

**Short answer:** Compare the final source and destination edits against a known common base before resolving a CRM cutover conflict. Identify which facts changed on each side and whether they represent compatible work. A blanket latest-write rule can overwrite a customer commitment with a newer administrative timestamp.

## What is the common base?

The base is the agreed record state from which the two systems diverged. It may be the initial migration extract or another controlled snapshot. Preserve its identity and boundary so the reviewer knows what changed rather than comparing two unrelated exports.

The existing [cutover guide](/blog/2026/12/11/crm-migration-cutover-plan/) covers the overall transition and delta boundary. This worksheet handles the narrower case where the old and new CRMs both contain legitimate edits.

No data should be overwritten simply to make the final import complete faster.

## What do the import mechanisms establish?

Odoo's [import guidance](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes external identifiers for updates and relationships. That does not establish an automatic cross-system merge of competing field changes.

Verify the actual identity mapping and update path. A shared display name is insufficient, and a successful import can still replace the wrong business value.

The resolution below is a proposed decision process rather than a native synchronisation guarantee.

## Fictional three-way comparison

The base contains an opportunity owned by Alex, a quantity of ten and a next action to review scope. During transition, the source user changes the quantity to twelve after a customer reply. The destination user changes the owner to Blair for approved cover.

| Field | Common base | Later source | Later destination | Review |
| --- | --- | --- | --- | --- |
| Quantity | 10 | 12 | 10 | Source has a supported customer change |
| Owner | Alex | Alex | Blair | Destination has a separate cover decision |
| Next action | Review scope | Review scope | Confirm revised scope | Check whether it assumes the quantity update |

A whole-record overwrite would lose one side's legitimate work. An approved combined result may preserve twelve and Blair, while the next action needs review against the actual customer context.

Now contrast a case where both sides change quantity differently. The ledger should flag a conflict rather than invent an average or choose the later import time.

## Copyable conflict ledger

| Record/field group | Base reference | Source change/evidence | Destination change/evidence | Compatible? | Approved result | Reviewer | Applied result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [Stable ID and related fields] | [Snapshot] | [Business event] | [Business event] | [Yes/no/unknown] | [Specific value or hold] | [Authority] | [Verified outcome] |

Group fields where meaning is interdependent. Quantity, amount and proposal revision may need to move together. Combining each independently can produce a state neither user intended.

Do not put sensitive customer correspondence into a broadly shared run log; retain appropriate references.

## Which clocks need interpretation?

Separate customer event time, user edit time, source export time and destination processing time. Clock differences and delayed messages can limit what timestamps prove.

An import modifying a record later does not establish that its payload contains the newer business decision. Preserve the source event and applicable revision where available.

If trustworthy evidence is missing, retain an owned unresolved state and seek clarification. Precision in a timestamp cannot compensate for an unknown meaning.

## How is a resolution applied and checked?

Use an authorised, scoped update method. Inspect the intended fields and related actions in a controlled rehearsal before the production transition. Do not disable all workflow controls as an undocumented shortcut.

Verify that applying the resolution does not generate duplicate customer messages or restore obsolete activities. A retry should be reconciled against its earlier result rather than treated as a new decision.

Keep the approved result and observed applied result distinct until verified.

## When is the conflict closed?

The responsible owner should see the common base, both changes and why the final state is supported. The ordinary receiving user must be able to continue the next customer action from that state.

Test compatible edits, conflicting values, a missing base and a repeated application. The method supports controlled resolution; it does not promise universal automatic merging or recovery of every unavailable historical event.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
