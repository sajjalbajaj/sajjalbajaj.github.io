---
layout: post
title: "CRM Option Changes: Identify Who Changed the Quantity"
date: 2027-02-14 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Customer Management", "Planning", "Data Quality", "Documents", "Team Communication", "Best Practices"]
hub: sales
description: "Check who changed optional CRM quantities before confirming scope. Separate internal edits, buyer selections and acceptance evidence in a review worksheet."
faqs:
  - q: "Does a nonzero optional quantity prove the customer selected it?"
    a: "Not by itself. The documented Odoo workflow allows permitted internal users as well as portal users to change optional quantities. Verify the actual evidence and applicable acceptance process."
  - q: "Does Odoo automatically retain every required selection audit detail?"
    a: "No such completeness is assumed here. Check the deployed history and supported evidence; if identity or revision cannot be established, record the gap."
  - q: "Should an uncertain option be removed automatically?"
    a: "No. Clarify the intended current selection through the appropriate owner before changing the offer. Neither inclusion nor exclusion should be invented merely to finish confirmation."
---

**Short answer:** Verify the source and applicable revision of an optional quantity before treating it as the customer's accepted choice. A nonzero line can reflect a buyer action, an internal proposal or a later correction. Preserve the distinction between current configuration and evidence of what the customer selected.

## Why is the visible quantity insufficient?

A salesperson can prepare a possible option before sending an offer. A customer can later select or decline it. Another employee may correct the document after discussion.

The final number describes the current record. It does not automatically identify the actor, intention or version that governed the customer's decision.

The existing [quote dependency guide](/blog/2027/01/19/crm-quote-dependencies-validate-optional-and-required-items/) assesses whether an item can genuinely be optional. This article examines who changed its selection and what evidence the business needs before confirming it.

## What does Odoo document?

Odoo's [optional products guidance](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/optional_products.html) describes optional sections with zero default quantity and states that both permitted portal users and employees can update quantities. A quantity of one or more includes the product in the quoted total.

That behaviour makes actor and revision context important. It does not establish a complete immutable audit of every selection or determine contractual acceptance.

Verify actual configuration, permissions and history in the deployment rather than promising evidence the system does not retain.

## Fictional selection conflict

The buyer selects one optional training session. An internal user later changes the quantity to two while drafting an alternative schedule. The quotation is then presented for confirmation.

| Evidence | Supported fact | Unsupported shortcut |
| --- | --- | --- |
| Earlier buyer selection | One session in the identified context | Buyer accepted every later revision |
| Current quantity two | The record now includes two | Customer must have selected two |
| Internal draft discussion | An alternative was considered | The customer approved the change |
| Clarification still open | Quantity needs an owned decision | Assume inclusion or remove silently |

The correct review identifies the intended current offer and obtains the appropriate evidence. The example is fictional and does not prescribe a legal interpretation of a portal action.

## Copyable option-change worksheet

| Option/reference | Earlier revision/quantity | Later quantity | Actor evidence | Business reason | Customer confirmation context | Current decision |
| --- | --- | --- | --- | --- | --- | --- |
| [Defined service] | [Supported baseline] | [Observed state] | [Known or unknown] | [Proposal/correction/selection] | [Relevant evidence or gap] | [Owned resolution] |

Add the document actually sent or presented to the buyer. An internal screenshot of today's state is not necessarily evidence of the earlier offer.

Keep private identity information restricted and use safe references in the review record.

## What if the actor is unknown?

State that limit and ask what evidence can legitimately resolve the selection. It may be a reviewed customer communication or another supported record, rather than a reconstructed guess about who last opened the screen.

Do not populate a customer-approved flag merely because the quantity is nonzero. A stronger label requires stronger evidence.

Where the available history is inadequate for the business requirement, design and test a supported future process. A new control should not be presented as recovered evidence for earlier selections.

## How should another revision be handled?

Explain the changed option and its effect on total scope. Preserve the relevant selection and accepted revision rather than letting several live copies imply different choices.

An option quantity change can affect dependencies, timing or required approvals. Reconcile those through the appropriate process; a numerically correct total is only one part of the review.

If work is already scheduled, check the authorised operational adjustment before treating a changed quote as an instruction to perform more or less service.

## What evidence accepts the workflow?

Use a customer selection, internal proposed change, correction and unknown actor. Verify whether ordinary users can distinguish them and identify what remains to be confirmed.

The useful result is a supported current scope with visible selection evidence. It does not guarantee native audit completeness or convert every interface edit into customer acceptance.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
