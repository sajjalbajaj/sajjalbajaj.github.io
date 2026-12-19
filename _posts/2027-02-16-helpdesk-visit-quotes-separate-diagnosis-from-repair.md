---
layout: post
title: "Helpdesk Visit Quotes: Separate Diagnosis From Repair"
date: 2027-02-16 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Field Service, Pricing, Sales, Maintenance, Customer Support, Operations, Best Practices]
hub: services
description: "Define what a diagnostic visit quote authorises before repair work is proposed. Keep the estimate, customer decision and performed work distinguishable."
faqs:
  - q: "Does accepting a diagnostic visit authorise every repair found?"
    a: "Not automatically. The agreed scope and applicable arrangement determine authority. Additional work needs the appropriate decision where it exceeds that scope."
  - q: "Does creating an additional quotation mean the customer approved it?"
    a: "No. A proposal, its accepted status and work performed are separate records. Verify the actual approval route and do not start work based only on the existence of a quote."
  - q: "Does this article define warranty or cancellation rights?"
    a: "No. Those depend on the relevant agreement and applicable requirements. The workflow keeps those decisions visible rather than inventing a universal commercial policy."
---

**Short answer:** Make a diagnostic visit's scope explicit, including what it can establish and which additional work requires another decision. Separate the proposal, customer authority and work actually performed. A booked examination should not become an implied promise to repair everything discovered on site.

## Why do the customer and technician expect different work?

The quote says “service visit”. Support understands a diagnostic examination; the customer expects a completed repair. The technician discovers a replacement component is needed and must decide whether to proceed.

The disagreement existed before arrival. A generic line described attendance without making the intended outcome or additional-work boundary clear.

The earlier [repeat-visit guide](/blog/2026/11/16/odoo-field-service-repeat-visits/) covers remaining work and rescheduling. This article addresses the commercial and operational scope before the first diagnostic visit and when new work is proposed.

## Which distinctions belong in the quote and handover?

Identify the authorised activity, expected return evidence, relevant exclusions and the decision required if the findings exceed the original scope. Keep pricing and technical feasibility separate: a price may be known before the fault can be confirmed.

Do not call a diagnostic fee a repair price unless that is genuinely the agreed basis. Similarly, an estimate for a possible part should not imply that the part is compatible, reserved or authorised for installation.

The responsible commercial or specialist owner must determine the actual terms. This general guide does not establish jurisdiction-specific customer rights or override an existing agreement.

## What inline scope sheet can the team use?

The following fictional example concerns examination of a malfunctioning dispenser.

| Scope element | Diagnostic visit | Proposed additional work | Evidence needed before proceeding |
| --- | --- | --- | --- |
| Intended activity | Examine the reported operating symptom | Replace a confirmed component | Supported diagnosis and appropriate authority |
| Resource assumption | Technician with agreed diagnostic capability | Particular part and installation requirements | Correct variant and readiness confirmed |
| Customer outcome | Findings and recommended next decision | Defined repair outcome | Separate supported completion observation |
| Commercial record | Accepted diagnostic scope | Additional proposal where required | Relevant customer decision and agreed limits |
| Unsuccessful examination | Record what could and could not be established | No automatic replacement conclusion | Owned follow-up for remaining uncertainty |

Use the sheet to clarify the actual offer, not to append vague exclusions that nobody explains to the customer. The accepted scope should be understandable before the visit.

## What does Odoo 20 document?

Odoo 20's [Planning field-service reference](https://www.odoo.com/documentation/20.0/applications/services/planning/field_service.html) documents quotations from shifts for additional work or materials when the relevant billing and quotation features are enabled.

That provides a product-specific way to create a proposal. It does not establish a universal customer-approval policy, diagnose the fault or prove that work was performed. Verify the installed workflow, access and intended approval behaviour.

Do not apply older Field Service task instructions unchanged to the documented Odoo 20 intervention workflow. The business scope still needs to be agreed independently of the record type used.

## How does the fictional visit produce a new decision?

The technician examines the dispenser under the agreed conditions and reports a suspected component issue requiring further confirmation. A proposed replacement quotation can state the relevant uncertainty rather than presenting a tentative diagnosis as established.

If the evidence later supports replacement, the responsible team checks compatibility, availability and appropriate customer authority. A quote appearing in the system does not itself authorise the technician to continue.

If the customer declines additional work, preserve the diagnostic findings and the accurate remaining condition. Do not describe the overall fault as resolved merely because the originally quoted examination was completed. These are proposed workflow decisions, not an observed service case.

## What if limited extra work can be authorised in advance?

Some arrangements may permit defined additional work within specified conditions. Record that authority precisely and ensure the responsible person understands its boundary.

Avoid interpreting a spending limit as permission for every technical action. The work must still be appropriate, feasible and within the applicable scope. A commercial ceiling does not establish competence or compatibility.

When the findings exceed the boundary, the technician needs a supported stop and a decision route. Improvising terms on site makes later evidence and customer communication harder to reconstruct.

## How should the customer update describe completion?

State whether the examination, proposal or repair is complete. These are different outcomes and can have different acceptance evidence.

For a diagnostic visit, explain the supported findings, important limitations and next decision. For performed remedial work, retain the actual work and relevant post-work observation. Neither should be inferred only from a quotation status.

Use [contractor report review](/blog/2027/02/10/helpdesk-contractor-reports-separate-observation-from-conclusion/) when an external technician supplies the return evidence.

## What makes the scope design ready?

Rehearse a normal diagnostic visit, an inconclusive finding, additional work outside scope and a customer declining the proposal. Check what support, the technician and the customer each understand.

Retain the proposal version and decision basis alongside the visit reference. A later reviewer should distinguish what was offered, authorised and performed without relying on a general “service complete” label.

*The official Odoo 20 intervention and quotation guidance was reviewed on 19 December 2026 from its earlier retrieved cache. The scope sheet is fictional and provides no universal pricing, warranty or contractual assurance.*

For help aligning service scope and implementation records, see [consulting services](/services/).
