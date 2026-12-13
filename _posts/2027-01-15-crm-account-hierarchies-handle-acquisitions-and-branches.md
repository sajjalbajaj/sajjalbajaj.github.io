---
layout: post
title: "CRM Account Hierarchies: Handle Acquisitions and Branches"
date: 2027-01-15 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Customer Management", "Contacts", "Data Quality", "Reporting", "Integration", "Sales Management", "Best Practices"]
hub: sales
description: "Update CRM account hierarchies after acquisitions or branch changes. Preserve legal identities, historical sales and current relationship ownership."
faqs:
  - q: "Should an acquisition automatically merge two CRM company records?"
    a: "No. A new group relationship does not necessarily remove the separate legal or operational identities. Verify what changed before merging records or moving transactions."
  - q: "Should old sales be reported under the current parent company?"
    a: "Choose and label the reporting basis. A current-group view and the group relationship at transaction time answer different questions; avoid silently rewriting historical meaning."
  - q: "Does a parent-child contact relationship establish group-wide access?"
    a: "Do not assume that. Commercial hierarchy, billing identity and permission scope are separate design decisions that require verification in the deployed system."
---

**Short answer:** When a customer group acquires a business or reorganises branches, identify which relationships changed before updating CRM. Preserve stable company identities and distinguish current group reporting from historical commercial responsibility. A new parent company does not automatically justify merging legal customers, transferring every opportunity or widening account access.

## What actually changed in the customer organisation?

An acquisition announcement may change group ownership while the acquired company continues to purchase, pay and operate independently. A branch consolidation may change the service location without changing the legal buyer. A trading-name change can affect presentation while the underlying entity remains the same.

Record the specific event and effective date. Ask which facts need updating: commercial parent, legal identity, purchasing authority, account owner, site contact or reporting classification. Avoid using one company field to represent all of them.

The earlier [account roles guide](/blog/2026/12/16/crm-accounts-separate-buyer-bill-to-and-delivery-site/) establishes those meanings. This article addresses changes to the hierarchy over time and their effect on active and historical work.

## What does a contact hierarchy establish?

Odoo's [Contacts documentation](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) describes companies, individuals and related contacts. Those building blocks do not establish an unlimited corporate ownership model, time-versioned group reporting or automatic transfer of legal commitments.

Verify whether the actual CRM supports the relationships and history required. A text label can provide useful context, but it should not be presented as a controlled corporate ownership ledger if the system does not maintain that meaning.

The operational design can remain simple when the business question is simple. Complexity should follow a real reporting or responsibility need.

## How can a current hierarchy distort history?

Consider an illustrative business, North Works, acquired by Central Group in July. A CRM report uses today's parent relationship for every transaction. Sales completed in March now appear as Central Group business, even though the group was not the purchasing relationship at that time.

A current-group account review may intentionally show that combined history. A historical customer-concentration report may need the relationship as it existed in March. Neither is inherently the same question as the legal customer recorded on the transaction.

Name the basis explicitly. If the platform cannot reproduce effective-dated relationships, preserve an appropriate reporting snapshot or state the limitation. Do not imply that changing the parent field reconstructs accurate historical ownership automatically.

## Which active records need a decision?

Review the impact by record type:

| Record | Question before changing it |
| --- | --- |
| Open opportunity | Who is making the current buying decision? |
| Existing quotation | Does the proposed buyer or scope need authorised revision? |
| Confirmed order | What change process applies to the existing commitment? |
| Contact responsibility | Does the person still represent the same site or entity? |
| Account ownership | Which internal team now coordinates the relationship? |
| Reporting classification | Current group or historical relationship? |

The same event can require different actions across these records. Avoid a bulk reassignment that treats a signed order and an early enquiry identically.

## What happens to identifiers and integrations?

Retain stable references used by connected ERP, support and billing systems. A new display name should not create another customer identity accidentally. Conversely, a genuinely separate legal entity may need a new mapping even if the trading brand looks familiar.

Agree which source maintains the hierarchy and how other systems receive changes. If every integration writes its preferred parent relationship, the CRM can oscillate between versions without a deliberate business decision.

Keep unresolved mappings visible. Do not use a corporate announcement as sufficient evidence to redirect invoices or reveal restricted account information to new contacts.

## How should access be reviewed?

A group relationship can improve navigation without granting every group employee access to every subsidiary record. Review the intended audience for account notes, opportunities and linked support information separately.

Similarly, an internal account manager taking over the group relationship may need coordination visibility while specialist teams retain responsibility for particular sites. Define the scope rather than granting unrestricted access as a shortcut.

## What makes the change complete?

Test a renamed entity, an acquired company retaining its legal identity and a branch moving between operating units. Trace an old transaction and an open opportunity after the change, including the relevant integration references and user views.

The outcome should explain current relationships without losing the meaning of prior commitments. It does not establish legal succession, contractual transfer or automatic group-wide authorisation; those require the appropriate business and specialist decisions.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
