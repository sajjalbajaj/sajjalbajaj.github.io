---
layout: post
title: "HRMS Documents: Verify the Right Person Signed"
date: 2026-12-22 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Documents, Sign, E-Signature, Employees, Privacy, Best Practices]
hub: hr
description: "Review HRMS signature requests through document identity, recipient and completion evidence. Keep a signed file linked to the version actually received."
faqs:
  - q: "Does a signed file prove it belongs to the current employee process?"
    a: "No. Confirm the document version, intended recipient and record association. A completed signature on an earlier or unrelated document may not satisfy the current requirement."
  - q: "Can a signature workflow establish legal validity everywhere?"
    a: "No universal conclusion should be drawn from a product status. Appropriate advisers must assess the document, jurisdiction, authentication and applicable requirements."
  - q: "Should a later document overwrite the previously signed copy?"
    a: "Do not silently replace the evidence of what was signed. Preserve the original context and use an explicit correction or superseding-document process."
---

**Short answer:** Verify a signature against the intended person, the exact document and the HR action it supports. A completed status is useful evidence of the configured workflow, but the reviewer still needs to know what was sent and where the result belongs. Preserve the signed version and distinguish a correction from the original completion.

## What failure can occur despite a completed request?

Consider an illustrative onboarding process in which HR prepares two versions of a document. The employee signs the first. A revised copy is later uploaded to the personnel folder, and the checklist continues to show the document as signed.

The record now suggests that the latest wording was accepted, although the signature relates to an earlier version. The file exists and the request completed, but their relationship to the current requirement is unclear.

This article concerns operational evidence and document control. It does not determine employment terms, signature enforceability or jurisdictional compliance. Those questions require an assessment of the actual document and applicable circumstances.

## Which identities need to remain connected?

Keep the relevant references together:

| Identity | What must be clear |
| --- | --- |
| Employee or participant | The person whose process requires the document |
| Document | The exact content and version sent for review |
| Signature request | The workflow that invited the intended signer |
| Signer evidence | The authentication and completion evidence actually available |
| Business requirement | The onboarding, change or other action the completion is meant to support |
| Superseding action | Whether a later document changes the earlier requirement |

Do not rely only on a filename. Files can be renamed, copied or uploaded again. The design needs a supported way to identify the signed content and its relationship to the issued request.

## What do Odoo document tools provide?

Odoo's [Sign documentation](https://www.odoo.com/documentation/20.0/applications/productivity/sign.html) describes preparing and sending documents for electronic signature. Its [Documents documentation](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) describes storing and managing files. Validate the connection between these components in the actual HR workflow.

Do not infer the level of identity assurance from the presence of a signature image. Review the authentication configured for the request and the evidence retained. A product capability description does not establish that the organisation selected an appropriate method for this document.

Where someone signs on behalf of another person or organisation, establish the relevant authority through the approved process. A technical ability to delegate a request is not itself a determination that the substitute has the required business or legal authority.

## How should the illustrative version problem be handled?

The reviewer identifies the first signed document and the later revision. They establish which requirement is current and whether the revision needs a new review or signature. The earlier signed copy remains available as evidence of that earlier event.

If the change is material under the approved process, create the appropriate new request rather than changing the document associated with the earlier completion. If no new signature is required, preserve the authorised decision explaining why. The application should not make that substantive judgement silently.

Notify the employee through the agreed route when the process requires further action. A replacement document placed in a folder does not establish that the person received it, understood the change or was asked to respond.

## What should happen when the recipient is wrong?

Stop the workflow through the supported process and involve the appropriate owner. Establish what was sent, to whom and whether the content was accessed or completed according to the evidence available. Do not treat cancelling a request as proof that a recipient never saw the material.

Correct the source of the recipient error before resending. An employee mapping problem, a reused address and a manual selection error need different remedies. Repeating the same request without checking the source can expose the document again.

Keep the incident review proportionate and restricted. The people fixing a routing problem may need references and event details without receiving a complete copy of the personnel document.

## Which acceptance scenarios are useful?

Test a normal signature request, an outdated template, a revised document, an incorrect recipient and a request still incomplete when the HR process reaches a decision point. Use fictional records and controlled addresses.

Ask the reviewer to find the exact signed version, identify the intended person and explain whether the current requirement is satisfied. A checklist that simply counts attached files would not answer those questions.

Include retrieval after completion. The appropriate HR user should be able to access the evidence, while an unrelated user should remain outside the intended scope. Archive location and ordinary permissions matter as much as the initial sending screen.

## How should the final record be described?

State what the workflow evidence supports and preserve its limits. If the process confirms only that a particular account completed a particular request, avoid broad claims about identity or agreement that the evidence cannot establish.

For the wording and variable problem before a document is sent, use [HRMS template control](/blog/2026/12/19/hrms-templates-keep-published-wording-traceable/). For who should retrieve the resulting record, read [HRMS access reviews](/blog/2026/12/19/hrms-access-reviews-test-what-each-role-can-do/).

*Official Odoo 20 Sign and Documents sources reviewed on 12 December 2026. The signing and revision scenarios are illustrative; no document was sent, signed or assessed for legal validity.*

For help defining the evidence required at a document handover, see [Odoo consulting services](/services/odoo-consulting/).
