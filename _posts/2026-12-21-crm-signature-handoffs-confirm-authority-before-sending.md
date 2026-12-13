---
layout: post
title: "CRM Signature Handoffs: Confirm Authority Before Sending"
date: 2026-12-21 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales", "Sign", "E-Signature", "Documents", "Document Management", "Best Practices", "Customer Management"]
hub: sales
description: "Check the document, intended signer and authority before a CRM signature request. Handle substitutes and changed scope beyond a simple completion status."
faqs:
  - q: "Does a successful signature request prove the signer had business authority?"
    a: "No. The application records its supported signing process. The organisation must separately establish the appropriate person and authority route for the agreement."
  - q: "What should happen when the named signer is replaced?"
    a: "Review the business instruction and supported reassignment process. Preserve the reason and verify that the correct document and recipient remain connected."
  - q: "Should a changed agreement use an old completed request?"
    a: "Do not assume the old completion covers revised content. Have the responsible reviewer determine the required new approval or signature process for the change."
---

**Short answer:** Before sending a CRM agreement for signature, verify the intended document, the recipient's role and the business authority route. Keep signer substitution and scope changes as explicit decisions. A completed electronic request is evidence of the configured signing process, not a substitute for establishing that the right agreement went to the right person.

## What should be established before pressing send?

Confirm the approved document revision and the intended parties. Identify which person is expected to sign, which role they fulfil and who in the business resolved any uncertainty about authority. Keep the evidence proportionate to the actual agreement and organisational process.

This is operating guidance for the signature handoff. It does not interpret electronic-signature law or certify legal enforceability. Those questions depend on the agreement and applicable requirements and need the appropriate professional review.

The [Odoo 20 Sign overview](https://www.odoo.com/documentation/20.0/applications/productivity/sign.html) describes preparing documents for signers and sending signature requests. Verify the installed authentication and delegation options before promising a specific control. A feature being available does not prove that it was configured or applied to the request in question.

## Which errors are easy to miss?

An account contact may coordinate the negotiation without being the intended signatory. A shared email address may reach several employees. A salesperson may reuse an earlier draft because its filename resembles the approved version.

| Check | Evidence to compare | Failure avoided |
| --- | --- | --- |
| Document identity | Approved pack and request content | The wrong draft is signed |
| Recipient identity | Business instruction and actual destination | A familiar contact receives another person's request |
| Role | Required signing responsibility | Coordination is mistaken for authority |
| Completion path | Supported authentication and event record | A status is interpreted beyond what was recorded |

Keep these questions separate. Strong authentication of the wrong recipient does not establish the intended commercial approval. An authorised recipient signing the wrong document does not correct the document error.

## How should a substitute signer be handled?

Ask why the original person is unavailable and who has approved the alternative route. Use the supported application mechanism only after the business decision is clear. Record the change so the final evidence explains why the recipient differs from the initial instructions.

Do not solve the issue by sharing another person's login or forwarding a request without understanding the effect. The actual product behaviour and organisational rules should determine how identity and completion remain attributable.

Where the business cannot establish the appropriate recipient, hold the request for an accountable decision. The customer's wish to finish quickly does not remove the need to send the correct agreement through the agreed route.

## What does an illustrative scenario show?

A supplier prepares a service agreement for a customer's finance director. The purchasing coordinator asks that it be sent to a shared mailbox because the director is travelling. The salesperson recognises the company name and is ready to comply.

A controlled handoff first resolves whether the shared route is appropriate and whether a substitute signer has been authorised. The request then uses the reviewed destination and preserves the reason. Acceptance fails if the team can show only that somebody at the shared address completed a request.

Contrast a spelling correction to the same verified signer's email address. That may require a simpler correction route, but it still needs a check that the destination is accurate. The process should handle routine mistakes without pretending they are all changes of authority.

## How should revised scope be treated?

Connect the signature request to the approved commercial pack. If scope, price or a material condition changes afterwards, assign the review of what must be approved or signed again. Do not imply that a previously completed request automatically applies to a later document.

Keep the original completion evidence with its original content. Replacing an attached file silently can make an otherwise valid event record misleading. The existing [Sign completion guide](/blog/2026/11/21/odoo-sign-completion-evidence/) covers retaining the signed result; this guide covers the decision before and around dispatch.

## What should an acceptance walkthrough include?

Use an approved test environment or designated test recipients. Walk through a correct request, wrong recipient, substitute signer and changed document. Ask a reviewer to identify the intended content and explain the supported evidence for each result.

Check the handoff back into CRM or delivery separately. A completed request may need a further business review before work begins. Confirm what the integration changes and what remains a human responsibility rather than treating completion as permission for every downstream action.

For the document set itself, use [contract-pack review](/blog/2026/12/21/crm-contract-packs-find-missing-commercial-obligations/). A dependable signing process keeps document identity, person, authority and subsequent action connected without confusing them.

*Source review: 12 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
