---
layout: post
title: "CRM Price Books: Explain the Price Behind an Offer"
date: 2026-12-20 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Sales", "Customer Management", "Sales Management", "Best Practices", "ERP Implementation"]
hub: sales
description: "Explain a CRM quotation price using the product, quantity, currency and exception. Trace the calculation before treating the price book as authority."
faqs:
  - q: "Does a price book guarantee that the final quotation uses its price?"
    a: "No. Verify the actual record and any override or integration. Odoo documents that suggested pricelist prices can be overridden on a sales order."
  - q: "What should a price explanation include?"
    a: "The product and selling unit, quantity, selected pricing context, applicable calculation and any authorised exception. Retain enough evidence to reproduce the commercial result."
  - q: "Is this the same as reviewing promotion expiry dates?"
    a: "No. That is a related task covered by the existing pricelist-validity guide. This article diagnoses the provenance of a specific price and its exceptions."
---

**Short answer:** Explain the actual offer price from its product, selling unit, quantity, currency and pricing context before relying on a price-book name. Check any override and the authority behind it. A configured list can suggest a price without proving that the final quotation contains that result or that an exception was approved.

## Why can the right price book still produce a disputed offer?

A salesperson selects the familiar customer price book but changes a line manually after a telephone discussion. Another colleague opens the quotation and assumes the number came directly from the approved list. The customer then requests the same price on a different quantity or product configuration.

The missing fact is the price's provenance. A final number alone does not show whether it was calculated, copied, overridden or agreed under a limited exception. This matters when teams compare quotations and when a cover salesperson must explain an offer already sent.

## What should the investigation trace?

Start with one disputed line. Identify the item actually offered, its selling unit and quantity, the currency and the selected customer-pricing context. Compare the resulting amount with the relevant source rule or approved manual calculation.

| Layer | Question | Example of a hidden difference |
| --- | --- | --- |
| Product | Is this the intended variant or service? | A different configuration was quoted under a familiar description |
| Selling unit | Is the price per item, pack or another unit? | A pack amount was entered as a unit amount |
| Pricing context | Which approved basis applies to this customer? | A standard list replaced a negotiated arrangement |
| Exception | Was a manual change authorised? | A one-off concession became an assumed recurring price |

Odoo 20's [pricelist documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/prices/pricing.html) describes pricing rules and notes that suggested prices can be overridden. Verify the installed configuration and permissions. The business still needs to explain the authority and scope of an exception.

## What does an illustrative calculation reveal?

A distributor sells a package containing ten items. Its commercial instruction states 40 per package. A quotation for three packages should therefore explain a base amount of 120 in the stated currency before any separately defined adjustments.

If a line instead describes thirty individual items at 40 each, the multiplication is valid but the commercial interpretation is wrong. Confirm the unit and quantity relationship rather than correcting the total by an unexplained manual discount.

Now add an approved concession for one trial order. The next quotation should not automatically inherit that exception merely because the customer name matches. Record which purchase and scope the concession covered, and route further requests through the agreed review process.

## How should the customer-facing explanation be controlled?

Give salespeople a usable explanation of the offered price without exposing internal cost or negotiation material unnecessarily. The customer needs to understand the product, quantity and agreed terms; not every internal margin calculation belongs on the quotation.

Keep the explanation connected to the current revision. A correct calculation for an obsolete option does not justify a revised offer with different quantities. If the customer changes the scope, review the affected components instead of copying the old total as a target to preserve.

## What should be tested before relying on automation?

Use a small set of approved examples: a normal customer price, a different selling unit, a quantity-dependent case and an authorised exception. Compare the calculated result with an independently explained expected amount. Use normal salesperson access to inspect what can be changed and what remains visible afterwards.

A failed comparison needs a cause. It may be an incorrect product, wrong input, unexpected rule selection, rounding or a manual override. Changing several settings at once makes it difficult to establish which correction solved the discrepancy.

## Who should resolve disagreements?

Assign ownership for the price rule, commercial exception and final customer communication. A system administrator can explain the configured mechanism without being the person authorised to grant a concession. Keep those responsibilities distinguishable.

For date boundaries and existing offers, read [pricelist validity](/blog/2026/11/11/odoo-pricelist-validity-customer-quotes/). For document changes, use [quotation revision review](/blog/2026/11/14/odoo-quotation-revision-acceptance/). Together, those records should let another employee reconstruct the actual offer without guessing from a list name.

*Source review: 12 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
