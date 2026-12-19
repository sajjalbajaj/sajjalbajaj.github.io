---
layout: post
title: "CRM Migration Estimates: Count Attachment Complexity"
date: 2027-02-25 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Documents", "Integration", "Customer Management", "Best Practices"]
hub: sales
description: "Estimate CRM attachment migration by file, link and access complexity. Use a preparation matrix to expose work that record totals and licence costs hide."
faqs:
  - q: "Does the number of CRM records determine attachment migration effort?"
    a: "No. File availability, associations, duplicates, access requirements and extraction methods can vary independently of record count."
  - q: "Can every legacy attachment be assumed importable into the destination?"
    a: "No. Confirm the supported transfer route, file limits, ownership model and relationship mapping for the exact source and destination."
  - q: "Does this matrix provide a fixed implementation price?"
    a: "No. It identifies work units and uncertainties. Use authorised source access and a controlled rehearsal to support an estimate for the actual scope."
---

**Short answer:** Estimate attachment migration by the work required to retrieve, identify, associate and protect files, rather than applying one rate to every CRM record. Count file relationships and access exceptions separately from the files themselves. Use a controlled rehearsal to replace assumptions with evidence before making a firm commitment.

## Which work is missing from the record count?

A contact with no files and an opportunity containing multiple proposal revisions can each count as one CRM record. Their migration work differs. A single file may also be linked to several records, while several near-identical files may represent distinct issued versions.

Start with the business purpose for retaining the material. Moving every obsolete draft can increase effort and confusion without preserving a useful customer obligation. Decide scope through the authorised retention and business review process rather than deleting material merely to make an estimate smaller.

The [history and attachment guide](/blog/2026/12/11/crm-migration-history-attachments/) addresses what context to preserve. This worksheet turns the approved scope into estimateable work categories.

## What does the destination source establish?

Odoo's [Documents guidance](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) describes files, folders, application-related centralisation and access governed by file and folder rights. It does not establish a universal migration connector for every legacy CRM.

A target folder structure is therefore only one part of the estimate. Confirm extraction, transfer, associations, rights and validation for the actual products. Do not assume a successful file upload reconstructs its sales context or original audience.

## Fictional inventory: 120 files, unequal effort

A fictional services CRM review identifies 120 in-scope files. The inventory contains different preparation needs:

| File category | Fictional count | Additional work to estimate |
| --- | --- | --- |
| Ordinary files with reliable opportunity references | 40 | Supported transfer and association checks |
| Files whose relationship is only in a legacy path | 60 | Resolve and verify the intended record link |
| Restricted files with audience decisions | 20 | Review rights mapping with authorised owners |

Those categories describe the initial inventory, not a tested production rate. A second count is also needed for associations: one file linked to three opportunities may require three relationship checks without being three separate file transfers.

## Copyable complexity and estimate matrix

| Work category | Volume basis | Sample or rehearsal case | Supported method | Observed effort if tested | Uncertainty | Estimate owner |
| --- | --- | --- | --- | --- | --- | --- |
| Retrieve file | [Files/bytes] | [Approved example] | [Extraction route] | [Actual observation or not tested] | [Availability/limits] | [Role] |
| Associate record | [Relationships] | [Ambiguous link] | [Identity mapping] | [Actual observation or not tested] | [Missing references] | [Role] |
| Apply audience | [Rights groups/exceptions] | [Restricted example] | [Supported rights model] | [Actual observation or not tested] | [Owner decision] | [Role] |
| Validate retrieval | [Required business cases] | [Current issued proposal] | [Role-based check] | [Actual observation or not tested] | [Coverage gap] | [Role] |

Do not fill an untested effort cell with a guessed observation. Estimates can include assumptions, but they should be labelled and reviewed as assumptions.

## How should a rehearsal inform the estimate?

Select representative complexity, not only the easiest files. Include a missing link, a repeated filename and an access exception. Isolate the rehearsal appropriately and use permitted data or fictional substitutes where possible.

Separate repeatable transfer effort from one-off preparation and business decisions. A missing source mapping may take investigation that does not scale evenly with file count. A technical throughput result cannot establish how quickly a business owner will resolve an ambiguous audience.

## What should change the estimate?

Record thresholds or discoveries that require replanning: unsupported file types, unavailable exports, a larger relationship population or a revised access model. Avoid hiding every uncertainty in one unexplained contingency percentage.

If the scope excludes a class of material, state what users should do when they need it after launch. “Not migrated” without a retrieval route can turn an apparent saving into repeated support work.

## What evidence accepts the work package?

The estimate should identify its volume sources, method assumptions, representative cases and unresolved owner decisions. A receiving user should be able to retrieve the correct proposal under appropriate access in the rehearsal.

The result is a defensible scope-based estimate, not a universal price per attachment. Storage capacity, CRM licences and completed row imports remain separate from the effort required to preserve usable customer history.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
