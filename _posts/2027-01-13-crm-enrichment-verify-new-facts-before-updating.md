---
layout: post
title: "AI CRM Enrichment: Verify New Facts Before Updating"
date: 2027-01-13 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "AI", "Data Quality", "Customer Management", "Lead Management", "Best Practices"]
hub: sales
description: "Verify AI enriched CRM facts before updating CRM records. Keep source, age and identity clear so suggested company data does not overwrite known facts."
faqs:
  - q: "Should AI enrichment overwrite verified customer data automatically?"
    a: "Not by default. Compare the proposed fact with its source, age, identity match and intended use. Material conflicts need an accountable review rather than a silent replacement."
  - q: "Is Odoo lead enrichment the same as an AI fact-checking service?"
    a: "No. Odoo documents an IAP business-information service based on the lead's email domain. That does not establish a generative AI verification engine or guarantee that every returned company fact is current."
  - q: "Does company enrichment identify a person's buying authority?"
    a: "Not by itself. General company information and a person's current role in a particular purchase are different facts. Confirm the role through appropriate evidence."
---

**Short answer:** Treat AI-enriched CRM information as proposed data until its identity, source and relevance have been checked. Preserve verified facts and make conflicts visible before updating material fields. Enrichment can add context, but a plausible company description does not prove the current legal entity, buyer role or customer requirement.

## Which fact does the business need?

A salesperson may want a company description for a first conversation. An integration may need the correct legal customer for an order. The evidence appropriate to those uses differs. A broad industry suggestion can be useful background while remaining unsuitable as an authoritative billing identity.

Define the target field and the decision it supports. Avoid enriching every available attribute simply because a service can return it. Each stored fact creates a maintenance and interpretation burden, particularly when staff later assume that an apparently complete record has been verified.

Separate observed customer information, third-party data and generated inference. They should not become indistinguishable values merely because they fit the same text field.

## What does the documented product service provide?

Odoo's [lead enrichment documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/optimize/lead_enrichment.html) describes an IAP service supplying business information for a lead and states that enrichment is based on the customer's email domain. This is a specific information service, not evidence that standard Odoo automatically verifies every AI-generated fact.

An AI enrichment proposal might use other sources or inference. Verify that actual product and its permitted data use separately. Do not infer native identity resolution, confidence validation or automatic conflict approval from the existence of a lead enrichment button.

## How can a correct domain produce the wrong operating assumption?

In an illustrative scenario, a contact uses the parent group's email domain while purchasing for a subsidiary. Enrichment returns the group headquarters and broad employee count. A user replaces the subsidiary's verified details with the returned information and assumes the contact controls a group-wide purchase.

The returned data may describe the group accurately while still being wrong for the record's intended meaning. Keep the commercial group context distinct from the purchasing entity and the person's role in this opportunity.

The appropriate action may be to add reviewed group background without replacing the legal customer or qualification facts. A successful domain lookup alone cannot settle those relationships.

## Which checks should a proposed update pass?

Use a field-specific review:

| Check | Question before accepting the suggestion |
| --- | --- |
| Identity | Does the source describe this company, subsidiary or person? |
| Provenance | Where did the proposed fact originate? |
| Time | How current is it for the decision? |
| Meaning | Is the field a fact, estimate or inference? |
| Conflict | Does it disagree with verified information? |
| Purpose | Is it needed and appropriate to store here? |

Do not treat a model's confident wording as provenance. Where a fact cannot be traced to suitable evidence, label it accordingly or leave the field unchanged.

## What happens when two sources disagree?

Keep the current value and proposed change available to the authorised reviewer. Identify whether the conflict reflects a newer fact, different entity, different measurement basis or a simple error.

For example, “company size” might describe the whole group, a particular subsidiary or an estimate from a different period. Replacing one with another can change segmentation and scoring even when both sources use reasonable numbers.

Record why a material update was accepted. Avoid retaining large source documents unnecessarily; a suitable reference and review note may be enough under the organisation's information policy.

## How should accepted enrichment affect downstream work?

Review which rules depend on the field. A changed industry tag can move the record into another campaign; a new territory can reassign ownership. Accepting a suggested fact can therefore initiate work beyond improving the account description.

Decide whether those actions should run immediately, wait for approval or be reviewed as exceptions. A harmless-looking bulk enrichment should not quietly reroute a live pipeline without the owners understanding the change.

Deduplication needs a separate identity decision. Similar enriched names do not prove that two companies should merge. Preserve separate records where their business identities differ.

## What evidence supports release?

Test a straightforward company, a subsidiary using a group domain, an outdated source and a conflict with verified customer information. Check the proposed update and any dependent workflow using fictional records.

The useful result is an explainable accepted fact or a visible unresolved suggestion. It does not guarantee universal data accuracy, buying authority or permission to collect additional personal information. Enrichment should improve the evidence available to staff without replacing the judgement needed for a material customer record.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
