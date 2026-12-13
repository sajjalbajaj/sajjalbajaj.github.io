---
layout: post
title: "CRM Discount Approvals: Recheck the Offer After a Change"
date: 2026-12-27 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Sales", "Customer Management", "Sales Management", "Best Practices", "ERP Implementation"]
hub: sales
description: "Review CRM discount approvals against the offer that will be sent. Test quantity, scope and price changes so earlier permission is not silently reused."
faqs:
  - q: "Does approving one quotation approve every later revision?"
    a: "No. Agree which changes require another review and verify how the implementation enforces or exposes that decision. An old approval event may concern different inputs."
  - q: "Can Odoo Studio support button approval rules?"
    a: "Its official documentation describes approval steps and conditions for actions performed through a button. Check applicability, configured paths and the installed setup before relying on it."
  - q: "Should a percentage-only discount limit be assumed sufficient?"
    a: "No. The business may also care about amount, scope and other conditions. Define the authority policy explicitly rather than infer it from one percentage field."
---

**Short answer:** Connect a CRM discount approval to the offer inputs it actually covers. Check which quantity, scope, price and commercial conditions were reviewed, then compare them with the proposed release. A previous approval event does not prove that a materially changed quotation remains within the same authority.

## What does the approver need to decide?

A manager may be authorising a percentage, a maximum concession amount or a specific proposal under defined circumstances. These are different decisions. If the workflow records only an approval label, users may apply the permission more broadly than the manager intended.

Write the policy in operational terms before configuring it. Name the proposed action, the data the reviewer must see and the changes that should require another decision. This guide does not prescribe a universal commercial authority limit; the numeric examples are illustrative.

## Which implementation capability is documented?

Odoo 20's [Studio approval guidance](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) describes approval steps and conditions attached to button actions. Verify the button, model, users and other release paths in the actual environment. Do not assume that one configured button protects every alternative route or automatically invalidates every approval after any field edit.

For a custom CRM-to-Sales handoff, demonstrate how the reviewed inputs remain associated with the offer released. That may require additional configuration or a controlled manual check. State the residual human responsibility rather than presenting an avatar or status as complete evidence.

## What does a changed-quantity example show?

An illustrative offer has a base amount of 10,000. A reviewer permits a ten percent concession on that defined proposal, equivalent to 1,000. Later the salesperson doubles the quantity and retains the same percentage. The concession amount is now 2,000 on the new base.

If the manager intended a maximum 1,000 exception, the later quotation needs another decision. If the policy explicitly permits ten percent regardless of the amount within another reviewed boundary, the conclusion may differ. The application cannot resolve an unstated authority policy merely by calculating the percentage correctly.

Contrast a clerical correction that does not change the reviewed commercial substance. The business may decide that a new approval is unnecessary, while still retaining an understandable revision trail. Requiring every minor edit to restart a complex chain can create workarounds and poor compliance with the process.

## Which inputs deserve a change review?

| Changed input | Why it can matter | Evidence to compare |
| --- | --- | --- |
| Quantity or base amount | Concession value can change | Reviewed versus released calculation |
| Product or service scope | Different margins or obligations may apply | Current scope and exception basis |
| Customer or entity | Permission may be account-specific | Approved buyer context |
| Payment or delivery condition | The commercial trade-off can change | The actual terms reviewed |
| Proposal revision | Earlier approval may refer to obsolete content | Reliable revision or captured-input reference |

Do not treat the table as proof that all these fields are monitored automatically. Agree the required controls and verify them in the chosen implementation.

## How should delegation and absence be handled?

Identify who may cover an unavailable approver, the period and the scope of that authority. Do not replace named review with shared credentials. Where the application supports delegation, test both the authorised case and the end of the temporary arrangement.

Keep the person approving distinguishable from the person performing the final action where the policy requires it. Some operating models permit the same person; others need separation. Configure and test the agreed rule rather than importing another organisation's approval pattern without a reason.

## What should acceptance test?

Use a normal approved offer, a higher quantity, a changed customer and an alternative release route. Ask the approver to explain exactly what was reviewed and the salesperson to show that the released document matches it.

Test a rejection and a subsequent corrected proposal too. A rejected request should not remain a hidden blocker after an authorised new decision, while an unrelated edit should not silently erase the rejection's meaning. Inspect the supported event records and actual customer document together.

## How can the team review recurring exceptions?

Look for offers repeatedly returned because of missing scope, unexplained amounts or unclear approver authority. These may point to a weak pricing model or an overly broad rule rather than individual user error.

For the origin of a price, read [price-book provenance](/blog/2026/12/20/crm-price-books-explain-the-price-behind-an-offer/). For released document identity, use [quotation revision control](/blog/2026/11/14/odoo-quotation-revision-acceptance/). The approval is useful when another person can connect the authority, inputs and resulting offer.

*Source review: 12 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
