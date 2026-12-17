---
layout: post
title: "CRM Quote Validity: Resolve Orders Received After Expiry"
date: 2027-02-03 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Sales Management", "Pricing", "Documents", "Customer Management", "Best Practices"]
hub: sales
description: "Review customer acceptances received after a quotation expires. Preserve timing, offer version and authority before confirming a price or delivery promise."
faqs:
  - q: "Does a CRM expiration date determine the legal effect of a late acceptance?"
    a: "No. The system field is relevant evidence, but the applicable agreement, communications and law need the responsible specialist. This guide addresses operational review rather than legal validity."
  - q: "Should the quotation expiry be extended backwards to clear the order?"
    a: "Do not silently rewrite the history. Preserve the offer as sent and record any authorised extension, revised offer or other decision through the supported process."
  - q: "What should sales check before confirming a late order?"
    a: "Identify the exact offer, timing evidence, changed price or availability conditions and the person authorised to decide the exception. A received purchase order may also differ in scope or terms."
---

**Short answer:** Review a customer response received after a quotation's expiry before confirming price, scope or delivery. Preserve the sent offer and relevant timing evidence, then obtain the appropriate current decision. A software expiration field should not be treated as either an automatic legal rejection or permission to rewrite the earlier offer so the order appears timely.

## Which event occurred after the boundary?

A customer's document date, email send time, receiving-server time and CRM import time can differ. Identify what evidence exists and which boundary the business process needs to review.

Do not assume the newest displayed timestamp is the customer action time. A delayed integration can make a response appear late even where another permitted system received it earlier. Equally, an earlier date printed on a purchase order does not alone establish when the supplier received or accepted it.

The legal significance of those facts belongs to the responsible adviser. The operational task is to preserve them accurately and avoid an unsupported commitment.

## What does Odoo document about expiration?

Odoo's [quotation deadline guidance](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/deadline.html) documents an Expiration field and template-based validity periods. It also describes previewing the customer-facing expiry.

That documents product configuration, not universal contract interpretation or a guarantee that every integration blocks a late acceptance. Verify the deployed confirmation route and the business authority required for exceptions.

The earlier [pricelist validity guide](/blog/2026/11/11/odoo-pricelist-validity-customer-quotes/) addresses changing price rules and existing quotes. This worksheet concerns a particular response crossing the offer's validity boundary.

## Worked example: an expired equipment offer

A fictional quotation expires on 10 February. On 12 February, sales receives a purchase order referencing it. The customer document is dated 9 February, while the linked email shows transmission on 12 February. The supplier's equipment availability has changed since the original offer.

No single field settles the response. The team must identify the intended offer, what timing is supported and whether the supplier can still fulfil it on the original basis. The customer document may also contain quantities or terms that differ from the quotation.

| Evidence item | Known in the fictional case | Still requires a decision |
| --- | --- | --- |
| Sent offer | Identified revision, expiry 10 February | Whether an authorised extension existed |
| Customer document | Dated 9 February, references offer | Scope and terms comparison |
| Email evidence | Sent and received 12 February in the available record | Any relevant earlier communication |
| Current availability | Original delivery assumption changed | Feasible current commitment |
| Supplier authority | Exception owner identified | Accept, clarify or propose a reviewed alternative |

The case is fictional and does not determine a legal outcome. It illustrates why changing the expiry field is not a complete investigation.

## Copyable late-response review sheet

Keep the review compact and tied to the actual records:

| Field | Complete before confirmation |
| --- | --- |
| Offer reference and revision | [Document actually sent] |
| Stated validity | [Date, wording and relevant timezone if known] |
| Response evidence | [Document, communication and receipt references] |
| Differences | [Quantity, specification, price or terms] |
| Current feasibility | [Availability and delivery assumptions checked] |
| Prior extension | [Supported, absent or unknown] |
| Decision and authority | [Approved action and accountable owner] |
| Customer communication | [Clear current position to send] |

Keep sensitive documents in the appropriate controlled location. The sheet can use references rather than copying complete customer orders into a general task.

## Which competing explanations should be checked?

The response may be genuinely late, recorded late or covered by a separate authorised extension. It may refer to the wrong revision or contain a new counterproposal. These situations need different handling.

A customer asking to proceed after expiry can still be a valuable commercial opportunity. The process should enable a timely reviewed answer rather than leaving the request trapped behind a status no one owns.

Avoid promising the original delivery while the feasibility review is open. Preparation work and a confirmed commitment should remain distinguishable.

## How should the resulting decision be recorded?

Preserve the original offer and relate any extension or new revision to it through the approved process. Do not backdate evidence or silently relabel the older document as though its terms had never changed.

If the business approves proceeding, record the scope and conditions that decision covers. If clarification or a revised offer is required, tell the customer what remains unresolved and who owns the response.

Do not infer that one authorised price exception releases every other condition, such as availability, buyer identity or payment terms.

## What acceptance cases are useful?

Test a late response, an integration-delayed response, an earlier authorised extension and a purchase order with changed scope. Confirm that staff can identify the evidence and reach an owned decision without rewriting history.

The result should support an accurate current commitment. It does not establish contractual enforceability or certify that a particular confirmation button covers every commercial and legal requirement.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
