---
layout: post
title: "Helpdesk Parts: Confirm Compatibility Before Substitution"
date: 2027-02-10 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Field Service, Products, Inventory, Maintenance, Quality, Procurement, Support]
hub: services
description: "Review part compatibility before a support visit accepts a substitute. Separate stock availability, the exact variant and approved technical evidence."
faqs:
  - q: "Does having a spare in stock prove it can replace the failed part?"
    a: "No. Availability and suitability answer different questions. Confirm the affected equipment, exact part identity and the evidence authorising that substitution."
  - q: "Can a supplier's suggested alternative be accepted automatically?"
    a: "Only where an approved process and relevant evidence support it. A commercial suggestion or similar description alone does not establish technical compatibility."
  - q: "Does this guide establish native Odoo compatibility checking?"
    a: "No. Odoo's documented variant records help identify products, but the compatibility register and approval decision described here are proposed operational requirements."
---

**Short answer:** Confirm the specific equipment and proposed replacement variant against an approved technical basis before accepting a substitute. Keep stock availability separate from compatibility, authority and the scope of the visit. A part that fits the description or appears available can still be unsuitable for the installed revision or operating conditions.

## Why does a stocked spare still leave the visit incomplete?

Support prepares an engineer's visit using a catalogue description such as “control module”. The normal item is unavailable, so purchasing proposes a similar module from the same family. The engineer arrives and finds that its connector or supported revision differs.

The inventory record was accurate about quantity. The handover lacked evidence that this variant could serve the intended equipment. Solving the shortage by choosing a nearby catalogue item moved the uncertainty into the customer's visit.

General [field-team dispatch readiness](/blog/2027/01/04/helpdesk-send-the-right-work-to-the-field-team/) already covers site, scope and resources. This article narrows the decision to an alternative part, including when the correct answer is to preserve a diagnostic visit rather than promise replacement.

## Which identities must not be collapsed?

Distinguish the service item, installed component, requested replacement, proposed alternative and physical stock item. Similar names do not establish equivalence.

Odoo 20's [product-variant reference](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/products/variants.html) describes inventory per variant and variant-specific barcodes or SKUs. A template total therefore does not identify which variant is available. The documentation does not establish an engineering compatibility engine or authorise a substitution.

Use the chosen platform's actual records, supported attributes and permissions. If the required technical evidence is maintained elsewhere, reference its controlled location rather than copying an unverified compatibility claim into a product name.

## What belongs in the compatibility decision sheet?

The following pack uses fictional part labels and observations. It supplies a review structure, not technical advice about real equipment.

| Decision element | Fictional proposed entry | Question still to answer |
| --- | --- | --- |
| Affected equipment | Unit E17, installed revision B | Has the equipment identity been confirmed? |
| Normal replacement | Module M40-B | Is this the approved replacement for that revision? |
| Available alternative | Module M40-C, two shown in stock | Does stock refer to this exact variant and location? |
| Claimed compatibility | Supplier suggests M40-C | Which controlled technical source supports the claim? |
| Conditions | Adapter or configuration may be required | Are those requirements authorised and available? |
| Decision | Hold substitution pending technical review | Who can accept or decline the alternative? |
| Visit scope | Diagnosis remains possible | What can honestly be promised before approval? |

Add the technical source's revision and the decision-maker's reference in the approved record. Do not publish private serial numbers or supplier communications in a public worksheet.

## How does the fictional support team resolve the uncertainty?

The coordinator notices that the supplier recommendation lacks the installed revision. They request review by the responsible technical role rather than changing the reservation to whichever module is available.

Suppose that review finds an approved substitution requiring an adapter and a defined configuration step. The team must then establish whether those conditions can be met. Compatibility under conditions is not the same as immediate readiness.

Alternatively, the evidence may remain inconclusive. The customer can be offered a bounded diagnostic visit if appropriate, with an accurate description of what is and is not planned. This example proposes decisions; it does not report a real approval, stock reservation or engineering test.

## What if a part is equivalent for one customer but not another?

Keep the relevant context attached to the approval. Equipment revision, configuration, environment or contractual requirements may differ. An accepted substitute in one case should not become a universal rule through repeated copying.

Avoid broad tags such as “compatible” without scope. A useful relationship identifies the conditions and its supporting source. If the platform cannot express that relationship safely, the operating process needs another controlled method rather than a misleading simplified field.

The person making a commercial promise should see the approved scope. A technically conditional option should not become “engineer will replace the module” in an appointment message.

## Which exceptions need an explicit stop?

Stop an unsupported substitution when identity is uncertain, evidence conflicts, approval is missing or necessary conditions cannot be met. The responsible specialist must determine any sector-specific safety or regulatory requirements; this general guide does not invent them.

An urgent visit does not create compatibility evidence. Escalate the business consequence of delay so an authorised person can choose a supported alternative, such as diagnosis, postponement or another service arrangement.

If the delivered part differs from the approved variant, reconcile the physical item and record before use. Do not treat a purchase-order description as proof of what arrived.

## What evidence makes this part of the handover ready?

The engineer should receive an identifiable approved item, its relevant conditions and a clear route if the installed equipment differs. Support should retain the decision basis and communicate a truthful scope to the customer.

A proposed acceptance exercise can introduce a family-level stock total, an unapproved alternative, a conditional alternative missing its adapter and an unexpectedly different installed revision. Each should lead to a distinguishable decision, rather than a generic “parts ready” tick.

Review the [meaning of checklist outcomes](/blog/2027/02/08/helpdesk-checklists-separate-skipped-from-unchecked-steps/) when recording those decisions.

*The official Odoo 20 variant page was fetched on 17 December and reviewed again on 19 December 2026. All part references and compatibility situations are fictional; no technical substitution or inventory action was performed.*

For help connecting service commitments and resource evidence, see [consulting services](/services/).
