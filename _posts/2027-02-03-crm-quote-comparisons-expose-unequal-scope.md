---
layout: post
title: "CRM Quote Comparisons: Expose Unequal Scope"
date: 2027-02-03 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Pricing", "Customer Management", "Products", "Data Quality", "Planning", "Best Practices"]
hub: sales
description: "Compare CRM quotations on matching scope, quantities and periods. Use a normalisation worksheet that exposes unknown costs before choosing on price."
faqs:
  - q: "Can two quotation totals be compared before their scope is matched?"
    a: "The headline amounts can be observed, but a cheaper equivalent offer is not established until relevant quantities, periods, inclusions and responsibilities are compared."
  - q: "Should a six-month service price simply be doubled for an annual comparison?"
    a: "Only as an explicitly labelled analytical assumption where appropriate. Setup costs, renewal prices and service changes may not scale that way. Obtain the required evidence before presenting an annual offer as confirmed."
  - q: "Does the comparison worksheet choose a supplier automatically?"
    a: "No. It supports an accountable decision by exposing differences and gaps. Suitability, risk and commercial priorities still need the appropriate review."
---

**Short answer:** Compare quotation totals only after aligning the required quantities, service periods and responsibilities. Separate one-off and recurring amounts, and keep unknown costs visible. A normalisation worksheet should reveal whether offers are comparable, rather than create a precise equivalent price from unsupported assumptions.

## Which outcome is the customer comparing?

A customer forwards a competitor proposal and asks why your offer costs more. The visible totals may include different service durations, setup work or responsibilities. Reducing your price before examining those differences can answer the wrong question.

Define the required outcome and comparison horizon first. A twelve-month operational service should not be compared with six months of access and no implementation as though both deliver the same result.

Use only information legitimately available for review. Do not invent competing terms, claim access to confidential supplier information or present an incomplete document as the full offer.

## What does the quotation structure establish?

Odoo's [quotation documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes product lines, quantities and sections. Those fields provide a structure for recording an offer. They do not establish that another supplier's differently named line is equivalent or that missing work is included.

The worksheet is vendor-independent. It is not a claim that standard Odoo automatically normalises external proposals or determines the best supplier.

For required-versus-optional work within one proposal, use the separate [quote dependency guide](/blog/2027/01/19/crm-quote-dependencies-validate-optional-and-required-items/).

## Worked example: eight thousand versus five thousand

Two fictional offers concern the same stated service capacity. Offer A totals 8,000: setup of 2,000 and twelve months of service at 6,000. Offer B totals 5,000: setup of 1,000 and six months of service at 4,000.

| Comparison item | Offer A | Offer B | Review result |
| --- | --- | --- | --- |
| Initial total | 8,000 | 5,000 | B has a lower initial amount |
| Setup | 2,000 | 1,000 | Check deliverables before comparing |
| Service duration | Twelve months | Six months | Different period |
| Following six months | Already inside the stated term | Not evidenced | Obtain the relevant terms |
| Capacity and support | Stated scope to verify | Stated scope to verify | Do not infer equivalence from names |

If B's following six months were another 4,000, the illustrative first-year sum would be 9,000. That is an analytical scenario, not B's confirmed price. The real comparison remains incomplete until renewal and scope evidence are obtained.

Doubling B's total to 10,000 would also be inappropriate because it repeats the one-off setup assumption. The worksheet helps identify the question; it does not manufacture the answer.

## Copyable normalisation worksheet

Use one row for each requirement that could change the choice:

| Required item | Common quantity or period | Offer A evidence | Offer B evidence | Difference or unknown | Decision owner |
| --- | --- | --- | --- | --- | --- |
| [Deliverable] | [Unit and horizon] | [Reference, inclusion and amount] | [Reference, inclusion and amount] | [Supported difference or missing evidence] | [Reviewer] |

Keep a separate section for assumptions. Label an amount as confirmed, calculated from confirmed terms, hypothetical or unknown. Do not add unknown figures to a grand total that appears contractually priced.

A comparison can remain useful with unresolved rows if it tells the reader what needs clarification before a decision.

## Which differences resist arithmetic normalisation?

Response coverage, implementation responsibility and acceptance conditions may differ qualitatively. A cheaper service with a different response commitment is not necessarily worse, but it is not equivalent merely because the same number of users is listed.

Likewise, a supplier may require the customer to prepare data or provide equipment. That responsibility can matter even when the customer cannot assign it a reliable monetary amount yet. Preserve the dependency rather than hiding it behind an estimated saving.

Do not compare tax treatment, foreign exchange or accounting recognition without the relevant evidence and specialist scope. The fictional arithmetic here uses one currency and one stated amount basis, with no tax analysis.

## How should the sales response use the sheet?

Explain the supported differences calmly. Ask a precise clarification where the competing offer is incomplete. Avoid asserting that a competitor omitted something simply because the page supplied does not mention it; it may appear elsewhere.

If the customer confirms a narrower requirement, assess whether your own scope should change. If both offers are genuinely comparable, the authorised commercial owner can decide the pricing response.

Keep the comparison evidence and the revised offer distinct so a later reviewer can see which assumptions became confirmed terms.

## What should acceptance demonstrate?

Test unequal durations, a one-off charge, an ambiguous inclusion and a genuinely equivalent line. Another reviewer should reproduce the known arithmetic and identify every unresolved assumption.

The result should support a transparent comparison, not guarantee a lower whole-life cost or select a winner from price alone. A useful sheet makes uncertainty more visible where the documents do not yet support equivalence.

*Primary source scope reviewed on 15 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
