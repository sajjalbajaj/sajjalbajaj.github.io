---
layout: post
title: "CRM Signing Exceptions: Handle Replaced or Absent Signers"
date: 2027-01-20 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Sign", "E-Signature", "Documents", "Sales Management", "Best Practices"]
hub: sales
description: "Resolve CRM signing exceptions when a signer changes or is absent. Verify replacement authority, request status and the correct document before continuing."
faqs:
  - q: "Does changing the recipient establish a valid replacement signer?"
    a: "No. The product operation and the business authority are different questions. Confirm who may sign and which scope they are authorised to accept before continuing."
  - q: "Does Odoo allow replacing a signer in every request?"
    a: "Its request-signatures documentation describes replacement where the Can delegate setting was enabled, and specific handling for email updates. Verify the actual request settings and state before relying on replacement."
  - q: "Should an old invitation simply be forwarded to the replacement?"
    a: "Use the supported, authorised process instead. Keep the intended signer and request identity clear, and verify the resulting state rather than treating a forwarded link as a controlled reassignment."
---

**Short answer:** When a signer is absent or replaced, confirm authority and the exact request state before changing recipients. Use the supported signing workflow and preserve the relationship to the correct document version. A successful invitation delivery does not establish that the replacement is authorised or that an earlier request can no longer create confusion.

## What kind of exception occurred?

A mistyped email address, a temporary absence and a change of authorised representative are different events. Correcting a contact route does not necessarily change the person. Replacing a person may need a different business approval.

Identify the intended signer, their role, the document revision and whether any part of the request has already been signed. Avoid treating all delays as a reason to create another invitation immediately.

The review should preserve the customer relationship while preventing contradictory or overlapping requests.

## What does the documented workflow permit?

Odoo's [request-signatures documentation](https://www.odoo.com/documentation/20.0/applications/productivity/sign/request_signatures.html) describes signer replacement when the Can delegate option was enabled, email-address updates and automatic sending to the new signer or address after saving. It also describes request status and cancellation for requests that are not fully signed.

These product rules need to be checked in the actual request. They do not establish the replacement person's legal or commercial authority, nor justify editing an already completed agreement as if it were an unsigned draft.

Use the supported process and appropriate business review rather than forwarding a signing link informally. This article does not determine signature validity under any jurisdiction.

## How can an absence produce conflicting requests?

In an illustrative case, the customer's nominated purchasing director is away. A salesperson sends another copy of the same document to a branch manager to keep the opportunity moving. The director's original request remains active, and the branch manager is not confirmed as authorised for the group-wide scope.

The problem is not solved by receiving either signature first. Establish the appropriate representative and request path, then reconcile outstanding invitations and document versions. A local operational contact may be able to coordinate the process without being the person who can accept the commercial commitment.

Do not assume the title “manager” is sufficient authority. Seek the relevant confirmation through the organisation's approved process.

## Which states need checking before continuing?

Use a controlled exception review:

| Item | Question to resolve |
| --- | --- |
| Document | Is this the intended current revision? |
| Existing signatures | What has already been completed, if anything? |
| Recipient | Is this an address correction or a different person? |
| Authority | What supports the replacement's role for this scope? |
| Request settings | Does the product permit the proposed operation? |
| Outstanding invitations | Which request should remain actionable? |

Keep the technical operation and business decision linked but distinct. The system may permit a change that still requires an authorisation decision.

## What happens after a correction?

Inspect the resulting recipient, request status and any automatic notification. Because a save can trigger sending in the documented workflow, complete the review before applying a change rather than treating it as an internal draft edit.

Verify how prior links and reminders behave in the actual system. Do not promise automatic revocation or complete suppression of old messages without testing the supported behaviour. Delivered emails may still exist even when the underlying request state changes.

Tell the relevant participants clearly which request applies, using the authorised communication process. Avoid making the customer decide between several apparently identical invitations.

## How should CRM completion be recorded?

Keep the signing exception visible until the intended request reaches the appropriate verified state. A recipient replacement is progress in resolving the exception, not proof that the agreement is completed.

Link the resulting document and completion evidence where the process requires it. Preserve the reason for replacement without unnecessarily distributing private identity information or authentication details.

If the request cannot be corrected within supported product rules, escalate for the appropriate new-request or amendment decision rather than bypassing the workflow.

## What evidence accepts exception handling?

Test an address typo, an absent signer, an unauthorised proposed replacement and a partly signed request in an approved environment. Confirm which operations are permitted and which business approvals are required.

The result should explain who is expected to sign, which document applies and what happened to prior requests. It does not certify legal enforceability or make signer authority an automatic consequence of changing a CRM contact.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
