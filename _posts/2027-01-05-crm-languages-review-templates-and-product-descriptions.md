---
layout: post
title: "CRM Languages: Review Templates and Product Descriptions"
date: 2027-01-05 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Email", "Customer Management", "Products", "Data Quality", "Best Practices"]
hub: sales
description: "Review CRM messages in the recipient language, including product text and links. Catch mixed language output and missing translations before contact."
faqs:
  - q: "Does changing a CRM interface language translate every customer document?"
    a: "No. The interface, customer language, template content, product descriptions and attached documents can have separate settings or translation coverage. Review the actual recipient output."
  - q: "Should missing translations silently fall back to another language?"
    a: "Choose an explicit fallback suited to the communication. For material product or commercial information, an authorised review may be more appropriate than silently sending incomplete or mixed-language content."
  - q: "Does translated text prove that a commercial term is appropriate locally?"
    a: "No. Language review and review of product suitability, commercial terms or jurisdictional requirements are different tasks. Involve the responsible specialist where those details matter."
---

**Short answer:** Review the complete customer message in the intended recipient language, including variable content, product descriptions, links and attachments. Keep the interface language separate from communication preferences. A translated greeting does not establish that the offer, follow up and linked documents are understandable or consistent.

## Which language is the team actually choosing?

A salesperson works in English, manages a French-speaking contact and sends a quotation for products with English-only descriptions. The message begins in French but the offer and portal instructions revert to English. The system has produced text without delivering a coherent customer communication.

Define the relevant language at the appropriate level. A company can have contacts with different preferences, while a particular procurement process may require a designated document language. Do not assume that a country, website visit or salesperson's interface establishes the recipient's preference.

Where several contacts receive the same commercial document, decide how the business will meet their needs without producing contradictory versions. The language choice should not change the agreed product identity, quantity or commercial scope.

## What can template translations establish?

Odoo's [email template guidance](https://www.odoo.com/documentation/20.0/applications/general/companies/email_template.html) documents translations for installed languages and warns that incorrect translation edits can break a template. This supports reviewing template output carefully. It does not establish that custom product text, attachments and every linked page have complete translations.

Separate the parts of the output:

| Component | Review question |
| --- | --- |
| Static template wording | Is the intended language version available and current? |
| Customer-specific values | Are names and free text preserved appropriately? |
| Product description | Does it express the same product and limitation? |
| Dates and amounts | Are their meaning, units and currency unambiguous? |
| Links and attachments | Does the destination match the communication context? |

A preview using a convenient internal contact may miss the problem. Use the actual type of customer record and language combination, with fictional test data rather than private customer material.

## How does a product description create a commercial mismatch?

Consider an illustrative supplier offering an indoor-only device. The source description includes the operating limitation. An older translated description calls it a general monitoring device and omits the indoor condition. The email is fluent and the product code matches, but the customer receives a materially incomplete description.

The corrective action is to reconcile the translated content against the controlled source revision. Rephrasing the greeting or installing another interface language will not repair the missing condition. Identify which descriptions need review when the source product information changes.

For identifiers, separate translatable descriptions from stable codes. Translating a product name should not create another product identity in an integration or make the customer unable to reference the item later.

## What should happen when a translation is missing?

Decide which content can use an agreed fallback and which requires review before release. A minor internal label is different from a product limitation, price qualification or acceptance condition.

Make gaps visible to the sender. Silent fallback can be acceptable in some contexts, but it should not lead staff to believe the message has been fully reviewed. Avoid filling required fields with invented translations simply to allow a workflow to continue.

An AI translation can assist a qualified reviewer, but fluent output is not evidence of preserved technical meaning. Check negation, units, conditions and product terminology particularly carefully. This article does not claim a native automated translation review engine.

## How are versions kept consistent?

Assign a source owner for reusable product and template text. When a material phrase changes, identify the affected language versions and the communications that depend on them. A translated template copied months earlier may not inherit later corrections.

Preserve the version actually sent where the business needs to reconstruct the offer. Reviewing today's template does not necessarily explain yesterday's customer message. For the same reason, record deliberate corrections instead of silently treating every historical communication as if it contained the latest wording.

## What acceptance evidence is useful?

Inspect a complete message in each supported customer language, including one missing description, one changed product limitation and a contact whose language differs from the company default. Follow the links and open the attachments as the intended recipient.

Ask an appropriate language reviewer to confirm meaning, not merely spelling. The acceptance result should identify supported combinations and known fallbacks. It does not establish legal equivalence of translated terms or universal language coverage, which need their own review.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
