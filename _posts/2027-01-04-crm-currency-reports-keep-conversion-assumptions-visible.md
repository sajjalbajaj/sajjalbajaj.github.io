---
layout: post
title: "CRM Currency Reports: Keep Conversion Assumptions Visible"
date: 2027-01-04 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Multi Currency", "Reporting", "Sales Management", "Data Quality", "Best Practices"]
hub: sales
description: "Make CRM currency totals explainable with a rate date and reporting basis. Separate commercial changes from conversion effects when comparing periods."
faqs:
  - q: "Can a CRM report add opportunity values in different currencies?"
    a: "Only after applying a defined common reporting basis, or by keeping currencies separate. A raw total of mixed currency amounts is not a meaningful financial amount."
  - q: "Does a new exchange rate mean that the customer changed the deal?"
    a: "No. The original commercial amount can remain unchanged while its converted management value changes. Show the currency effect separately from scope or price changes."
  - q: "Does this guide prescribe accounting exchange rates?"
    a: "No. It concerns operational CRM reporting. Accounting, taxation, contract pricing and settlement can have different requirements that need the relevant specialist and system configuration."
---

**Short answer:** Keep the original amount and currency visible, then define the rate basis used for CRM management totals. State the reporting currency, rate date and treatment of missing or stale rates. Separate movement in the commercial deal from movement caused by conversion; otherwise a pipeline can appear to grow or shrink without any customer decision.

## Which amount does the opportunity represent?

A seller may record the customer's proposed currency, the company's management currency or a copied quotation amount. Those meanings must be explicit before a report combines them. A field labelled “value” cannot safely carry several interpretations across teams.

Identify the source of the commercial amount and whether it includes tax or other charges. Record the currency independently of the number. A symbol alone can be ambiguous, and an imported blank currency should not silently inherit a default without review.

The original commercial value is useful evidence. Do not replace it with a converted amount if that destroys the ability to explain what was proposed to the customer.

## What does Odoo document about currencies?

Odoo's [foreign currency guidance for Sales](https://www.odoo.com/documentation/20.0/applications/sales/sales/products_prices/prices/currencies.html) describes currency-specific pricelists, dated rates and company context. It states that Accounting is required to use multiple currencies in Sales and explains configuration for automatic rate updates.

These features do not establish the conversion rule in every CRM report or custom dashboard. Verify the report's actual fields, company context and conversion behaviour. Do not assume the displayed opportunity value automatically follows a selected pricelist or accounting policy unless that relationship is documented and tested in the deployment.

## Why can an unchanged deal move in the report?

Consider an illustrative opportunity for USD 10,000. For a management example only, suppose one reporting basis uses INR 80 per USD and a later basis uses INR 82. The converted value changes from INR 800,000 to INR 820,000, even though the customer-facing amount remains USD 10,000.

These rates are invented arithmetic inputs, not current market rates. The INR 20,000 difference is a conversion effect in this example, not a negotiated increase, new order or additional cash received.

Now add a separate INR 500,000 opportunity. Under the first basis, the combined management total is INR 1,300,000. Under the second, it is INR 1,320,000. Adding the raw numbers 10,000 and 500,000 would produce a meaningless mixed-currency total.

## Which rate basis belongs in the comparison?

Choose deliberately for the management purpose:

| Basis | Decision it can support | Limitation to show |
| --- | --- | --- |
| Current defined reporting rate | Current comparable pipeline view | Prior values can move without commercial change |
| Dated snapshot basis | Reproduce a historical management report | Not necessarily today's converted value |
| Constant-rate comparison | Separate commercial movement from currency effects | An analytical convention, not a settlement amount |
| Original currency grouping | Examine the commercial pipeline directly | Cannot be summed across currencies without conversion |

This table describes possible analytical approaches. It does not prescribe accounting treatment or state that all options are native report settings.

Also make clear whether weighting occurs before or after conversion and whether the same rate basis applies. The arithmetic should be reproducible from the original amount, probability where relevant and stated conversion method.

## What should happen when rates are unavailable?

Do not hide missing conversion behind a zero amount. Zero can be interpreted as no commercial value, while a missing rate means the report cannot calculate the selected view reliably.

Use a visible exception or separate unconverted subtotal. Identify the affected company, currency and period. A configured rate updater should be checked for actual completion; its scheduled presence is not proof that every needed rate exists.

If a rate is corrected, decide how historical management snapshots are retained. An unexplained recalculation can make a past performance discussion impossible to reconstruct.

## How should a multi-currency dashboard be accepted?

Trace one original-currency deal, one reporting-currency deal, one missing-rate case and one rate change. Reproduce their totals independently using the stated basis. Confirm a commercial revision changes the original amount, while a rate-only update remains distinguishable.

Check rounding at both record and total level, especially if a custom export converts many small amounts. Document whether totals aggregate rounded lines or round the final calculation so minor differences are explainable.

A successful review produces a coherent operational comparison. It does not establish accounting recognition, tax treatment, contractual currency rights or the amount ultimately settled by a bank. Those are related but separate decisions.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
