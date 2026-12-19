---
layout: post
title: "CRM Distributor Enquiries: Distinguish Stock and Projects"
date: 2027-02-18 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Customer Management", "Planning", "Data Quality", "Documents", "Team Communication", "Best Practices"]
hub: sales
description: "Separate distributor stock enquiries from customer projects in CRM. Reconcile overlapping quantities and quotation references before forecasting demand."
faqs:
  - q: "Should stock replenishment and end-customer projects use separate accounts?"
    a: "Not necessarily. They can belong to the same distributor account while representing different buying requirements. Preserve the account identity and distinguish the demand."
  - q: "Can distributor demand and end-customer demand be added together?"
    a: "Only after checking whether they represent independent purchases. The distributor\u2019s stock order may already include units intended for the named project."
  - q: "Must separate buying motions always have separate pipelines?"
    a: "No. Choose the smallest supported design that makes their requirements and reporting clear. A separate pipeline is one possible design, not the starting assumption."
---

**Short answer:** Distinguish a distributor's stock enquiry from a named end-customer project using the actual demand and purchasing evidence. Before forecasting both, check whether one quantity already includes the other. Separate opportunity references can be useful, but they do not by themselves prove two independent future sales.

## Why does the distributor account create ambiguity?

A regular distributor asks for stock pricing while its project team requests a quotation for a particular installation. Both messages come from the same company. One may describe a replenishment decision; the other may depend on an end buyer's approval.

The buying conditions differ, but their quantities can overlap. If the account manager forecasts the full stock request and the project salesperson forecasts the full installation request, the manufacturer may see demand that will never materialise as two orders.

The [parallel-pipeline guide](/blog/2027/01/17/crm-parallel-pipelines-separate-different-buying-motions/) addresses process design. This article instead resolves whether stock and project quantities represent independent demand before the records are counted.

## Which native evidence can be used?

Odoo's [quotation documentation](https://www.odoo.com/documentation/20.0/applications/sales/sales/sales_quotations/create_quotations.html) describes customer quotations and order confirmation. A quotation can identify the offered quantities, but does not automatically prove whether a distributor intends them for inventory or a particular downstream project.

That demand relationship may require a supported extra field, related reference or controlled worksheet. No native channel-demand deduplication or distributor inventory integration is assumed here.

## Fictional example: 80 units that include 30

A fictional manufacturer receives a distributor's request for 80 units of a standard product. A separate project enquiry asks for 30 units for an identified installation. The initial forecast adds them to 110.

During clarification, the distributor explains that the 80-unit request includes the 30 project units if the installation proceeds. The remaining 50 are intended for general stock. The manufacturer must now distinguish the conditional project portion from the other replenishment demand.

| Demand component | Proposed quantity | Dependency | Forecast interpretation |
| --- | --- | --- | --- |
| General stock portion | 50 | Distributor's replenishment decision | Independent of named project under stated evidence |
| Named installation portion | 30 | End-customer project decision | Included in the original 80 request |
| Separate project enquiry | 30 | Same installation | Linked evidence, not another 30 units |

These invented quantities show the overlap. They do not establish a firm order or justify treating all 80 units as committed supply.

## Copyable channel-demand map

| Distributor reference | Demand reference | Product and quantity | Stock or named project | Included in another request? | Buying decision still required | Forecast treatment and source |
| --- | --- | --- | --- | --- | --- | --- |
| [Account] | [Enquiry/quote] | [Units and basis] | [Purpose] | [Reference/quantity/unknown] | [Party and condition] | [Rule and dated clarification] |

Where the distributor cannot confirm the split, retain the uncertainty. A forced allocation invented to make a dashboard tidy is weaker than a clearly bounded estimate. Record whether the relationship concerns all items or only particular lines.

## What should happen to the two quotations?

Preserve their customer-facing purpose and revision status. One may remain an indicative stock offer while the other contains project-specific scope. Decide which reference should be used if the distributor eventually orders and how the unused offer will be treated.

Do not merge quotations merely to remove apparent duplication from a forecast. Different validity dates, prices or delivery assumptions may still matter. The [quotation-chaos use case](/blog/2026/12/14/quotation-chaos-without-crm-distributor/) covers maintaining the current offer across channels; this worksheet links the quantities across otherwise legitimate enquiries.

## Which exceptions change the conclusion?

A distributor may later decide to purchase the full stock quantity regardless of the project outcome. That is new evidence, and the overlap treatment can change. Conversely, a named project can move to another distributor without becoming a second end-customer requirement.

Keep the customer's actual purchasing route separate from your estimate of market demand. An opportunity lost by one channel does not necessarily mean the downstream project was cancelled.

## How should acceptance be demonstrated?

Trace one shared quantity from the distributor request through the project reference to the forecast. Then test an independent project and a later change to the distributor's intention. The total should reflect the defined demand basis without hiding unresolved portions.

The accepted result is an explainable demand picture, not a guarantee of channel stock visibility or order conversion. A CRM record can support a planning decision only when its relationship to the other demand evidence is understood.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
