---
layout: post
title: "CRM Payment Terms: Capture a Requested Exception"
date: 2027-02-17 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Customer Management", "Planning", "Data Quality", "Documents", "Team Communication", "Best Practices"]
hub: sales
description: "Handle requested payment terms in CRM without changing approved defaults. Link the finance decision to the proposal revision and permitted next action."
faqs:
  - q: "Does a customer asking for longer terms change the account default?"
    a: "No. Record the request separately and follow the authorised review. An exception for one offer need not change terms for every future transaction."
  - q: "Can a salesperson promise terms while approval is pending?"
    a: "Only within the authority and communication policy the organisation has granted. Pending review should remain explicit rather than appearing as agreed terms."
  - q: "Does a payment-terms field prove the exception was approved?"
    a: "No. A stored value does not by itself show who authorised it, for which scope or whether the customer-facing document used the intended revision."
---

**Short answer:** Record requested payment terms as a request until the authorised decision is available. Connect any approved exception to its customer, transaction scope and proposal revision, then verify the terms actually sent. Changing the account's default to make one quotation convenient can unintentionally change later business.

## Which terms are being discussed?

A buyer asks for a longer period on a large first order. The contact record shows the ordinary default, an email contains the requested exception and the latest quotation may show a third value. The immediate task is to separate these facts before anyone promises an answer.

Use clear labels: current approved default, customer request, pending review and authorised exception. Avoid a single editable field labelled “agreed terms” when staff use it for all four meanings.

This article concerns the commercial handoff. It does not recommend payment periods, determine credit suitability or replace finance and legal review of contract wording.

## What does the native field establish?

Odoo's [Contacts documentation](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) describes payment terms in the Sales section when the relevant applications are installed. That documents a setting, not an approval history or a rule that every requested exception is permitted.

Verify how the actual sales document obtains and displays terms. The proposed request register below is an operating artifact; no built-in CRM exception workflow or automatic expiry control is assumed.

## Fictional example: one order, three interpretations

A fictional laboratory supplier ordinarily uses terms labelled T-A. A buyer requests T-B for a particular equipment proposal. Finance approves T-B only for that proposal, subject to a stated prerequisite. The salesperson updates the whole account to T-B and later issues an unrelated consumables quote using the changed default.

| Evidence | Correct interpretation | Unsafe interpretation |
| --- | --- | --- |
| Buyer email requests T-B | A request needs a decision | Buyer has established new terms |
| Finance approves named equipment offer | Exception has bounded scope | All group purchases use T-B |
| Prerequisite remains unresolved | Approval conditions need attention | Approval is unconditional |
| Account default now reads T-B | A configuration value changed | Every future use is authorised |

The correction is not simply another global edit. First establish which documents used the value and which customer communications need review. Then choose the authorised default and exception handling for future work.

## Copyable terms-request record

| Customer and debtor | Requested terms and source | Existing default | Proposal/version | Authorised decision and conditions | Valid scope | Document verified | Next action |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [References] | [Exact request/date] | [Approved basis] | [Specific revision] | [Role/evidence] | [Named transaction/time if applicable] | [Issued terms] | [Pending or permitted action] |

Keep the decision wording close to its conditions. “Approved” copied into an activity title can lose the limitation that made the decision acceptable. If a later scope revision changes the assumptions, send it back through the organisation's review rule rather than carrying the old label forward automatically.

## What if the proposal was already sent?

Preserve the issued revision and identify the discrepancy. Determine whether the buyer has acted on it and who can communicate a correction. Replacing a draft attachment does not prove the recipient received or understood the corrected terms.

The [contract amendment guide](/blog/2027/01/19/crm-contract-amendments-connect-changes-to-delivery-work/) addresses later commercial changes. Use the authorised amendment process when an existing agreement is involved; do not treat this CRM worksheet as advice on enforceability.

## How should the default be protected?

Define who may alter the customer-level setting and why. A one-off request should have a practical route that does not require users to misrepresent a permanent account policy. The implementation might use a supported document setting, a reviewed custom workflow or a controlled manual check, depending on the product.

Test the subsequent ordinary quotation as well as the exceptional one. That second document often exposes accidental leakage from a transaction-specific decision into the account default.

## What evidence closes the request?

The reviewer should see the buyer's request, the bounded authorised decision, the correct proposal revision and any unresolved prerequisite. The ordinary default should still have its intended meaning after the exception.

A rejected request should also have a clear customer response and next step. Silence in the approval queue is not the same as a finance decision, and a populated terms field is not evidence that the exception was handled responsibly.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
