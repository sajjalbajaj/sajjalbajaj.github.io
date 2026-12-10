---
layout: post
title: "CRM Migration: Check Account and Contact Relationships"
date: 2026-12-13 08:00:00 +0530
tags: [CRM, Odoo, Odoo 20, Migration, Contacts, Data Quality, Customer Management, ERP Implementation]
hub: integrations
description: "Validate company, contact and opportunity links after CRM migration. Find orphan records, wrong account links and shared email traps before accepting data."
faqs:
  - q: "Why can CRM record counts match while the migration is wrong?"
    a: "The right number of companies, people and opportunities can exist with incorrect relationships. Reconcile the links and business ownership as well as the totals."
  - q: "Should matching email addresses automatically merge CRM contacts?"
    a: "No. Shared inboxes, changed employers and reused addresses can create false matches. Use identifiers and an approved matching decision, with ambiguous cases reviewed separately."
  - q: "What is an orphan record in a CRM migration?"
    a: "It is a record missing a relationship required by the agreed design, such as an opportunity without its intended customer. A deliberately independent contact is not an error merely because it has no company."
---

**Short answer:** Validate who belongs to which account and which customer owns each opportunity after a CRM migration. Counts can reconcile while those relationships are wrong. Compare source identities with destination links, inspect ambiguous matches and ask users to retrieve real working scenarios before accepting the migrated customer structure.

## Why is relationship validation different from field mapping?

Field mapping defines the intended transformation. Relationship validation checks whether the loaded records actually follow it. A company name may look correct on a report while an opportunity points to a different company record with the same display name.

This article focuses on post-load business acceptance. It complements [CRM field mapping](/blog/2026/12/10/crm-migration-field-mapping/) and [cutover planning](/blog/2026/12/11/crm-migration-cutover-plan/), rather than replacing either. Odoo 20 is the destination example, but the checks apply to other CRM migrations.

## Which customer relationships should be explicit?

Agree the structure for companies, individual people, account contacts and relevant addresses. Decide whether an opportunity is associated with a company, a particular person or both according to the destination's supported model.

The [Odoo Contacts documentation](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) describes individuals associated with companies and additional contact addresses. That model is not a reason to force every business relationship into one parent link. A buying group, a branch, an employer and a billing contact may represent different facts.

Document exceptions such as individual consumers and independent consultants. A relationship is missing only when the approved design requires it. An automated “every person must have a company” rule would create errors in a legitimate consumer customer base.

## How do you reconcile the links?

Prepare a source-to-destination register using stable references. For each required relationship, record the source parent, destination parent and check result. Test that both referenced records exist and that the link joins the intended identities.

Odoo's [import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) explains relational imports using identifiers. Keep the imported relationship keys available for validation instead of discarding them as soon as the loader finishes.

Do not rely exclusively on a display-name report. Similar names, punctuation changes and trading styles can hide incorrect joins. Compare a stable source identity to the destination identity, then use names as supporting context.

## What does an illustrative reconciliation reveal?

A migration transfers 100 companies, 300 people and 200 opportunities. Every count matches the approved source totals. A relationship check then finds that seven contacts point to the wrong company because a transformation used a nonunique trading name.

The migration passes the count check and fails the company-link check. Those statements can both be true. Inspect whether any of the seven contacts are used by active opportunities or communication rules before correcting the affected links.

Use an exception table rather than silently replacing the parent on every record with a similar name:

| Exception | Evidence required | Acceptance decision |
| --- | --- | --- |
| Two companies share a display name | Original account identifiers and verified customer context | Select the intended company or keep distinct records |
| One email is used by several people | Shared mailbox purpose and source contact identities | Retain separate people where justified |
| Former employee remains an account contact | Current business relationship | Update the relationship without rewriting historical facts |
| Opportunity has no customer link | Approved source deal and destination design | Repair the link or document why it is intentionally absent |

The sample quantities and cases are illustrative, not a record of a live migration.

## How should users test the result?

Give a salesperson a scenario rather than an arbitrary record number. Ask them to find the correct buyer, see the related company, locate the active opportunity and identify its next action. Use an ordinary account with the permissions intended after release.

Add a case involving two similarly named customers and a case involving a contact who changed employer. These tests expose errors that a unique-row count or a successful administrator search will not reveal.

Keep corrections traceable to their source decision. If users repair records during testing, capture those changes so the next migration rehearsal does not overwrite them with the original flawed mapping.

## When should a match remain unresolved?

Hold it when the evidence supports more than one customer identity or when a relationship changes the interpretation of active business. Assign a decision owner rather than defaulting to the first search result.

Do not merge historical customers merely to remove an exception from a report. A merge can affect related work beyond the row being reviewed. Resolve the business identity first, then determine the supported correction method in the destination.

For identity decisions before merging sales records, read [CRM duplicate opportunities](/blog/2026/11/13/odoo-crm-duplicate-opportunity-decisions/). For the identifiers used in repeat imports, see [external ID ownership](/blog/2026/11/19/odoo-import-external-id-ownership/).

*Odoo 20 Contacts and relational import guidance reviewed on 10 December 2026. The validation register and scenario tests are proposed acceptance methods, not a certification of any migration tool.*

For relationship mapping and acceptance support, see [Odoo implementation services](/services/odoo-implementation/).
