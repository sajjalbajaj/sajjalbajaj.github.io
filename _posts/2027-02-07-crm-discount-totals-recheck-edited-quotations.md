---
layout: post
title: "CRM Discount Totals: Recheck Edited Quotations"
date: 2027-02-07 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Pricing", "Sales Management", "Products", "Data Quality", "Best Practices"]
hub: sales
description: "Reconcile CRM discount totals after quotation lines change. Trace line reductions, global discounts and the revised base before approving the final offer."
faqs:
  - q: "Does an Odoo global discount automatically follow later product changes?"
    a: "The 20.0 documentation states that adding or removing products after the global discount line is created does not update that discount value. Review and apply the supported correction when scope changes."
  - q: "Are a ten percent reduction and a later five percent reduction always fifteen percent overall?"
    a: "No. If the second applies to the already reduced base, the combined reduction is 14.5 percent in that arithmetic example. State the base and order rather than simply adding percentages."
  - q: "Does correct arithmetic prove the discount is authorised?"
    a: "No. Amount calculation and approval are separate checks. Reconcile the total and confirm that the current offer falls within the applicable commercial authority."
---

**Short answer:** Recalculate the discount base when a quotation changes, and distinguish line-level reductions from an existing global discount amount. State which amount each percentage applies to and in what order. A revised total can add correctly while retaining a discount value that no longer matches the intended current offer.

## Which discount operation was used?

A percentage on an item, a fixed reduction and a global discount line can behave differently when scope changes. Identify the actual operation rather than interpreting every negative amount as the same policy.

Odoo's [Discounts documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/prices/discounts.html) distinguishes those options and states that later product additions or removals do not update an already created global discount line. The documented correction needs the relevant discount line reviewed and reapplied for the changed scope.

Confirm the installed version and customisations. The worked arithmetic below explains a review method; it is not a live test or a claim that every discount arrangement has identical behaviour.

## Worked example: a scope addition after a global discount

A fictional quotation has an eligible product subtotal of 1,000. An approved 10 percent global reduction produces a discount amount of 100 and an initial net of 900. A further eligible item of 200 is then added.

| Step | Product base | Discount amount | Net before other charges |
| --- | ---: | ---: | ---: |
| Original offer | 1,000 | 100 | 900 |
| Added item, old discount amount remains | 1,200 | 100 | 1,100 |
| Intended 10 percent on the revised eligible base | 1,200 | 120 | 1,080 |

The arithmetic difference is 20 under these assumptions. Whether the new item is actually eligible for the same reduction is a separate policy question. If it is excluded, the old 100 amount may be appropriate, but that basis should be explicit.

This example uses one currency and excludes tax and other charges. It does not prescribe pricing policy or a financial accounting treatment.

## How can stacked percentages mislead the review?

Suppose a separate illustrative policy applies a 10 percent line reduction to 1,000, then another 5 percent to the resulting 900. The second reduction is 45, leaving 855. The total reduction is 145, or 14.5 percent of the original base.

If the reviewer simply adds the percentages, they might expect 850. That expectation uses a different calculation basis. Determine the intended sequence before deciding which amount is wrong.

Do not assume the example describes a standard combined Odoo configuration. Verify how the actual product and customisation calculate the operations, including eligibility and rounding.

## Copyable discount reconciliation worksheet

Use one row per operation:

| Operation/reference | Eligible base | Rate or fixed amount | Calculation order | Expected reduction | Actual reduction | Difference |
| --- | --- | --- | --- | --- | --- | --- |
| [Line/global/fixed operation] | [Included scope] | [Approved value] | [Sequence] | [Independent calculation] | [Document value] | [Explain or resolve] |

Add a change log beneath it:

| Revision change | Does it alter the discount base? | Authority/evidence | Required review |
| --- | --- | --- | --- |
| [Added, removed or changed item] | [Yes/no/unknown with reason] | [Applicable rule and current approval] | [Owned action] |

The tables are ready to copy into a controlled review record. No separate spreadsheet download is promised.

## Which differences have another cause?

Rounding, fixed discounts, excluded products and different unit quantities can each explain a mismatch. Review them before assuming a software defect or unauthorised commercial change.

A price already reduced through a pricelist may also differ from a plain catalogue price. Identify the starting base rather than applying another percentage to an amount nobody has reconciled.

Where tax or jurisdictional treatment affects the calculation, obtain appropriate specialist review. Do not force the result to a desired total by changing a tax or accounting field without understanding its purpose.

## How do arithmetic and authority connect?

The earlier [discount approval guide](/blog/2026/12/27/crm-discount-approvals-recheck-the-offer-after-a-change/) establishes why changed offer conditions can need another decision. A numerically correct total is not proof that the present scope and reduction were approved.

Keep the calculation and authorisation evidence linked but separate. A salesperson may be allowed to prepare an alternative without authority to release it. Conversely, an authorised reduction can still be applied to the wrong base.

Preserve the actual sent revision where the commercial process requires it. Recalculating today's screen does not prove which amount the customer previously received.

## What should the acceptance pack contain?

Test an eligible addition, excluded addition, removed line, fixed reduction and the stated stacked-percentage example. Reproduce the expected amounts independently and inspect the customer-facing total.

The result should explain the base, operation and authority for the final offer. It does not guarantee margin or certify every tax and pricing configuration. It prevents a familiar percentage label from substituting for review of what the quotation actually calculates.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
