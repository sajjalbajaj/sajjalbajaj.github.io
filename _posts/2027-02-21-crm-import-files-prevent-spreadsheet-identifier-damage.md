---
layout: post
title: "CRM Import Files: Prevent Spreadsheet Identifier Damage"
date: 2027-02-21 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Implementation", "Planning", "Data Quality", "Integration", "Customer Management", "Team Communication", "Best Practices"]
hub: sales
description: "Protect CRM identifiers when preparing import files. Compare source strings with the upload to catch lost zeros and altered keys before records change."
faqs:
  - q: "Can a CRM identifier be treated as a number because it contains digits?"
    a: "Not necessarily. Identifiers are labels, and leading zeros or exact characters may be significant. Define their representation from the source contract."
  - q: "Does formatting an altered identifier column as text restore the original?"
    a: "No. Changing the display format after information was lost does not reconstruct the original value. Return to a trusted source and compare the exact strings."
  - q: "Does a successful import test prove every identity is correct?"
    a: "No. A syntactically valid identifier can still refer to the wrong record or create an unintended new record. Check identity and relationship evidence separately."
---

**Short answer:** Protect CRM identifiers as exact values throughout spreadsheet preparation, then compare the final upload file with the trusted source. Check for lost leading zeros, shortened or reformatted keys and collisions introduced by transformation. A clean row count and a successful import preview cannot prove that the intended identities survived.

## Which values are labels rather than quantities?

An external customer reference can consist entirely of digits and still be an identifier. Arithmetic has no useful meaning for it. The same applies to an opportunity key, a postal reference or a source-system code whose leading characters carry meaning.

Define the key contract before editing: source field, exact representation, uniqueness scope and destination mapping. Where the approved design adds a prefix, document that transformation separately from accidental spreadsheet formatting.

The [relationship acceptance guide](/blog/2026/12/13/crm-migration-account-contact-validation/) checks links after loading. This article protects the strings used to establish those links before the import starts.

## Why does the product's identifier rule matter?

Odoo's [import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes External IDs for identifying updates and relationships. It warns that changing or removing an External ID can create a duplicate instead of updating the existing record. It also recommends unique identifiers and explains relational mapping.

The spreadsheet failure cases below are a proposed preparation check, not a claim that Odoo automatically repairs altered source identifiers. Verify the actual spreadsheet application's behaviour and the exact file submitted.

## Fictional example: two keys become one

A fictional legacy CRM contains customer identifiers `00124` and `124`. Its approved source contract treats them as distinct strings. During spreadsheet preparation both appear as `124`. A reviewer notices the account names differ but assumes the file still preserves the original keys.

| Trusted source value | Value in proposed upload | Problem to resolve |
| --- | --- | --- |
| `00124` | `124` | Leading zeros lost under this source contract |
| `124` | `124` | Collision with the altered first value |
| `C-0081` | `C-0081` | Exact string retained |
| `0000009` | Blank | Missing identity must be investigated |

Formatting the damaged column as text does not reveal which `124` originally contained zeros. The reliable route is to regenerate or repair from the trusted source, then repeat the comparison. Do not guess from customer names.

## Copyable identifier preservation check

| Record type | Source key as exact text | Approved transformation | Final uploaded key | Exact match to expected? | Collision check | Disposition |
| --- | --- | --- | --- | --- | --- | --- |
| [Company/contact/opportunity] | [Trusted string] | [None or documented mapping] | [Raw final-file value] | [Yes/no] | [Unique within defined scope] | [Ready/rebuild/review] |

For related records, include the referenced parent key as well as the row's own key. A contact identifier can remain correct while its company reference is damaged. Check both sides of each important relationship in the final file.

## What should be inspected beyond the screen?

A spreadsheet can display a shortened value while storing a longer one, or display a complete-looking number after earlier precision was lost. Inspect the exact exported or uploaded value with an appropriate approved method. The visible cell alone is not sufficient evidence.

Long numeric-looking strings, leading zeros, mixed prefixes and empty identifiers deserve deliberate test cases. Do not invent a universal safe digit limit without checking the application and file format. Keep an untouched source extract so preparation changes can be compared with it.

## How should namespaces be handled?

Two source tables may both use a local key such as `17`. If the destination requires broader uniqueness, use the approved namespacing rule consistently for records and references. Odoo's import guidance gives prefixed external identifiers as an example of avoiding cross-table conflicts.

Do not add a prefix only to the parent row and leave its child references unchanged. Likewise, do not alternate between a prefixed and unprefixed key across successive update files. A tidy first import can become a duplicate-producing update when the contract drifts.

## What evidence accepts the file?

Reconcile key counts, exact expected strings and uniqueness before loading. Retain exceptions rather than dropping malformed rows silently. In a controlled rehearsal, verify that a second file updates the intended sample record and that related records still point to the intended parent.

The accepted result is an identity-preserving file under a documented mapping. It does not prove every other field is correct, replace post-load business checks or make a production import reversible.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
