---
layout: post
title: "CRM Migration: Preserve Useful History and Attachments"
date: 2026-12-11 09:00:00 +0530
tags: [CRM, Odoo, Odoo 20, Migration, Data Quality, Customer Management, Integration, ERP Implementation]
hub: integrations
description: "Plan CRM history migration for notes, emails, attachments and activities. Choose what to import or archive and verify access, authorship and record links."
faqs:
  - q: "Does importing CRM contacts also migrate their emails and files?"
    a: "Do not assume it does. Establish separate migration and verification paths for communications, attachments, activities and record relationships. A successful contact import proves only that part of the scope."
  - q: "Must every historical CRM email move into the new system?"
    a: "No. Decide which history is needed for active work and which can remain in an approved searchable archive. Retention and access requirements need their own review."
  - q: "Can migration notes be presented as original historical messages?"
    a: "No. Clearly distinguish imported history, migration summaries and original messages. Do not attribute a new summary to a former employee or imply an old timestamp was independently verified."
---

**Short answer:** Preserve CRM history according to what users need to understand and continue customer work. Treat notes, emails, attachments, activities and their links as separate migration objects. Where faithful migration is not feasible, use a clearly labelled summary or an approved legacy archive rather than presenting incomplete history as a complete record.

## What history is actually needed?

Ask the person taking over an account what they need to decide the next step. A current scope agreement, an unresolved complaint or an expiry date may matter more than hundreds of routine messages. Conversely, a short summary may be insufficient when a contractual interpretation depends on an original attachment.

Classify history into active operational material, historical reference and records requiring specialist retention decisions. Identify the owner of each class. Avoid deleting or transferring everything by default simply because the migration tool offers that option.

This article applies to a move between CRM systems, with Odoo 20 as the destination example. It describes planning and acceptance criteria, not a tested migration connector. Odoo's [data import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) should not be interpreted as a guarantee that a normal contact file reconstructs an entire legacy conversation.

## What belongs in a history migration manifest?

Create an inventory that connects each history object to its destination and validation rule.

| Object | Preserve or explain | Suggested check |
| --- | --- | --- |
| Customer note | Source reference, original context and visibility | A normal user opens it on the intended account |
| Email | Sender context, recipients, time zone and association | A sampled conversation remains understandable |
| Attachment | Filename, content, source reference and permitted audience | The intended user opens the correct file |
| Upcoming activity | Responsible person, due date and completion state | The next action appears for its actual owner |
| Historical outcome | Meaning of won, lost or cancelled | Reporting agrees with the approved status mapping |

These are proposed acceptance checks. Availability of historical fields, attachment loading methods and author attribution depends on the destination model, permissions and migration implementation. Prove each required path in a rehearsal.

## How should imported history be labelled?

A migration summary should state that it is a summary, identify the source record and distinguish known facts from gaps. Keep the person preparing it separate from the person who originally communicated with the customer.

If the destination cannot preserve an original author or date in the intended field, do not silently replace them with the migration administrator and today's date as though that were the historical event. Record the limitation and preserve trustworthy source references in an approved form.

Read Odoo's [Contacts documentation](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) when deciding whether the material belongs with a person or a company. A file on the wrong account is not correctly migrated merely because it remains downloadable.

## What does a worked example show?

An illustrative service company has one open renewal with 24 related emails and three attachments. The latest scope attachment supersedes two earlier drafts. The team needs to preserve the current proposal, the customer's unanswered scope question and the date of the next review.

The migration plan identifies all three files, marks their status clearly and links the unresolved question to the active deal. Earlier correspondence remains searchable in a controlled archive if full conversation migration is outside the approved scope.

Acceptance fails if the salesperson sees only an older draft, even when all three attachments were counted. It also fails if an archive link points to an account the salesperson cannot access. Count reconciliation and practical retrieval test different aspects of completeness.

## How do you verify files and dates?

For files, compare the manifest with transferred objects and investigate missing, duplicated or unreadable items. Where appropriate, file size and a cryptographic checksum can support content comparison. Neither check establishes that the file belongs to the right customer or is safe for every user to see.

For dates, define the source time zone and compare a few events around midnight and daylight saving changes where relevant. Record whether a timestamp represents the original message, an upload or the migration itself. Keep the interpretation consistent in any historical report.

## Which notifications need attention?

A data rehearsal must not accidentally contact customers or revive old reminders. Inspect the proposed import method, subscriptions and connected automation in a controlled environment before production use. Odoo's import guide describes history tracking settings that can affect subscriptions and notifications; the precise behaviour of a custom migration path needs its own test.

Also identify what becomes read only after the move. If employees continue replying in both CRMs, no archive will remain a reliable view of the latest customer conversation.

## Where should the migration team go next?

Use [field mapping for CRM migration](/blog/2026/12/10/crm-migration-field-mapping/) to define the record identities, and [CRM activity planning](/blog/2026/11/14/odoo-crm-activity-plan-deadlines/) to review the work that should continue after import.

*Official Odoo 20 import and Contacts references checked on 10 December 2026. The manifest and renewal scenario are illustrative; no mail transfer, retention assessment or live migration was performed for this article.*

For a migration scope and evidence review, see [Odoo implementation support](/services/odoo-implementation/).
