---
layout: post
title: "CRM Competitor Records: Separate Brand and Selling Firm"
date: 2027-02-06 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Data Quality", "Customer Management", "Sales Management", "Reporting", "Data Analytics", "Customization", "Best Practices"]
hub: sales
description: "Separate competitor product brands from selling firms in CRM. Record what the buyer confirmed so reports separate software choices and reseller decisions."
faqs:
  - q: "Does a named software brand identify the supplier that won?"
    a: "No. The buyer may use the brand through a reseller, implementation partner or another selling entity. Record the commercial fact actually supported by the evidence."
  - q: "Should an unconfirmed competitor name be filled from salesperson knowledge?"
    a: "Keep any hypothesis explicitly separate from a confirmed fact. Do not turn a familiar brand or assumed shortlist into the recorded winner without appropriate evidence."
  - q: "Does Odoo provide the complete competitor model described here?"
    a: "No such native model is assumed. Studio fields are one possible building block, but the brand, seller and evidence design must be verified or implemented separately."
---

**Short answer:** Record the competing product brand and the selling or delivery firm as different facts when the business decision needs that distinction. Preserve what the customer actually confirmed and leave unknown identities unresolved. A report labelled “competitor wins” can become misleading when one row means a software brand and another means the company that submitted the offer.

## Which competitor question is the team asking?

A product team wants to know which alternative platform buyers choose. A sales manager wants to understand which firms win implementation work. A channel manager wants to review reseller relationships. These questions can concern the same purchase while requiring different identities.

Start with the question, then define the fields. A single free-text competitor box cannot reliably represent brand, legal seller and delivery partner without a convention that users understand.

The existing [lost-reason guide](/blog/2026/11/13/odoo-crm-lost-reasons-review/) covers whether a competitive decision is evidenced. This article addresses the identity recorded after that distinction has been made.

## What does a custom field establish?

Odoo's [Studio field documentation](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes field types and representation. Those mechanisms can support a deliberate design, but they do not create a verified competitor directory or resolve the relationship between a brand and reseller automatically.

The following model is vendor-independent. No native competitor identity engine, third-party data accuracy or automatic normalisation is assumed.

Adding more required fields is not always the answer. A user who does not know the seller needs a truthful unknown state, not pressure to invent a name.

## Worked example: one platform, two selling firms

In this fictional review, HarborCRM is a product brand. Oak Services and Pine Digital are separate selling firms. They are invented names with no claim about real vendors.

| Case evidence | Product brand | Selling firm | Appropriate coding |
| --- | --- | --- | --- |
| Buyer confirms HarborCRM through Oak Services | HarborCRM | Oak Services | Both identities supported |
| Buyer says it selected HarborCRM, gives no seller | HarborCRM | Unknown | Do not assume Oak Services |
| Buyer says Pine Digital won, platform not stated | Unknown | Pine Digital | Do not infer HarborCRM from familiarity |
| Salesperson suspects HarborCRM after no response | Unconfirmed hypothesis | Unknown | No confirmed competing winner |

A brand report and a seller report will therefore have different known populations. They should not be added together as separate lost deals or presented as identical market-share measures.

## Copyable competitor-evidence worksheet

Use the following structure for each reviewed decision:

| Field | Value and evidence to record |
| --- | --- |
| Opportunity and decision | [Which requirement ended or changed] |
| Product brand | [Confirmed name, unknown or hypothesis] |
| Selling firm | [Confirmed entity, unknown or hypothesis] |
| Delivery partner | [Only where relevant and supported] |
| Source | [Customer statement or appropriately obtained document reference] |
| Evidence date | [When the fact was established] |
| Alias or correction | [Normalisation rule and reviewer] |
| Reporting eligibility | [Which specific analysis the record supports] |

Keep brand and seller unknowns visible separately. A known seller does not fill an unknown brand, and the reverse is equally true.

## How should spelling variants and aliases be managed?

Define a controlled name where the evidence establishes that variants refer to the same thing. Preserve the original wording or source reference needed to explain the correction.

Do not merge a parent company and subsidiary, or a reseller and product owner, solely because their names are associated. The appropriate reporting relationship depends on the question and actual business identity.

Where records disagree, route them to a named owner rather than allowing every salesperson to create another slightly different option. Avoid inventing a relationship merely to reduce the number of categories.

## What if the seller relationship changes?

Record facts relevant to the decision period. A firm can resell a different product later, or a buyer can change its provider without changing the underlying platform. Current knowledge should not silently rewrite the original loss explanation.

A refreshed directory can improve future selection, but it does not prove a historical relationship. If the old source is incomplete, preserve that limit.

The model should remain practical: collect the identities the business actually uses for decisions, rather than building a large competitive database with no maintained purpose.

## How should findings be reported?

State whether the table concerns known brands, known sellers or all eligible opportunities. Include unknown and unconfirmed counts, so the visible ranking is not described as the whole market.

A customer choosing a product does not automatically establish why it chose it. Keep price, capability and service explanations tied to their own evidence rather than inferring them from the competitor name.

## What evidence accepts the design?

Test the four fictional evidence patterns above, an alias correction and a brand sold by several firms. Reviewers should reach the same classification without filling unknowns through assumption.

The result should let the organisation answer its intended competitor question with an explainable identity model. It does not establish real market share, verify external vendor relationships or guarantee that a custom field makes competitive intelligence accurate.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
