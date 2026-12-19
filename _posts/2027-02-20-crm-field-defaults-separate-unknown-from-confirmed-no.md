---
layout: post
title: "CRM Field Defaults: Separate Unknown From Confirmed No"
date: 2027-02-20 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Reporting", "Sales Management", "Planning", "Data Quality", "Customer Management", "Team Communication", "Best Practices"]
hub: sales
description: "Keep unknown CRM answers separate from confirmed no values. Test defaults, imports and reports with a three-state worksheet before automating decisions."
faqs:
  - q: "Is an unchecked checkbox always a confirmed no?"
    a: "No. It may be a default or an unanswered question. Define what the field means and how the answer is established in each creation path."
  - q: "Should every yes-or-no field become a three-state field?"
    a: "No. Use the states the business decision genuinely needs. Some values are truly binary, while others need unknown or not applicable to avoid false answers."
  - q: "Does changing the field design repair old records?"
    a: "Not automatically. Existing values may lack evidence of whether anyone answered the question. Review their migration treatment separately rather than relabelling all defaults as confirmed responses."
---

**Short answer:** Distinguish a confirmed negative answer from a question nobody has answered before choosing CRM defaults. Where the decision needs it, model unknown and not applicable explicitly. Then test manual creation, forms, imports and reports so an untouched default cannot silently become evidence about a customer.

## Which question is the field answering?

A team creates a field labelled “customer requires installation”. An unchecked box might mean the buyer explicitly declined installation, the salesperson has not asked, or the product does not need it. Those meanings lead to different quotation and follow-up decisions.

Start with the decision that consumes the answer. If “no” removes installation from the proposal, an unknown answer should not trigger the same action merely because both look empty on the form.

This is different from [retiring an obsolete field](/blog/2027/01/28/crm-field-retirement-find-reports-and-rules-still-using-it/). The task here is defining the meaning of a live value before defaults and reporting manufacture a certainty.

## What does the product field type support?

Odoo's [Studio fields documentation](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes a checkbox as true or false and a selection field as one value from predefined choices. These are technical representations. They do not determine whether a negative business answer was actively confirmed.

A proposed three-state answer may need a supported selection design rather than a simple checkbox. The exact field, permissions, defaults and integration mapping need deployment review. No claim is made that every existing field can be changed safely in place.

## Fictional example: an installation question

A fictional equipment seller wants to know whether installation is required. Its new enquiry form does not ask that question, but imported records receive an unchecked checkbox. A report labels all those customers “installation not required”.

| Record path | Evidence available | Defensible business state | Unsafe interpretation |
| --- | --- | --- | --- |
| Buyer explicitly declines installation | Dated answer | Confirmed no | None if scope remains the same |
| New form never asks | No answer | Unknown | Buyer declined |
| Product has no installation service | Approved applicability rule | Not applicable | Buyer declined |
| Buyer requests installation | Dated requirement | Confirmed yes | Default or inference only |

The report's negative total is therefore not a reliable customer preference measure. The fault lies in the meaning assigned to the value, even if every import technically succeeded.

## Copyable answer-state contract

| State | Business meaning | Evidence required | Permitted action | Creation/default treatment | Report label |
| --- | --- | --- | --- | --- | --- |
| Yes | [Confirmed requirement] | [Appropriate source] | [Include/review] | [No unsupported default] | [Confirmed yes] |
| No | [Confirmed absence] | [Appropriate source] | [Exclude within scope] | [Do not infer from untouched field] | [Confirmed no] |
| Unknown | [Not established] | [Gap identified] | [Clarify or use bounded provisional action] | [Initial state if appropriate] | [Unknown] |
| Not applicable | [Question does not fit] | [Defined rule] | [Relevant alternative] | [Approved derivation] | [Not applicable] |

Use only the states required by the actual question. The fourth row is not a universal requirement. If applicability changes with the product or scope, preserve that dependency rather than treating it as a permanent customer characteristic.

## What should be checked across entry paths?

Create one test record through the normal screen, one through the customer form and one through the import or integration route actually in scope. Inspect the stored value and resulting business action, not just the visible label.

Test a missing column separately from an empty cell where relevant. Odoo's [import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) distinguishes absent fields from explicitly empty values. That makes the exact upload mapping important when applying a state contract.

## How should existing records be handled?

Do not convert every old false value into confirmed no. Identify what evidence the previous process retained. Where the original answer cannot be established, record an appropriately bounded legacy state or review action under the approved migration design.

Check reports, templates and workflows that consume the value. A clearer form does not help if an external export still maps unknown to no.

## What evidence accepts the design?

A reviewer should be able to trace each state to its meaning, observe the permitted action and identify unknown answers in reporting. Include a later customer change so that a previous confirmed answer does not become permanent truth.

The result is a faithful representation of what is known. It does not guarantee customers will answer every question or justify collecting information without an understood business purpose.

*Primary source scope reviewed on 19 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
