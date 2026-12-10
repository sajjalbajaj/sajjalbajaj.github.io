---
layout: post
title: "CRM Data Migration: Map Fields Before Moving Records"
date: 2026-12-10 10:00:00 +0530
tags: [CRM, Odoo, Odoo 20, ERP, Migration, Data Quality, Contacts, ERP Implementation]
hub: integrations
description: "Plan CRM data migration with a field mapping register, stable identifiers and stage rules. Check what old values mean before importing them into a new CRM."
faqs:
  - q: "What is a CRM migration field mapping document?"
    a: "It records the source field, its business meaning, the destination, any transformation, the owner and the acceptance check. Matching column names alone is insufficient."
  - q: "Can an old CRM record ID be reused in Odoo?"
    a: "Odoo supports external identifiers for imports and record relationships. Agree a unique, consistent identifier scheme and test it against the destination before using it across migration files."
  - q: "Should every old CRM custom field be migrated?"
    a: "No. Keep fields that support an agreed business, reporting or retention need. Archive or exclude obsolete data through an approved decision rather than silently dropping it."
---

**Short answer:** Map CRM data by business meaning before importing it. Identify which records are companies, people, leads, opportunities and activities, then define how their fields and relationships should work in the new CRM. A successful import can still produce incorrect stages, currencies or customer links when the mapping decisions are wrong.

## What belongs in the migration inventory?

Start with the records people need to continue work: customer accounts, contacts, open deals, upcoming activities and relevant communication references. Add the historical records needed for agreed reporting or retention purposes. Separate these needs from a wish to copy every field created during years of using the old system.

The method applies to migrations between CRM products. For an Odoo 20 destination, inspect its installed fields, apps and permissions before finalising the design. This is a data migration exercise, not an in-place Odoo version upgrade and not a promise that one vendor's export matches another vendor's import format.

## Why is matching field names risky?

A source field named “Customer” might mean a company, an individual, a billing account or simply the text entered on a lead. A status called “Closed” might combine won, lost and cancelled opportunities. Copying these values without an interpretation can make reporting look complete while changing its meaning.

Build a mapping register with at least these columns:

| Source concept | Destination decision | Acceptance evidence |
| --- | --- | --- |
| Legacy account identifier | Stable company reference | One source account resolves to the intended company |
| Deal status “Closed” | Split into supported outcomes using evidence | Won, lost and unresolved exceptions are distinguishable |
| Value and currency | Numeric value plus its currency context | Totals reconcile separately by currency |
| Owner email | Approved destination user or exception owner | No open deal is silently assigned to the importer |
| Follow up date | Dated activity with time zone interpretation | The receiving salesperson sees the intended due date |

Record transformations beside the mapping. For example, a blank currency may be invalid rather than permission to assume INR. A status without enough evidence belongs in an exception queue until its owner decides.

## How should identifiers and dependencies work?

Odoo's [import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) supports external identifiers for updates and relational imports. Use a stable scheme that distinguishes source systems and record types. Keep the identifier unchanged across rehearsals and later updates.

The order of loading should follow the dependencies you have identified. An opportunity referring to a company cannot be checked properly if the company mapping is still unresolved. Create and verify the needed reference records before loading the relationships that depend on them.

A migration identifier is not a customer name. Two unrelated companies can share a trading name, and the same person may appear under different spellings. Use the source identity and an approved matching decision rather than relying on name similarity alone.

## What does a worked mapping decision look like?

Imagine a legacy CRM with 50 deals marked “Closed”. Thirty have confirmed won outcomes, fifteen have a recorded loss and five lack evidence of either. This is an illustrative data set.

The mapping creates thirty won outcomes and fifteen lost outcomes in the agreed design. The five unresolved records are held for review. Mapping all fifty to won would inflate success; mapping all fifty to lost would erase completed business. Importing fifty records without errors would establish neither outcome.

Keep the unresolved list attached to the migration decision log. If a business owner later supplies evidence for one record, update the mapping and use the same stable identifier. Avoid creating a second opportunity to work around an uncertain first import.

## What should a trial migration include?

Use a deliberately varied sample: a company with several contacts, a foreign currency deal, an inactive salesperson, a missing required field, an unusual date and a record that should be excluded. Test expected failures as well as successful rows.

Ask users to find and use the migrated sample through normal screens. Confirm that a salesperson can continue the next conversation and that the manager can explain the record in a report. A technical import validation checks a different layer from this business acceptance.

## When is a spreadsheet import insufficient?

It may not cover the required communication history, attachments, subscriptions, custom relationships or audit context. Have the migration specialist prove those paths separately, or retain an appropriately controlled legacy archive. Do not describe a contact import as a complete customer history migration.

Read [common Odoo data import mistakes](/blog/2026/09/17/odoo-data-migration-mistakes/) for import hygiene and [external ID ownership](/blog/2026/11/19/odoo-import-external-id-ownership/) for identifier governance. Use [Odoo Contacts documentation](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) to check the intended customer structure.

*Odoo 20 import and Contacts sources reviewed on 10 December 2026. Field decisions and the 50-deal example are proposed migration controls, not a tested connector or client result.*

For mapping and migration acceptance support, see [Odoo implementation services](/services/odoo-implementation/).
