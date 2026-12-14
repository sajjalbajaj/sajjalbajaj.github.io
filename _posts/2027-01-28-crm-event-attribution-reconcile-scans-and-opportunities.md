---
layout: post
title: "CRM Event Attribution: Reconcile Scans and Opportunities"
date: 2027-01-28 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Events", "Marketing", "Reporting", "Lead Management", "Best Practices"]
hub: sales
description: "Reconcile event scans with CRM people, requirements and opportunities. Preserve attendance evidence without treating every badge as a qualified lead."
faqs:
  - q: "Does scanning an event badge prove buying interest?"
    a: "No. It can establish attendance or an interaction under the event process. A relevant requirement and permission for the intended follow up need their own assessment."
  - q: "Does Odoo generate CRM leads from events?"
    a: "Its Events documentation describes configurable lead generation triggers and per-attendee or per-order creation. A generated record does not by itself establish qualification or causal sales attribution."
  - q: "Can the event receive credit for an existing opportunity?"
    a: "It may be recorded as a relevant interaction under a defined attribution approach. Distinguish influenced existing work from genuinely new demand and avoid adding the same sale twice."
---

**Short answer:** Reconcile event capture through unique people, actual requirements and resulting CRM work before reporting event-generated opportunities. Preserve what the scan or registration establishes without turning attendance into buying intent. An existing customer visiting a stand can be a useful interaction without becoming a newly acquired lead or a second credited sale.

## What did the event system capture?

A registration, entrance badge scan, stand conversation and requested demonstration are different events. A file called “event leads” may combine all of them, including repeated scans and existing contacts.

Identify the capture point and its meaning. Was the person attending the event, visiting the stand or explicitly requesting a product discussion? Keep that evidence distinct from later salesperson qualification.

The applicable contact and privacy process still needs to determine the appropriate follow up. Possession of a scanned address alone should not be treated as permission for every possible campaign.

## What does the documented feature create?

Odoo's [event lead generation guidance](https://www.odoo.com/documentation/20.0/applications/marketing/events/promote_monetize/lead_generation.html) documents configurable triggers and per-attendee or per-order lead creation. Those rules define record creation conditions; they do not prove a buying requirement or that the event caused a later sale.

Verify the deployed trigger, filters and record type. A generated opportunity under a configuration rule can still need qualification before it belongs in a credible forecast.

This article addresses offline event reconciliation, separate from choosing a general multi-touch credit model.

## How can scan counts overstate new demand?

Consider an illustrative trade event with 300 scan records. After reconciling repeat scans, there are 220 distinct people. Some are existing contacts, some are suppliers and some represent the same buying team. Twenty conversations identify requirements needing assessment, and eight become distinct opportunities after review.

The report should not label all 300 scans as qualified leads. Equally, an existing contact's conversation can be valuable without being counted as newly acquired. These invented counts illustrate record grain, not conversion benchmarks or a customer result.

Preserve the bridge from capture to qualification so the difference is explainable rather than hidden by changing labels.

## Which relationships need reconciliation?

Use an event evidence bridge:

| Record | Question it answers |
| --- | --- |
| Registration or scan | What event interaction was recorded? |
| Identified person | Who is known, subject to appropriate matching? |
| Account relationship | Existing customer, prospect, supplier or unresolved identity? |
| Expressed requirement | What specific need was discussed? |
| CRM opportunity | Which distinct buying decision is being managed? |
| Attribution reference | New origin, later influence or insufficient evidence? |

Matching by name alone can combine different people. Matching by company alone can combine several legitimate buying decisions. Use the supported identifiers and reviewed context appropriate to the action.

## What about an opportunity already open before the event?

Record the event conversation against the relevant existing work where the relationship is established. Do not create another opportunity merely to make the event report show generated pipeline.

If the conversation reveals a genuinely separate requirement, create appropriate new work with its distinction clear. The event can then have a supported origin relationship to that requirement without claiming ownership of unrelated account value.

Keep influenced and generated measures separate. An existing deal and a new event-origin deal can both be relevant to the event review, but their additive totals need a defined basis.

## How should missing evidence appear?

A scan without conversation notes can remain an attendance or capture record rather than an invented qualification. A salesperson's later recollection may add context, but record it as such with an appropriate date.

Do not backfill every later sale's source with the event name merely because the buyer attended. Preserve unknown or conflicting origin where the evidence cannot establish it.

Reconcile any external event platform and CRM import so repeat files do not create another set of people or opportunities. Verify actual duplicate handling rather than assuming it from matching totals.

## What evidence accepts the process?

Test a repeated scan, an existing contact, two people on one buying team, an unrelated supplier and a conversation linked to an existing opportunity. Inspect both the resulting customer work and the event report.

The useful outcome is a credible bridge from observed event interaction to managed commercial requirements. It does not prove incremental event return, establish universal marketing permission or turn every attendee into a qualified buyer.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
