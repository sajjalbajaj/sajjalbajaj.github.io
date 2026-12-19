---
layout: post
title: "Helpdesk Portal Feedback: Give Unresolved Readers a Route"
date: 2027-02-27 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Knowledge, Website, Customer Support, Customer Service, Quality, Services, Best Practices]
hub: services
description: "Give readers a clear support route when an article cannot answer their question. Separate content feedback from assistance and test the handover."
faqs:
  - q: "Should a negative article rating automatically create a support case?"
    a: "Not unless the service clearly explains that behaviour and has an appropriate basis for the information used. A rating can express an editorial concern without requesting personal assistance."
  - q: "Does an acknowledgement prove an agent owns the customer's issue?"
    a: "No. It can confirm receipt without establishing assignment or action. Test the destination queue and ownership separately from the message shown to the reader."
  - q: "Which article context should accompany an assistance request?"
    a: "Include the approved article reference and relevant task context where supported. Do not silently send private queries, credentials or unrelated browsing information to the support team."
---

**Short answer:** Give a reader who remains unresolved an explicit way to ask for assistance. Keep that request distinguishable from an article rating or editorial correction. Carry appropriate context into the support process, explain what was received and verify that the request reaches an owned queue. The reader should understand whether they have commented on a page or actually asked someone to help.

## Where does a simple feedback control fall short?

A customer reads an instruction that does not match their product. They choose “not helpful” and leave a comment explaining the mismatch. The page thanks them, but nobody responsible for customer assistance receives a request.

The content team may legitimately review the comment later. The customer may meanwhile expect a response that the service never promised clearly. The problem is ambiguity between improving an article and helping the person now.

This guide designs that assistance handover. It does not describe the editor's separate process for prioritising article corrections, and it does not assume every negative rating should become a ticket.

## Which choices should the reader understand?

Explain the effect of the available actions in ordinary language. A content-feedback option can collect a useful observation without promising personal service. A request-for-help option should state what information is needed, what happens next and how the reader can recognise receipt.

Avoid a single button whose meaning changes invisibly by page or login state. If a signed-out reader cannot submit the same request, provide a supported alternative rather than leaving the thank-you screen to imply otherwise.

Do not make detailed criticism a prerequisite for obtaining help. Someone who cannot understand the instruction may also be unable to classify its editorial defect accurately.

## How does the fictional product mismatch work?

In this proposed example, the article covers a current product interface, while the reader has an older supported model. They need assistance finding the right procedure. The page offers separate routes for reporting a content issue and requesting help.

| Reader action | Intended destination | What the service should establish |
| --- | --- | --- |
| Rates the article | Content feedback record | Rating received; no personal response implied |
| Reports incorrect wording | Knowledge editor's work queue | Editorial observation and relevant article version retained |
| Requests help with their task | Customer assistance queue | Request received, appropriate context captured and ownership established |
| Already has an open case | Supported existing-case route | Continuity without unnecessarily starting another investigation |

These are design requirements for a rehearsal, not verified capabilities of any named platform. The actual product may combine some records while still needing to explain their different purposes.

## What context makes the handover useful?

Preserve an approved article identifier, the relevant version where available and the customer's own description of the task. Ask only for information necessary to route or investigate the request appropriately.

Avoid transferring an entire browsing history or a sensitive search string merely because it is technically available. The integration owner must review what is passed, who receives it and how the customer is informed.

If the article is restricted, its title or excerpt may also need a restricted destination. The [search-output review](/blog/2027/02/25/helpdesk-search-keep-restricted-titles-out-of-results/) explains why an apparently small snippet can still disclose information.

## How should completion of the request be measured?

Define the supported start and end of the assistance submission separately from the eventual support outcome. A customer can successfully submit a request while the underlying problem remains unresolved.

The GOV.UK Service Manual's [completion-rate guidance](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate) distinguishes a completed submission from a successful application outcome and calls for defined transaction boundaries. Here, the useful distinction is between receiving a help request and solving its subject.

A page view, negative rating, submitted request, assigned case and resolved issue are different events. Naming each accurately makes the service and its reporting easier to understand.

## Which rehearsal sheet can the team use?

| Scenario | Expected evidence | Observed result |
| --- | --- | --- |
| Content rating without assistance request | Editorial record; no unintended case promise | ______ |
| Signed-in customer asks for help | Receipt and correct destination with permitted context | ______ |
| Signed-out reader needs assistance | Clear supported route without a circular login requirement | ______ |
| Request transmission fails | Honest message and usable recovery path | ______ |
| Customer already has an open case | Appropriate continuity route | ______ |
| Destination queue cannot take ownership | Visible exception and accountable recovery owner | ______ |

Use fictional details and an authorised environment. Check the received record rather than stopping when the page displays a success message. A local confirmation can be misleading if the downstream handover did not succeed.

## What should happen after an unresolved request arrives?

The assistance owner should handle the customer's issue through the normal process. A separate, safe reference can inform the article owner that the guidance did not cover this circumstance.

Do not require the customer to wait for a publishing cycle before receiving assistance. Equally, do not mark the article repaired because the individual case was resolved through an exceptional manual route.

The handover is ready when a reader can understand the choice they made and the service can demonstrate what it received, where the request went and who handles an exception. That provides a practical bridge from an unhelpful answer to accountable support.

*Official service-measurement guidance reviewed on 19 December 2026. Journeys and records are fictional; no live form, message or customer case was created.*
