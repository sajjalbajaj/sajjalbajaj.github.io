---
layout: post
title: "CRM Proposal Access: Test Buyer File Permissions"
date: 2027-02-07 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Documents", "Security", "Customer Management", "Sales Management", "Best Practices"]
hub: sales
description: "Test proposal file links as the external buyer. Check folder, document and expiry so an accessible email does not hide an unreadable specification."
faqs:
  - q: "Does sending a proposal link prove the buyer can read every referenced file?"
    a: "No. Folder and file permissions, expiry and recipient context can differ. Test the intended external access route using approved fictional accounts."
  - q: "Should a blocked specification be fixed by sharing the whole sales folder?"
    a: "Not automatically. Provide the required approved material through an appropriately limited route; the broader folder may contain unrelated customers or internal negotiation files."
  - q: "Does link access prove the customer read and accepted the contents?"
    a: "No. Successful retrieval, actual understanding and commercial acceptance are separate outcomes. Preserve the evidence appropriate to the decision."
---

**Short answer:** Test proposal access through the intended external recipient route, including every required linked file. An email arriving or a folder opening does not prove that the buyer can retrieve a restricted specification inside it. Correct the narrow access problem without exposing unrelated sales material or treating retrieval as acceptance.

## What can the customer open right now?

A salesperson sends a quotation and links a technical specification stored in the document system. The salesperson can open everything while signed in internally. The buyer can read the quotation but receives a permission error for the specification.

A resend of the same email may not help. The team needs to distinguish delivery failure, wrong link, wrong recipient identity, expired permission and a deliberately restricted file.

The earlier [commercial-pack guide](/blog/2026/12/21/crm-contract-packs-find-missing-commercial-obligations/) establishes which documents belong together. This article tests whether the external buyer can actually retrieve the approved items through the proposed sharing route.

## What does the documented sharing model support?

Odoo's [Documents sharing guidance](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) describes file and folder access, Viewer or Editor roles, external link configuration and permission expiry. It notes that a shared folder can exclude files whose access remains restricted.

That makes a folder-only demonstration insufficient. Verify the actual recipient context and each necessary item. A link copied from an internal address bar should not be assumed equivalent to the configured sharing route.

This guide does not recommend public unrestricted sharing. The approved audience and material should determine the configuration.

## Worked example: a readable offer and blocked appendix

A fictional equipment proposal includes a quotation, specification and internal commercial review. Only the first two should reach the buyer.

| Item | Internal salesperson | Intended external buyer | Required result |
| --- | --- | --- | --- |
| Quotation | Opens | Opens | Buyer can retrieve the current offer |
| Specification | Opens | Permission error | Investigate and provide the approved specification |
| Internal review | Opens | Not available | Restriction remains intact |
| Shared folder | Opens | Opens | Does not imply every file is available |

The correct fix is not necessarily broadening folder access. It might be a narrow file permission, an approved external copy or another supported route. The choice depends on the product configuration and the information policy.

The test must also verify that the internal review stays unavailable. A successful positive case alone does not establish an appropriate boundary.

## Copyable external-access test pack

Use fictional material and designated test identities:

| Test ID | Recipient/context | Exact file or link | Expected result | Observed result | Decision |
| --- | --- | --- | --- | --- | --- |
| P 1 | Intended buyer route | Current quotation | Read permitted | [Complete] | [Accept or investigate] |
| P 2 | Intended buyer route | Required appendix | Read permitted | [Complete] | [Accept or investigate] |
| N 1 | Unauthorised test identity | Restricted negotiation file | Access not granted | [Complete] | [Accept or investigate] |
| E 1 | Intended route after planned expiry | Relevant shared item | Defined expiry behaviour | [Complete] | [Accept or investigate] |

Include whether the access is identity-based, link-based or another supported mode. Do not enter real customer credentials into a worksheet or ask another user to share a personal password.

## Which competing causes should be separated?

A wrong URL needs a corrected link. A permission mismatch needs an approved access decision. An outdated file needs a document-version correction. An expired invitation may need a newly reviewed access period.

A recipient using a different account can produce another result, depending on the sharing design. Establish the intended identity without using an inconvenient login issue as a reason to remove every restriction.

Where the buyer needs several people to review the offer, identify the authorised audience and supported sharing method. Do not assume forwarding the link safely grants every colleague the same rights.

## What happens when the document changes?

Confirm whether the shared route presents the new approved version, a frozen copy or the originally sent file. The relevant behaviour must be verified in the actual implementation.

Changing access does not establish which version the buyer previously saw. Preserve the evidence required for the commercial process separately from the current retrieval test.

If an update materially changes the offer, use the appropriate communication and revision process. A silent document replacement is not a substitute for an agreed commercial change.

## How should failures be owned?

Give the receiving issue a specific owner and response. The salesperson can coordinate the customer conversation while an authorised document administrator assesses configuration. Avoid repeated generic reminders asking the customer to review something they cannot open.

Record the resolved file and access route without copying private documents into a broad support task. A safe reference can be enough to explain the fix.

## What demonstrates readiness?

An intended recipient can retrieve the approved quotation and appendix, an unintended audience remains restricted and expiry behaves as specified. Record the tested context and any remaining limitations.

This establishes a practical retrieval result, not proof of reading, understanding or acceptance. It does not guarantee protection of already downloaded copies or certify every external access path in the document system.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
