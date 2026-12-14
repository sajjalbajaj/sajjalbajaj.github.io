---
layout: post
title: "CRM Quote Dependencies: Check Optional and Required Items"
date: 2027-01-19 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Products", "Pricing", "Sales Management", "Customer Management", "Best Practices"]
hub: sales
description: "Check CRM quotation dependencies before marking items optional. Separate required delivery work from genuine choices and reconcile the selected total."
faqs:
  - q: "Is an optional product list a mandatory dependency rule?"
    a: "No. A suggestion can encourage an additional purchase without preventing an incomplete configuration. Verify any required-item enforcement separately."
  - q: "Can a required installation service be shown as optional?"
    a: "Only if the offer remains truthful about what is included and what the customer must arrange. A low displayed total should not conceal work essential to deliver the promised outcome."
  - q: "Does Odoo document optional quotation sections?"
    a: "Yes. Its optional products guidance describes optional sections and how quantities affect inclusion in the total. That is not proof of a full native CPQ dependency engine."
---

**Short answer:** Before marking a quotation item optional, establish whether the promised outcome can be delivered without it. Separate a genuine customer choice from a required dependency, and reconcile the selected scope with the displayed total. An attractive base price is misleading if essential delivery work remains hidden in an optional section.

## What is required for the quoted outcome?

A proposal can contain the core product, work needed to make it usable and enhancements that the customer can genuinely decline. Those categories need clear meaning.

A compatibility check asks whether selected products can work together. A dependency review additionally asks whether required work, prerequisites or responsibility are missing from the offer. The earlier configuration discussion is therefore not sufficient on its own.

Define the outcome the proposal promises. A product-only supply and an operational installation are different scopes, even when both mention the same equipment.

## What do optional product features actually do?

Odoo's [optional products guidance](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/optional_products.html) describes related-product suggestions and optional quotation sections. It explains that products in an optional section default to zero quantity and enter the total when a selected quantity is added.

That is useful commercial presentation behaviour. It does not establish a mandatory dependency rule or a complete native CPQ validation engine. A recommended accessory and an enforced prerequisite are different capabilities that need separate verification.

Do not assume that a customer selecting nothing from an optional section has accepted responsibility for every omitted prerequisite.

## How can an optional line hide required work?

In an illustrative proposal, a monitoring system is sold as ready for use. The equipment costs 40,000. Commissioning costs 5,000 and is necessary for the agreed operating result, but appears as an unselected optional item. A decorative wall mount costing 1,000 is also optional.

The displayed base total is 40,000, while the supplier's promised scope requires at least 45,000 of its offered work. The wall mount is a genuine choice; commissioning is not, unless an explicitly agreed alternative arrangement satisfies the requirement.

The correction is to reconcile scope and responsibility, not merely increase the headline total. The customer might arrange commissioning through an approved alternative, but that choice and its conditions need to be clear before acceptance. These invented amounts illustrate the dependency decision, not a price recommendation.

## Which decision belongs to each line?

Use a proposal review table:

| Line type | Question to resolve |
| --- | --- |
| Core supply | What exactly is being provided? |
| Required dependency | Is it included, separately priced or explicitly supplied by another party? |
| Conditional requirement | Under which verified condition does it become necessary? |
| Genuine option | Can the customer decline it without invalidating the promised scope? |
| Alternative | Does choosing it replace another line rather than add to it? |

Avoid relying on a generic note that says “installation extra” while the offer elsewhere promises a complete installed outcome. The customer should be able to identify the applicable scope without resolving contradictory wording.

## How do quantities and selections affect completeness?

A required dependency can scale with the number of sites, users or devices. One setup line may cover the first site but not the others. Review quantity relationships and the unit basis alongside prices.

Also check an option selected after the original proposal. It may introduce another dependency or make an existing line unnecessary. The final selected offer needs review as a whole, not only as the base document plus a collection of independent additions.

This is a requirements check; it does not claim the product automatically enforces these relationships. Where automatic validation is proposed, specify the conditions and test them in the actual implementation.

## What evidence should remain after acceptance?

Preserve the selected scope, quantities, responsibilities and relevant conditions through the commercial handover. An operations team should not need to infer from the product name whether commissioning was included.

If a prerequisite remains unresolved, make the dependency visible before promising delivery readiness. A signed document can still contain an operational ambiguity that needs the appropriate clarification process.

## How should the proposal design be accepted?

Test the minimum viable scope, no options selected, a conditional requirement and an alternative product that changes dependencies. Reconcile the displayed total with the work and responsibilities actually accepted.

The useful result is a complete, understandable offer for the chosen outcome. It does not certify technical design, determine contractual enforceability or guarantee a native configuration engine. It prevents the optional-product interface from making a required decision disappear.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
