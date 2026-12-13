---
layout: post
title: "CRM CPQ Requirements: Reject Invalid Product Combinations"
date: 2026-12-20 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales", "Products", "Product Management", "Pricing", "ERP Implementation", "Best Practices", "Customization"]
hub: sales
description: "Define CRM CPQ requirements with compatibility rules and rejection cases. Separate configuration validity, pricing and approval before automating quotes."
faqs:
  - q: "Does a product-variant feature prove a complete CPQ solution?"
    a: "No. It can be one building block. Validate the required compatibility, dependencies, pricing, approval and document behaviour in the proposed implementation."
  - q: "Should an invalid combination be repaired by changing its price?"
    a: "No. Configuration validity and price are separate questions. An authorised discount cannot make unsupported product choices compatible."
  - q: "What should CPQ acceptance include?"
    a: "Include valid combinations, missing required options, forbidden pairings, changes after approval and customer-facing document checks against the approved rules."
---

**Short answer:** Define CPQ around the combinations a business can actually sell, the dependencies between options and the evidence required before an offer is released. Test configurations that should be rejected as deliberately as those that should succeed. Product options and pricing features alone do not establish a complete configure, price and quote process.

## What business problem is CPQ meant to prevent?

An attractive quotation can describe a package the supplier cannot deliver as offered. A salesperson may select an add-on without its required base edition, omit a mandatory component or combine options that the product owner has not approved together.

This article defines requirements and acceptance for that problem. It does not claim that every feature described is standard Odoo functionality. Odoo 20 documents [product variants](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/products/variants.html) and [pricelists](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/prices/pricing.html); those references identify related building blocks, not a verified complete CPQ installation.

## Which decisions should be kept separate?

A useful design answers four questions in order: is the combination valid, what inputs determine its price, which exceptions require approval, and what exactly will the customer receive? Combining them into one unexplained rule makes diagnosis difficult.

Ask the product owner to provide an approved compatibility source. Do not let the implementer infer engineering or service compatibility from the options present in a catalogue. An option being selectable is evidence about a screen, not about the business's ability to supply the resulting package.

## What belongs in a compatibility matrix?

| Rule type | Illustrative package rule | Expected behaviour to verify |
| --- | --- | --- |
| Required dependency | Advanced reporting needs the appropriate base edition | Missing dependency is rejected or resolved explicitly |
| Exclusion | Two alternatives cannot be sold together in this package | The conflict is surfaced before release |
| Quantity relationship | An add-on quantity depends on the chosen base scope | The relation is checked when either quantity changes |
| Approval exception | A commercial concession needs an authorised reviewer | The offer cannot be released through an unchecked path |

These are proposed requirement examples. The exact validation mechanism may require configuration, an integration or custom development. Record that scope before promising automatic enforcement.

## What does an invalid-package example show?

An illustrative service package has a basic edition and an advanced analytics add-on that requires a higher edition. A salesperson selects the basic edition plus the add-on and applies a discount to reach the customer's target amount.

The total may calculate correctly while the package remains invalid. Acceptance should therefore fail on the missing prerequisite before treating pricing as the main issue. The correct next action is an approved configuration decision, not another discount.

Contrast a valid package whose customer requests a nonstandard price. Its configuration may pass while its commercial approval remains outstanding. The two cases must remain distinguishable in the records and customer documents.

## How do changes after approval affect the design?

Specify which alterations invalidate the earlier review. Product choice, quantity, delivery scope or a material service term may change the decision originally approved. A status saying “approved” without a link to the reviewed configuration is weak evidence.

Ask how the system compares the released offer with its approved inputs. A revision identifier, a captured configuration or another controlled mechanism may be appropriate, but it must be demonstrated. Do not assume a pricing rule automatically covers the change-control requirement.

## What should a realistic acceptance set contain?

Create expected outcomes for a normal package, missing prerequisite, forbidden pair, changed quantity and amended approved offer. Include at least one case where a specialist decision is required rather than a simple yes/no rule.

Check more than screen selection. Review the quotation wording, references sent downstream and the normal user's ability to bypass the intended path. A correct configurator followed by an editable document that contradicts it can still produce an unsupportable customer promise.

Document any manual review that remains. Manual control can be appropriate when rare or complex exceptions require judgement, provided the team knows the boundary and preserves responsibility.

## How should the scope be estimated?

Separate product-model cleanup, rule authoring, user interface work, pricing, approval, integrations and test evidence. A catalogue with hundreds of options may contain few meaningful dependencies, while a small catalogue can have complex compatibility rules.

For price provenance, read [the price behind an offer](/blog/2026/12/20/crm-price-books-explain-the-price-behind-an-offer/). For the general sales document flow, use [quotation to order](/blog/2026/08/18/odoo-sales-quotation-to-sales-order/). Keep a specific CPQ requirement measurable before selecting the implementation mechanism.

*Source review: 12 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
