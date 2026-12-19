---
layout: post
title: "CRM Migration: Reconcile Archived Opportunities"
date: 2027-02-10 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Migration", "Data Import", "Data Quality", "Reporting", "Sales Management", "Implementation", "Best Practices"]
hub: sales
description: "Reconcile archived CRM opportunities during migration. Preserve loss, completion and inactive meanings before deciding what should appear in the pipeline."
faqs:
  - q: "Does archived always mean lost?"
    a: "No. Verify the source meaning and destination model. Odoo explicitly distinguishes archived records from lost opportunities; not every archive represents a commercial loss."
  - q: "Should archived records be restored to verify their migration?"
    a: "Not by default. Use the supported review view and controlled test process. Restoring work can affect the active pipeline and dependent actions."
  - q: "Is a matching total enough?"
    a: "No. Reconcile identities, outcome meaning and operational visibility. The same count can contain the wrong records or wrong active states."
---

**Short answer:** Reconcile archived opportunities by business outcome and intended availability, not just a source inactive flag. Keep lost, completed, duplicate and reference-only meanings distinct before mapping them to the new CRM. A migration can preserve every row while accidentally reopening old demand or hiding work that still needs an owner.

## What did archive mean in the old system?

Some teams archive completed work; others archive duplicates, stale enquiries or entire customer folders. A single inactive marker can therefore represent several business decisions.

Review actual source examples and the operating policy. Do not infer a lost outcome solely because a record no longer appears on a salesperson's board. Equally, an old archived record may contain a valid unresolved task if the original workflow was inconsistent.

The [history migration guide](/blog/2026/12/11/crm-migration-history-attachments/) covers the information objects to preserve. Here the decision concerns outcome semantics and whether migrated work should become operationally active.

## What does the destination documentation distinguish?

Odoo's [Pipeline Analysis guidance](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/win_loss.html) notes that lost opportunities are archived but not every archived opportunity is lost. Its filters distinguish those populations.

That distinction matters when designing a mapping from another CRM. It is not a guarantee that a source inactive column will map automatically to the intended Odoo outcome or reporting population.

Verify the supported import fields and destination behaviour in the actual deployment before applying a bulk change.

## Fictional archive reconciliation

A source extract contains four representative archived records:

| Source case | Supported meaning | Intended operational result | Risk of a simple inactive mapping |
| --- | --- | --- | --- |
| A | Buyer chose another offer | Retain evidenced loss, outside active work | Loss explanation omitted |
| B | Completed sale kept for reference | Retain successful history appropriately | Incorrectly reported as lost |
| C | Duplicate representation of A | Controlled identity decision | Duplicate demand survives |
| D | Archived accidentally, current callback exists | Review and restore only through authority | Live commitment remains hidden |

These are fictional classifications. They do not prescribe deleting duplicate records or reopening every case with a note. The data owner must decide the supported treatment.

## Copyable archive mapping worksheet

| Source ID | Source status definition | Evidence/outcome | Destination state | Active-work decision | History/access check | Exception owner |
| --- | --- | --- | --- | --- | --- | --- |
| [Stable reference] | [What inactive meant] | [Known or unresolved] | [Verified mapping] | [Remain inactive or reviewed action] | [Retrievable by intended role] | [Accountable reviewer] |

At the top, define included source populations and the reporting cutoff. Record exclusions and duplicates with their disposition so the bridge remains reproducible.

Count the source population, destination records and approved exclusions separately. Do not force a matching count by retaining an extra business representation that the identity review rejected.

## How can the pipeline change unintentionally?

An import can create current activities, notifications or visible opportunities depending on its method and configuration. A record intended only for history should not automatically become a new lead or callback.

Test a representative inactive record as the normal user who will operate the system. A migration administrator finding the data does not establish correct salesperson visibility or absence from the active forecast.

Where restoring a record is necessary, review the next action and current customer context. A historic expected close should not become a fresh forecast merely because the record is visible again.

## What about ambiguous records?

Keep them in an owned exception population. Preserve the source evidence and state which interpretation remains unresolved. Do not assign all ambiguous records to lost just because that clears the import queue.

A controlled read-only archive can be appropriate where full operational migration is not required, but its access and ongoing ownership need approval. A broken legacy link is not preserved history.

Avoid using migration as an unauthorised retention decision. Whether particular historical content should be kept needs its relevant business and specialist assessment.

## What evidence accepts the mapping?

Rehearse the four cases, an already inactive destination record and a repeated import. Compare ordinary-user visibility, outcome reports and any created activity.

The result should explain which archived requirements remain historical and which require a supported current decision. It does not guarantee complete native history reconstruction or establish that archived and lost are interchangeable across products.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
