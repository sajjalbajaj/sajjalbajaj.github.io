---
layout: post
title: "Helpdesk: Define Services Before Building Request Forms"
date: 2026-12-31 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Services, Operations, Customer Support, Task Management, Planning, Implementation, Best Practices]
hub: services
description: "Define requestable IT services by outcome, eligibility and owner. Build a service catalogue that helps users choose and teams deliver the right work."
faqs:
  - q: "Is a service catalogue just a collection of request forms?"
    a: "No. Each entry needs an understood outcome, eligibility, fulfilment owner and completion condition. A form is one route into that service."
  - q: "Should a broken service use the same route as a new service request?"
    a: "Not automatically. Restoring an existing service and requesting a new provision can require different urgency, authority and fulfilment work, even when the same application is involved."
  - q: "Does a generic ticketing system automatically provide a full IT service catalogue?"
    a: "No. Verify request types, audience restrictions, approval and fulfilment capabilities in the actual product. Do not infer them from the presence of a web form."
---

**Short answer:** Define each IT service as an outcome someone is eligible to request, with an owner who can deliver it and a clear completion condition. Then design the catalogue entry and form around the information needed for that work. Keep requests for new provision distinct from reports that an existing service has failed. A catalogue should help users choose correctly before it asks them to fill in fields.

## Why do catalogue forms become a list of departments?

A portal offers categories called “infrastructure”, “applications” and “operations”. An employee needs access to a reporting tool but cannot tell which category owns it. They choose one at random and write the request again after two transfers.

The categories reflect the organisation chart rather than a requestable outcome. Adding descriptions may help, but the deeper task is to define what each service delivers and who accepts the work.

This article covers the catalogue decision. It does not prescribe an ITIL certification approach or claim that one form platform supplies every service-management capability.

## What should a service entry promise?

State what the requester will receive, who can request it, what conditions apply and what is outside its scope. Explain any approval required without presenting submission as approval.

For “request access to the reporting tool”, the outcome might be a decision and, where authorised, provisioned access to a specified role. It should not imply that everyone submitting the form is entitled to administrator permissions.

Identify dependencies that affect delivery. A request can be accepted before all work is complete, but the catalogue should not offer a definite turnaround that ignores approval, licensing or missing information.

## What does a documented service catalogue look like?

Atlassian's [Jira Service Management catalogue guidance](https://support.atlassian.com/jira-service-management-cloud/docs/how-is-a-service-catalogue-used-in-my-it-service-project/) describes request types presented through help centres and tailored to common IT tasks. Its examples distinguish asking for an account from fixing an account problem.

That is a product-specific example of offering understandable choices and collecting fulfilment information. It does not establish equivalent catalogue features in every Helpdesk application.

In an Odoo assessment, a website intake form is one building block. Verify how the requested service, permissions, approval, fulfilment work and customer updates would be represented before describing the result as a complete IT service catalogue.

## Which information belongs in the service definition?

| Definition item | Example decision |
| --- | --- |
| Outcome | Access to an approved reporting role, not unrestricted access |
| Eligible requester | Which staff or authorised sponsors can request it |
| Service owner | Who accepts responsibility for the service definition |
| Fulfilment owner | Who performs the provisioning work |
| Required authority | Who approves the requested level and any cost |
| Completion evidence | Provisioning reference and appropriate verification |

Keep the definition separate from the visible form layout. The form can change without silently altering what the service promises.

Include a route for users who are unsure which service applies. A modest, owned clarification route is preferable to forcing an uninformed choice that sends work into the wrong fulfilment process.

## How does an illustrative access catalogue work?

Consider a fictional wholesaler offering three reporting roles. An employee needs a new role, another reports that yesterday's working access has stopped, and a third asks for a higher level than their current authorisation permits.

A single “reporting issue” form sends all three into one queue with no distinction. A better proposed catalogue describes a new-access request, an existing-access fault and an access-change request in terms users recognise.

The new-access path asks for the intended role and the information required by the approval process. The fault path gathers the symptom and affected context without assuming a fresh approval will restore the service. The change path records the current and requested scope for an authorised decision.

The walkthrough tests whether ordinary users select the intended route and whether fulfilment staff receive enough information to act. No access was provisioned in this example, and no product capability is implied beyond what an implementation verifies.

## How much should the initial form collect?

Ask for information that changes routing, authority or fulfilment. Avoid collecting every detail because another team might need it later. Long forms can encourage guesswork, particularly when employees do not know technical identifiers.

Use clear explanations for fields that are essential. If the service cannot proceed without an asset reference or intended user, explain where the requester can find it or how uncertainty should be recorded.

Do not make a form choice itself grant permission. User-supplied statements can inform a request, but the appropriate authoritative record or approver must support the resulting access decision.

## How should service requests and incidents stay connected?

A request for a new laptop and a fault with an existing laptop may involve the same fulfilment team, but they are different pieces of work. A broken device can require restoration or a workaround before a longer-term replacement is approved.

Link related work where useful while keeping the immediate outcome clear. Do not close the incident merely because a replacement request was submitted, and do not promise procurement completion based on a troubleshooting update.

The service catalogue should explain the right starting point, not force the user to understand every internal dependency.

## What evidence makes the catalogue ready?

Choose several common services and trace each from a user's initial choice through fulfilment. Include an ineligible request, missing information and a request sent to the wrong entry.

Check that the team can explain why the request is complete, declined or waiting. Record unclear choices and repeated transfers rather than measuring success by the number of forms created.

Assign review ownership when a service, supplier or approval policy changes. A catalogue remains useful only while its promises match what the organisation can actually deliver.

For the internal intake boundary, see [separating employee and public support requests](/blog/2026/12/30/helpdesk-separate-employee-requests-from-public-support/).

*Official Atlassian catalogue guidance reviewed on 13 December 2026. The wholesaler example is illustrative; no service or access request was executed.*

For help defining requestable outcomes and practical fulfilment, see [consulting services](/services/).
