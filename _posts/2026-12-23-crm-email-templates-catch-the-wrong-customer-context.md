---
layout: post
title: "CRM Email Templates: Catch the Wrong Customer Context"
date: 2026-12-23 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Sales", "Customer Management", "Sales Management", "Best Practices", "ERP Implementation"]
hub: sales
description: "Test CRM email templates against record contexts before sending. Catch wrong recipients, stale values and misleading links without relying on one preview."
faqs:
  - q: "Does a template preview prove every customer will receive correct content?"
    a: "No. Test the relevant record types and exceptions, including missing fields, changed scope and multiple customer contacts. One well populated example does not cover the full audience."
  - q: "Should missing values be replaced with reassuring default claims?"
    a: "No. Use an honest omission, a review requirement or another agreed treatment. Do not invent a delivery date, approval or customer fact to make the message look complete."
  - q: "What should a template change review cover?"
    a: "Review recipient selection, record context, dynamic values, links, attachments and the resulting customer promise, not only visual formatting."
---

**Short answer:** Validate a CRM email template in the record contexts that will actually use it. Check the recipient, dynamic values, links and attachments as well as the wording. A polished preview can still send another customer's details or turn an empty field into an unsupported promise.

## Why does personalisation fail despite correct wording?

A template might be accurate for one opportunity but used from another model or a record with several customer relationships. A field can contain an old estimate, an empty value or information about the company rather than the individual being addressed.

The risk increases when users treat the template name as proof that all its assumptions apply. “Proposal follow up” may be suitable after an offer was sent, but misleading while the quotation is still awaiting internal approval.

Odoo 20's [email-template documentation](https://www.odoo.com/documentation/20.0/applications/general/companies/email_template.html) describes dynamic placeholders and template editing. Verify the intended model and available fields in the installed configuration. A field reference being syntactically valid does not establish that its business meaning suits the message.

## What should the template contract define?

Write a short record of where the template is intended to run, what facts must exist and what it should tell the customer. Include which attachments and destination links belong to that context.

| Element | Question for review | Example failure |
| --- | --- | --- |
| Recipient | Which person or address should receive this communication? | An invoice contact receives a technical offer intended for another buyer |
| Value | Is the inserted fact current and appropriate? | A requested date appears as a confirmed commitment |
| Link | Can this recipient open the intended record? | A staff-only link is sent to the customer |
| Attachment | Is this the approved revision for this customer? | A remembered file belongs to an earlier deal |

Keep internal notes, costs and unapproved statements out of the public message. Review the actual outgoing result rather than relying only on the list of placeholders in the editor.

## What does an illustrative wrong-context case show?

A supplier prepares a template saying that the customer's revised quotation is attached. A salesperson runs it from an opportunity whose quotation is still under review and which has two customer contacts: a purchasing coordinator and a technical engineer.

The template may render without an error while sending the wrong implication to the wrong recipient. The acceptance test should therefore require the current offer status, the intended recipient and the correct attachment. The objective is a true and usable customer communication, not merely a successful send event.

Contrast an ordinary reminder that contains only a request to arrange a call. It may need fewer prerequisites. Avoid applying a complex approval process to every low-risk message when a simpler scoped template is sufficient.

## How should empty or stale values be handled?

Define a treatment for each material missing fact. A blank delivery field should not quietly become “delivery confirmed soon”. A missing contact name may be handled with an appropriate neutral salutation, while a missing approved quotation should prevent a message claiming that one has been issued.

Stale values need a review trigger. If scope changes after a template was prepared, check whether a saved draft or queued action retains the earlier content. Do not assume editing the source record updates every already prepared communication.

## What should a representative test set include?

Use one complete record, one with missing information, a record with multiple contacts and a changed or cancelled requirement. Send only through the approved test route, using designated recipients rather than real customers during configuration work.

Inspect the message from the recipient's perspective. Check links, the attachment's identity and whether the text makes a promise supported by the record. Then test the next reply route so the customer response remains associated with the intended work.

## Who should approve changes?

Assign a content owner for the message and a technical owner for its field references or logic. A developer may confirm correct rendering while a business reviewer identifies an inaccurate promise. Both checks matter for a material template.

Keep a short change note describing what was altered and which scenarios were checked. When a shared template changes, identify the teams or automation that use it so a local improvement does not create a different failure elsewhere.

## How should a failure be corrected?

Find the source of the wrong context before editing the wording repeatedly. It may be recipient selection, a model mismatch, stale data or an attachment workflow. Pause the affected automated route where appropriate under the organisation's release process, then prove the corrected scenario and a contrasting normal case.

For communication capture, read [CRM email sync scope](/blog/2026/12/22/crm-email-sync-define-what-must-reach-the-customer-record/). For the approved document itself, use [contract-pack review](/blog/2026/12/21/crm-contract-packs-find-missing-commercial-obligations/). Templates should communicate the current decision, not conceal that it is still unresolved.

*Source review: 12 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
