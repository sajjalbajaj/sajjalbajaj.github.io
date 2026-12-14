---
layout: post
title: "CRM Parallel Pipelines: Separate Different Buying Motions"
date: 2027-01-17 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Sales Management", "Sales", "Planning", "Reporting", "Customer Management", "Team Communication", "Best Practices"]
hub: sales
description: "Separate CRM pipelines when buying processes genuinely differ. Compare stage evidence, owners and reporting before creating another board for the team."
faqs:
  - q: "Does every product or sales team need its own pipeline?"
    a: "No. Separate pipelines are useful when the buying process and stage evidence materially differ. Product labels or team preferences alone may be better handled through filters and ownership."
  - q: "Can identical stage names mean different things in two pipelines?"
    a: "Yes. A proposal stage in a repeat-order process may differ from a solution-design process. Define the entry and exit evidence so combined reporting remains interpretable."
  - q: "Does a new board fix a slow sales process?"
    a: "Not by itself. A separate board can improve clarity, but missing decisions, ownership or customer evidence remain process problems."
---

**Short answer:** Create a separate CRM pipeline when the buying motion requires materially different decisions, evidence or ownership. Compare the actual process before adding another board. If two teams follow the same qualification and commercial steps, filters or clearer responsibility may solve the problem with less fragmentation.

## Which differences matter operationally?

A repeat customer ordering a known service and a new customer designing a complex implementation may need different commercial journeys. The first may require confirming quantity, availability and a valid price. The second may require discovery, feasibility, scope and several approvals.

A board that forces both through identical labels can encourage meaningless stage updates. Equally, separate boards for every salesperson can make management reporting difficult without improving customer work.

Write the decision sequence for each buying motion. Identify which evidence establishes progress and which role makes the next decision. A useful distinction concerns the process, not merely the colour of the cards.

## What can the product structure support?

Odoo's [sales team documentation](https://www.odoo.com/documentation/20.0/applications/sales/crm/pipeline/manage_sales_teams.html) describes teams and related configuration. That is a building block for organising work, not a guarantee that a new team or view automatically creates a well-defined buying process.

Verify how stages, views, permissions and reporting are scoped in the deployed system. Avoid assuming that two visually separate boards prevent the same opportunity appearing twice or that they automatically share consistent metric definitions.

This article concerns the decision to separate processes, rather than a click-by-click pipeline setup recipe.

## How would two different motions be compared?

Consider an illustrative supplier with replacement-part sales and engineered installations:

| Decision | Repeat replacement order | Engineered installation |
| --- | --- | --- |
| Requirement | Confirm known item and quantity | Establish operating need and constraints |
| Feasibility | Check suitability and availability | Review technical solution and site conditions |
| Proposal | Apply appropriate commercial terms | Agree scope, dependencies and assumptions |
| Customer decision | Purchase confirmation | Defined approvals and commercial acceptance |
| Handover | Fulfil the confirmed order | Transfer accepted scope and delivery obligations |

The motions can share account information without pretending their stages mean the same thing. A customer can legitimately have one opportunity in each if the requirements are distinct.

## When is a separate pipeline unnecessary?

If the difference is only product category, region or salesperson, check whether existing filters and ownership provide the needed view. Repeating the same process across many boards creates configuration and training work and can fragment the account relationship.

Ask whether the stage evidence differs. If both processes require the same qualification, proposal and acceptance conditions, a separate board may add navigation without changing the actual decision.

Also inspect whether the requested split is hiding an ownership dispute. A new pipeline does not decide who may contact the customer, approve an exception or manage a shared account.

## How should combined reporting work?

Do not add stage counts as if the same label establishes the same maturity. A “proposal” in a rapid repeat-order motion may be much closer to completion than a preliminary design proposal.

Define common reporting milestones only where the underlying evidence is genuinely comparable. Keep process-specific measures where necessary. A combined management view can show totals and separate process distributions without forcing a false equivalence.

For opportunities moving between motions, define whether the original requirement is being reclassified or whether a new distinct requirement exists. Preserve the history and avoid counting a transfer as newly generated demand.

## What happens at the handover between processes?

A replacement enquiry can reveal a broader installation need. Confirm that new requirement before creating another opportunity. Link the relevant context and assign a receiving owner, while keeping the original replacement work understandable.

Do not automatically copy the full value into both pipelines. Decide which record owns each commercial outcome and how any shared visibility should be labelled.

## What evidence supports the separation?

Walk through representative requirements from each motion, including a crossover case. Confirm that users can explain the current stage, required evidence and next owner without relying on the board name alone.

Review how management totals treat shared accounts and transfers. The useful result is clearer decision-making and ownership for genuinely different buying processes. It does not guarantee faster sales, justify unlimited boards or replace the discipline of recording why a customer requirement progressed.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
