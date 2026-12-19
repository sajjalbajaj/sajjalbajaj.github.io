---
layout: post
title: "CRM Deferred Features: Route the Sales Exception"
date: 2027-02-09 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Implementation", "Customer Management", "Data Quality", "Team Communication", "Planning", "Best Practices"]
hub: sales
description: "Handle customer requests for CRM features deferred from the first release. Define a bounded exception route, owner and return point for approved work."
faqs:
  - q: "Does excluding a feature remove the business need?"
    a: "No. Determine how relevant customer requests will be handled during the limited release, including cases that cannot proceed."
  - q: "Should an unavailable function be replaced by an informal spreadsheet?"
    a: "Only through an explicitly approved and bounded process where appropriate. Record ownership, access, reconciliation and the point at which work returns to the controlled system."
  - q: "Does an exception promise the feature in a later release?"
    a: "No. Operational handling and future product commitment are separate decisions. Keep the status of any proposed enhancement clear."
---

**Short answer:** Define how real customer exceptions will be handled when a CRM function is deliberately deferred. Give the route an owner, permitted actions and an exit back to the controlled process. A scope exclusion does not make the customer's request disappear, and an undocumented workaround can quietly become another operating system.

## Which request falls outside the first release?

Name the actual boundary. “Advanced sales excluded” is difficult for users to apply. “Foreign-currency quotation preparation is outside this release; such enquiries require the designated commercial review” is a clearer operational instruction.

The scope decision belongs to the authorised project process. This article examines the temporary customer-handling route after that decision, rather than repeating a general discovery checklist.

Use the existing [discovery scope guide](/blog/2026/10/28/odoo-discovery-phase-deliverables/) to establish the wider release boundary.

## What does product availability establish?

Odoo's [quotation guidance](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes creating offers. The presence of that function does not prove the project's configured release supports every currency, approval or external integration the business might require.

Verify what was actually accepted for this deployment. Do not tell users that a feature is unavailable in the product when it is merely outside the agreed project scope.

The route below is a proposed operating arrangement, not a standard native exception module.

## Fictional exception: a foreign-currency enquiry

A customer requests a quotation outside the initial release's supported commercial process. The salesperson must preserve the enquiry without typing a foreign amount into a local-currency field simply to create an apparently complete record.

| Decision | Proposed handling in this fictional release |
| --- | --- |
| Capture the need | Record the request and unresolved amount basis truthfully |
| Confirm availability | Commercial owner assesses the permitted route |
| Prepare an offer | Only an approved process may generate the customer document |
| Record the result | Retain the offer reference and relevant decision |
| Return to standard work | Reconcile current status and next owner |
| Future feature request | Enter separately into the prioritised backlog |

This does not prescribe exchange rates, tax treatment or approval policy. Those need their applicable specialist review.

## Copyable deferred-feature route card

| Field | Complete before releasing users |
| --- | --- |
| Deferred capability | [Precise unsupported workflow] |
| Trigger | [How a user recognises the exception] |
| Responsible owner and cover | [Who accepts the request] |
| Permitted action | [What can proceed and under which authority] |
| Restricted action | [What the temporary route must not imply] |
| Evidence location | [Controlled record or approved reference] |
| Reconciliation | [How the result returns to CRM] |
| Review/retirement point | [When the arrangement is reassessed] |

The card is an inline artifact to adapt. It should not contain credentials or unrestricted copies of customer documents.

## Which failures should the rehearsal expose?

Test an unavailable owner, an incomplete request and an exception that the business chooses not to fulfil. A route that works only when one project expert is present is not a reliable release arrangement.

Check customer wording. An internal deferred status should not generate a promise that the capability will be delivered next month. A proposed enhancement and an approved commercial commitment differ.

Also test a request wrongly classified as an exception. The user needs a way to return it to the normal process without losing the original enquiry or creating another opportunity.

## What makes a temporary workaround bounded?

State who maintains it, which records it covers and how duplication is prevented. If an approved external worksheet is used, define its access and reconciliation rather than assuming a personal file will remain current.

Give unresolved cases a visible owner. “Outside scope” should not become an indefinite queue whose ageing no one reviews.

Do not widen the temporary route silently as more requests arrive. Repeated use may justify a new scope decision, but frequency alone does not establish implementation priority or a promised release date.

## How is the arrangement retired?

When the capability enters a later release, reconcile open exceptions and their evidence before stopping the temporary route. An implemented screen does not prove that pending customer work migrated correctly.

Verify a normal case and an outstanding exception through the new process. Preserve the earlier decision history so staff can explain which offer or promise applied at the time.

The route is ready when users recognise the boundary, the owner accepts the work and the customer receives an accurate current position. It does not guarantee later feature delivery or make every workaround acceptable.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
