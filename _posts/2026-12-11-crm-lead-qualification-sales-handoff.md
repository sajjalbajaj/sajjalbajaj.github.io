---
layout: post
title: "CRM Lead Qualification: Agree When Sales Takes Over"
date: 2026-12-11 08:00:00 +0530
tags: [CRM, Odoo, Odoo 20, Sales, Lead Management, Sales Management, Customer Management, Best Practices]
hub: sales
description: "Define CRM lead qualification and a clear sales handoff. Decide what evidence is needed, who accepts the enquiry and how rejected leads remain accountable."
faqs:
  - q: "When should a lead become an opportunity?"
    a: "When the team has enough evidence of a relevant customer need and an agreed next commercial step to justify active sales work. Define that threshold for the business rather than treating every enquiry as a deal."
  - q: "Are MQL and SQL stages required by Odoo CRM?"
    a: "No. Marketing qualified lead and sales qualified lead are business classifications. If used, agree their meanings and map them to the installed workflow instead of assuming they are universal Odoo stages."
  - q: "What should happen when sales rejects a lead?"
    a: "Record why, identify who owns any clarification or later contact, and keep a reviewable outcome. Rejection should not leave the enquiry without a responsible person."
---

**Short answer:** A useful lead qualification process establishes whether an enquiry belongs with active sales, needs more information or should leave the pipeline. Agree the evidence required and have the receiving salesperson accept the next action. Moving a record to a new stage does not prove that the handoff occurred.

## What does qualification actually decide?

An enquiry can be genuine without being ready for a proposal. A buyer may be researching options, asking for support or checking availability without a defined requirement. Giving each enquiry an optimistic deal value creates a busy pipeline while making prioritisation harder.

Choose a qualification threshold appropriate to the sales motion. For a distributor, that could include the product need, approximate quantity and delivery region. For a consulting project, it may require the business problem, stakeholders and a realistic discovery conversation. These are examples of operating policy, not a universal list of mandatory CRM fields.

In Odoo 20, [leads can be enabled as an optional qualification step](https://www.odoo.com/documentation/20.0/applications/sales/crm/acquire_leads/convert.html) before creating opportunities. A team with a simple enquiry process may not need that additional layer. Confirm the installed workflow rather than adding a lead stage just because another company uses one.

## What should the receiving salesperson know?

Use a short handoff record that answers practical questions:

* Who contacted the business, and which company or household do they represent?
* What outcome are they seeking, in their own terms?
* What has been confirmed, and what remains an assumption?
* What communication has already been sent?
* Who agreed the next action, and when is it due?

Do not require sensitive information that has no role in deciding the next commercial step. Keep optional enrichment separate from the minimum needed to respond intelligently.

If the organisation uses MQL and SQL labels, write their definitions beside the workflow. A marketing qualification might indicate relevance and engagement; sales acceptance should indicate that somebody has reviewed the enquiry and accepted responsibility. Neither label, on its own, demonstrates buying intent.

## How do you handle the acceptance decision?

I recommend three explicit outcomes: accepted for active sales, returned for clarification, or closed with a documented reason. For clarification, identify the missing fact and the person obtaining it. For closure, distinguish a duplicate, an irrelevant request and a prospect whose timing is wrong.

Set a locally agreed review interval based on enquiry volume and staffing. Do not describe this internal target as an automatic CRM SLA unless that enforcement has actually been implemented and verified.

Keep responsibility with the originating team until the recipient accepts, or use another clear rule that leaves no ownership gap. Temporary cover should have the same acceptance requirement as a permanent transfer.

## What does an illustrative handoff reveal?

A website enquiry requests “a system for three warehouses”. The initial team enters a large potential value and marks it qualified. The salesperson discovers that the caller wanted only advice about an existing product and has no project under consideration.

The failure was not that the salesperson failed to close. The handoff converted an ambiguous enquiry into a commercial assumption. A better record would preserve the original request, identify the question still unanswered and schedule a short clarification before creating a valued opportunity.

Now consider a second enquiry with a confirmed stock visibility problem and an agreed discovery meeting. It can be accepted even though the final budget is unknown. Qualification should establish a justified next step, not pretend every uncertainty has been removed.

## Which measures help improve the process?

Track acceptance, clarification and rejection outcomes by source and reason. Review a sample of rejected enquiries with both teams. A high rejection rate can indicate poor targeting, but it can also indicate incompatible definitions or a salesperson declining viable work because capacity is limited.

Assess response continuity as well. A lead can meet every qualification field yet still be neglected if nobody acknowledges the handoff. Odoo's [activities and activity plans](https://www.odoo.com/documentation/20.0/applications/sales/crm/optimize/utilize_activities.html) can support the next actions; they do not substitute for the conversation itself.

## What should you change when qualification becomes paperwork?

Remove questions whose answers never affect routing, acceptance or the next conversation. Keep specialist discovery where it belongs rather than asking an initial enquiry handler to complete a technical assessment. Revisit the threshold when the business adds a new product or changes its customer market.

For existing deal transfers, use [CRM ownership handovers](/blog/2026/11/13/odoo-crm-lead-ownership-handover/). For the overall process, see [CRM pipeline setup](/blog/2026/09/24/how-to-set-up-crm-pipeline-odoo/).

*Odoo 20 lead conversion and activity documentation reviewed on 10 December 2026. The acceptance rules and enquiry examples are recommendations, not claimed default automation or customer results.*

Discuss your qualification and handoff requirements through [Odoo consulting](/services/odoo-consulting/).
