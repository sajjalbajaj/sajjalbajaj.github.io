---
layout: post
title: "CRM Migration Cutover: Switch Without Losing New Work"
date: 2026-12-11 10:00:00 +0530
tags: [CRM, Odoo, Odoo 20, Migration, ERP Implementation, Integration, Data Quality, Business Automation]
hub: integrations
description: "Plan a CRM migration cutover with a final data boundary, enquiry routing checks and an exception queue. Keep new work visible during the system switchover."
faqs:
  - q: "What is a CRM migration cutover?"
    a: "It is the controlled point at which the new CRM becomes responsible for agreed work. It includes final data changes, channel routing, user access and the decision to continue or pause."
  - q: "Should both CRM systems stay open for editing?"
    a: "Only under an explicitly designed synchronisation arrangement. Uncontrolled editing in both systems creates conflicting owners, activities and customer responses. An approved read only legacy reference is a different arrangement."
  - q: "Can CRM rollback mean simply restoring a database?"
    a: "No. Customer messages, appointments and other actions taken after switchover may exist outside that database. Recovery needs to account for those changes before a source of truth is chosen."
---

**Short answer:** A CRM cutover must protect the enquiries and updates arriving while the system changes. Define when the legacy extract stops being authoritative, how later changes are captured, and where users should work after the switch. Complete data, working channels and an accepted exception list matter more than the fact that an import finished.

## What is the cutover decision based on?

The business owner needs evidence that active customer work can continue in the new CRM. That includes open opportunities, the people responsible for them, upcoming actions and functioning enquiry channels. It also includes a decision about records that cannot yet be migrated correctly.

This is a cross-system migration method with Odoo 20 examples. It is separate from an Odoo database version upgrade. The exact transfer mechanism and recovery path depend on the two products, hosting and integrations involved.

## How do you establish the final data boundary?

Identify the extract time, the source time zone and the rule for changes after extraction. A freeze can stop ordinary edits, but it cannot stop customers sending enquiries. A delta process can capture later changes, but it must cover modifications and relevant deletions, not only newly created records.

Keep an ordered change list with source identifiers, affected fields and the intended processing action. Specify how changes made in the new CRM during the transition will be protected. A blanket reimport can overwrite useful work if both versions of a record are treated as equally authoritative.

The [Odoo 20 import guide](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) documents import facilities and identifiers. It is not a native cross-vendor synchronisation or rollback guarantee. Design the delta handling explicitly.

## Which channels must change together?

Make a channel register covering website forms, enquiry email addresses, lead generation integrations, manual entry and any mobile or external application that creates customer work.

For each channel, record its current destination, intended destination, owner and practical verification. Odoo's [inbound email documentation](https://www.odoo.com/documentation/20.0/applications/general/email_communication/email_servers_inbound.html) explains aliases and reply routing. A functioning new-message path does not establish that replies to old conversations will reach the correct place.

Also review outbound activity. A successful inbound test does not prove quotations, invitations or acknowledgement messages use the intended sender and reply route. Use agreed test recipients and distinguish tests from actual customer communication.

## What should the runbook contain?

| Decision point | Evidence needed | Responsible role |
| --- | --- | --- |
| Begin final extraction | Approved boundary and recoverable source copy | Migration lead |
| Apply final changes | Processed delta list with unresolved items | Data owner |
| Switch enquiry channels | Verified destination for each active channel | Integration owner |
| Release users to work | Access and next actions usable by normal accounts | Sales manager |
| Continue or pause | Reconciliation and accepted exceptions | Business sponsor |

Name actual people and backups in the project runbook. The roles above are a starting structure. Keep the decision to continue separate from the technical team declaring that its script completed.

## What does a transition example expose?

In an illustrative migration, the first extract finishes at 18:00. Before the final switch at 20:00, twelve new enquiries arrive and five existing opportunities change owner or next action.

The transition list must account for seventeen changed records or events, with the distinction preserved. Importing the twelve new enquiries alone would leave five customer commitments out of date. Reimporting the full earlier snapshot could be equally harmful if the new CRM already contains a corrected owner.

The release decision checks the final changes and confirms that a salesperson can find a sample enquiry and complete its next action. Any unresolved case has a visible owner and a temporary working arrangement. It is not hidden in a failed-row log accessible only to the migration developer.

## When should the switch be paused?

Examples include enquiries routing to neither system, major customer relationships failing reconciliation, users unable to access assigned deals, or unexplained changes in pipeline totals. Agree tolerances before the cutover; do not invent acceptance thresholds when the team is under pressure to finish.

If recovery is needed, inventory messages sent and changes made after the switch. A database restore cannot retract a customer email or recreate an external appointment automatically. Have the owner decide how those events will be reconciled before restarting work elsewhere.

## What happens after release?

Review the first operational cycle for unassigned enquiries, delayed integrations and duplicate activity. Keep legacy edit restrictions aligned with the agreed source of truth, while preserving any approved historical access.

Prepare with [CRM field mapping](/blog/2026/12/10/crm-migration-field-mapping/) and [history and attachment planning](/blog/2026/12/11/crm-migration-history-attachments/). Record go-live evidence using the [ERP acceptance worksheet](/resources/erp-acceptance-evidence/).

*Import and email references reviewed on 10 December 2026. The timeline, role table and pause conditions are proposed controls; no production cutover or rollback test is claimed.*

For help agreeing migration responsibilities and release evidence, see [Odoo implementation services](/services/odoo-implementation/).
