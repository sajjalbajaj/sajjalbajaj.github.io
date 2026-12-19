---
layout: post
title: "CRM Pipeline Reviews: Recover Deals From Old Reports"
date: 2027-02-15 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Reporting", "Sales Management", "Planning", "Data Quality", "Customer Management", "Team Communication", "Best Practices"]
hub: sales
description: "Find opportunities missing from an old CRM report using record identities. Reconcile changed filters, merged records and exits before restoring anything."
faqs:
  - q: "Does a missing report row mean the opportunity was deleted?"
    a: "No. The record may be outside the current filter, assigned elsewhere, merged or unavailable under the reviewer\u2019s access. Establish which explanation applies before changing it."
  - q: "Can a saved report reproduce the previous week\u2019s position?"
    a: "Only if it preserves the relevant dated data and selection basis. A saved filter applied today generally selects current records rather than recreating their past state."
  - q: "Should every missing opportunity be restored?"
    a: "No. Restore only when the business outcome and authorised evidence justify it. A valid loss or consolidation should remain explainable without being reversed."
---

**Short answer:** Trace a missing opportunity by its stable identity before attempting to recover it. Compare the old report's selection basis with today's record, then distinguish a legitimate exit, a changed filter, a successor record and an unresolved absence. Recreating every missing row can produce duplicates and undo valid commercial decisions.

## What exactly has disappeared?

A manager opens last week's exported pipeline and cannot find several names on today's board. The names may have changed, and the two views may not contain the same population. Begin with the old report file, its extract time, filters, currency basis and individual record references.

Separate two requests. One asks where an old opportunity went. The other asks what the pipeline was worth at an earlier point. The [forecast movement guide](/blog/2027/01/26/crm-forecast-revisions-explain-what-changed-this-week/) addresses the latter reconciliation. This investigation accounts for a particular row's identity and disposition without pretending to reconstruct every historic value.

If the export contains only names, state that limitation. A name shared by several opportunities is a search clue rather than a reliable recovery key.

## Which product evidence is available?

Odoo's [Pipeline Analysis documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/performance/win_loss.html) describes filters, groupings and individual list records. Its documented active, inactive and archived distinctions matter when comparing views. They do not provide an automatic lineage record explaining every merge, deletion or permission change.

Use an authorised reviewer where the investigation needs wider access. A salesperson's inability to retrieve a record is not sufficient evidence that the organisation has lost it. Preserve the original access boundary when communicating findings.

## Fictional example: four missing names

A fictional equipment supplier finds four old report rows absent from its current sales view:

| Old reference | Observed evidence | Disposition | Appropriate response |
| --- | --- | --- | --- |
| O-41 | Same identity now owned by another team | Outside personal view | Link the current owner; do not recreate |
| O-42 | Valid loss note and archived record | Legitimate exit | Record the outcome and keep it closed |
| O-43 | Reviewed consolidation points to O-57 | Successor exists | Retain the old-to-new reference |
| O-44 | Name matches two current records, no identity retained | Unresolved | Investigate before choosing either |

Only O-44 remains unexplained. None of the four observations by itself justifies a new opportunity. The exercise also reveals why record references belong in future exports, even if managers prefer displaying readable customer names.

## Copyable row-disposition ledger

| Original row and stable reference | Original selection basis | Current record or successor | Evidence of change | Classification | Reviewer and permitted next action |
| --- | --- | --- | --- | --- | --- |
| [Report/date/identity] | [Owner/status/period] | [Reference or unresolved] | [Dated source] | [Exit, filter, successor, unknown] | [Role/action] |

Add a separate confidence note when identity is inferred. Do not place a guessed successor into the same column as a verified merge reference without marking the distinction. A renamed customer and a genuinely different buying project can otherwise be treated as the same sale.

## What order should the investigation follow?

First verify that the old export and current view concern the same business company and record type. Next search by a supported identifier with appropriate access. Then inspect valid loss, archive, ownership and consolidation evidence. Investigate any unresolved absence through the deployment's available administration or retention process.

Avoid broad unarchiving as a diagnostic shortcut. It changes the population being investigated and can put completed work back into staff queues. Likewise, do not merge current records merely to make the names reconcile with the old spreadsheet.

A confirmed deletion may require a recovery decision, but the viable mechanism depends on hosting, retention and subsequent work. This worksheet does not prescribe database restoration.

## How should an incomplete trail be reported?

Write a bounded result: three rows accounted for and one identity unresolved. List the evidence needed to decide the final case, its owner and the consequence of waiting. “All records recovered” would be misleading when one row has merely been matched by a similar name.

Keep the original report unchanged as investigation evidence. Corrections belong in a new annotated copy or the authorised record, with references connecting them. This preserves the difference between what the manager originally saw and what was established later.

The review is complete when every original row has a supported disposition or an explicit unresolved state. A balanced total is useful, but two unrelated opportunities with equal values cannot explain one another's disappearance.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
