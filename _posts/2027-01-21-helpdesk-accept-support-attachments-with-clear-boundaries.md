---
layout: post
title: "Helpdesk: Accept Attachments With Clear Boundaries"
date: 2027-01-21 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Website, Security, Privacy, Documents, Customer Support, Quality, Best Practices]
hub: services
description: "Make uploads clear about accepted files, failures and access. Verify the attachment reaches the right case and authorised owner without silent loss."
faqs:
  - q: "Does a filename appearing in the form prove the file reached the ticket?"
    a: "No. Verify the submission outcome and authorised retrieval from the resulting case. Local selection, upload and record attachment are different observations."
  - q: "Is checking a file extension sufficient upload security?"
    a: "No. OWASP recommends layered controls; filenames and supplied content types alone do not establish that a file is safe or appropriately accessible."
  - q: "Does this mean every Odoo Helpdesk form provides the same upload controls?"
    a: "No. Verify the actual form, storage and security implementation. Do not infer size limits, scanning or access guarantees from a general form feature."
---

**Short answer:** Tell customers what evidence to upload, which files are accepted and what happens when upload fails. Verify that an accepted attachment reaches the intended case and can be retrieved only through the approved audience. Review security and information handling separately from form appearance. A selected filename or successful ticket submission does not by itself prove that every file arrived safely and usefully.

## Why does support ask for a file the customer already submitted?

A customer selects several images, completes the form and receives a general confirmation. One upload exceeded a limit or failed during transmission, but the confirmation did not explain which items were accepted.

The agent sees the ticket without the expected evidence and asks for it again. The customer reasonably believes the team lost or ignored their submission.

An upload journey needs an understandable outcome for both the request and its evidence. Silent partial success is difficult to support.

## What should the customer be asked to provide?

Describe the minimum relevant evidence and how to avoid including unnecessary private details. A focused screenshot or item image can be more useful than a full document bundle.

State accepted formats and practical limits according to the actual implementation. Do not publish an attractive limit that the server or connected storage cannot support.

Provide an approved alternative when a legitimate file cannot be submitted. That route should preserve the case reference without encouraging customers to post sensitive material publicly.

## Which technical boundaries require review?

OWASP's [file-upload guidance](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html) describes layered validation, size limits, permissions and storage considerations. It warns against treating the supplied content type or extension as sufficient validation.

Those are security-review requirements, not proof that a particular Helpdesk form already implements them. The responsible technical owner must verify the actual selected controls.

Odoo's [Helpdesk form reference](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/receiving_tickets.html) describes configurable website intake. Confirm any file-upload path and its storage behaviour separately rather than assuming generic form settings establish scanning or access protection.

## Which outcome states should the design distinguish?

| Outcome | What the user and support owner should understand |
| --- | --- |
| File selected locally | The customer has chosen it, not necessarily submitted it |
| Upload accepted | The implementation reports acceptance under its rules |
| Upload rejected | The reason and permitted next route are clear |
| Partial failure | Which items arrived and which still need action |
| Case attached | The file is associated with the intended record |
| Retrieval verified | The authorised owner can access the expected evidence |

Use the states supported by the actual product. Do not invent guarantees that the interface does not provide.

## How does an illustrative multi-file report get checked?

Consider a fictional supplier whose customer reports damage and selects three photographs. The proposed acceptance walkthrough includes one permitted image, one file exceeding the configured limit and another permitted image.

Reviewers check whether the form makes the mixed outcome clear, whether a ticket is created and which files are actually associated with it. The receiving agent then opens the accepted items through an ordinary authorised role.

The customer should have a clear route to provide the missing evidence without assuming the rejected file arrived. No particular product result is claimed here; this is an illustrative walkthrough with harmless files.

## How should interrupted or repeated submissions behave?

Review the actual recovery path after a connection interruption. The customer needs to know whether to retry and how to identify an existing request.

Do not infer that a lost confirmation means no ticket or file was created. Repeating the entire form can produce duplicate cases or copies unless the implementation prevents or manages that outcome.

Provide support staff with enough reference context to reconcile uncertain submissions. A general instruction to “send everything again” can spread unnecessary sensitive data.

## What should retrieval permissions cover?

Check the case audience, file links, downloads and any connected storage. A file that is absent from public navigation can still have a broadly usable retrieval address.

Use authorised roles and a relevant denied role to verify the intended boundary. Do not test with real private documents or distribute test links beyond the approved audience.

A customer and an agent may use different retrieval routes. Each needs review; one successful administrator download does not establish appropriate external visibility.

## How can attachments remain useful for diagnosis?

Keep the relationship to the reported issue and an appropriate description. A filename such as “image1” may be insufficient when several items or transactions are involved.

Preserve relevant source context without treating customer-provided metadata as verified business authority. An image can support an observation while leaving ownership, timing or entitlement unproven.

If the evidence is incomplete or unclear, ask a focused follow-up rather than requesting an entire device backup or unrelated document set.

## What should happen when unsuitable material arrives?

Use the approved security and privacy process for potentially harmful or unnecessarily sensitive files. Do not ask agents to open suspicious content merely because the upload succeeded.

Define who handles rejected, quarantined or restricted files if those controls exist. Their absence from an agent's screen should not silently leave the case without an owner.

For later copies and removal scope, see [redacting sensitive ticket data](/blog/2027/01/08/helpdesk-redact-sensitive-data-without-hiding-the-case/).

## What evidence supports accepting the upload journey?

Retain the configured limits, harmless scenarios, observed outcomes and retrieval checks. Review partial failures and repeated evidence requests after launch.

The goal is usable, appropriately handled evidence attached to the right work. A count of uploaded files does not establish that customers or agents understood what happened.

*OWASP and Odoo 20 references reviewed on 13 December 2026. No file was uploaded, scanned or shared during this article's preparation.*

For help reviewing support intake and evidence flows, see [consulting services](/services/).
