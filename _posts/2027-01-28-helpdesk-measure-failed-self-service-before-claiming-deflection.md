---
layout: post
title: "Measure Failed Self-Service Before Claiming Deflection"
date: 2027-01-28 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Customer Support, Website, Knowledge, Reporting, Data Analytics, Quality, Best Practices]
hub: services
description: "Measure support self-service through tasks and unresolved journeys. Distinguish useful answers from abandonment before claiming fewer tickets as success."
faqs:
  - q: "Does leaving a help page without opening a ticket prove the issue was solved?"
    a: "No. The person may have found an answer, postponed the task, changed channel or given up. Treat the outcome as unknown unless suitable evidence supports a stronger conclusion."
  - q: "Can lower ticket volume mean self-service became worse?"
    a: "It can. A broken contact route or excessive effort can reduce recorded requests while leaving customers unresolved. Review task outcomes and access to help alongside volume."
  - q: "Should every article visit be counted as a completed support transaction?"
    a: "No. Define what the customer was trying to do and what evidence would support completion. Informational browsing and a verifiable task have different measurement limits."
---

**Short answer:** Measure self-service against the customer's intended task and the evidence of a useful outcome, not simply the absence of a new ticket. Review failed searches, unclear answers, blocked contact routes and repeat journeys. Where resolution cannot be observed appropriately, report uncertainty instead of counting every exit as successful deflection.

## How does a quiet support queue conceal failure?

Consider an illustrative customer trying to correct an order reference. Search returns a vaguely related article. The article's contact link leads to a form that demands the very reference the customer cannot find. They leave without submitting.

The analytics show an article view and no ticket. A dashboard calls that a deflected contact, while the customer remains unable to complete the task.

The problem is not that every visitor should create a ticket. It is that no-contact behaviour has been assigned a successful meaning without evidence. This article focuses on that measurement decision, rather than the portal's case-history design.

## What outcome is self-service intended to support?

Choose a specific customer task. Finding approved guidance, retrieving a document and completing a change are different outcomes. Some can have a supported completion event; others need appropriately gathered feedback or research to understand usefulness.

| Journey evidence | What it can and cannot establish |
| --- | --- |
| Search submitted | A query was made, not that results answered it |
| Result opened | Content was reached, not that it was applicable |
| Article read event | An interaction occurred, not that the issue was resolved |
| Task confirmation | The defined task completed, subject to the event's actual meaning |
| Contact started | Help was sought, not necessarily submitted |
| Exit without contact | The observed journey ended with an uncertain outcome |

Do not join unrelated visits into one apparent success. A customer can return later, use another channel or ask a colleague. Measurement boundaries should be stated rather than assumed.

## What does service-measurement guidance contribute?

The GOV.UK Service Manual's [completion-rate guidance](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate) stresses defined starts and ends and includes failed or partial transactions in the relevant denominator. It also distinguishes transactions from general advice and ordinary website visits.

That distinction is useful here: reading a support article is not automatically a completed transaction. Apply a task-appropriate measurement design rather than importing a government transaction formula unchanged into every knowledge page.

The [Odoo 20 Help Center documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/help_center.html) describes Helpdesk integration with Knowledge, Forums and eLearning. Those capabilities can provide information routes; their availability does not establish measured issue resolution or automatic contact deflection.

## How should failed journeys be investigated?

Review representative tasks and points where people lose a useful next step. Look for empty or irrelevant search results, instructions that do not match the customer's product, inaccessible attachments and forms whose requirements prevent the intended request.

Use proportionate, approved evidence collection. Avoid recording passwords, sensitive free-text queries or complete customer details in a broad analytics stream. A measurement plan should identify what events are necessary and who may review them.

Combine quantitative signals with appropriately conducted task walkthroughs or feedback. A high exit rate can identify a question to investigate; it does not independently explain the customer's reason for leaving.

## What happens in the missing-reference example?

The reviewer follows the task from search into the article and contact form. The journey exposes a circular requirement: the fallback demands the information the customer needs help obtaining.

The service owner defines an appropriate assisted route and reviews the article's applicability. The proposed change is tested with a fictitious customer task before the team claims a better outcome.

A lower ticket count would not be the acceptance criterion. The useful evidence is that the customer can find the reference or reach an appropriate help route without the circular blocker.

## How should deflection claims be bounded?

State the actual definition and evidence used. If the measure is “sessions with an article view and no observed contact within a stated window”, label it as that observed pattern, not as confirmed resolutions.

Separate supported completions, reported usefulness and unknown outcomes where the data allows. Feedback also has limits: respondents may differ from nonrespondents, and a positive article rating may not establish completion of the underlying task.

The existing [satisfaction-response guide](/blog/2027/01/05/helpdesk-read-satisfaction-scores-with-their-response-base/) explains why the responding population matters. Apply the same caution when using a small set of article ratings to describe every visitor.

## What should be checked after an improvement?

Compare the same task and population definitions over a suitable period. Review search reformulation, assisted contacts, repeat attempts and supported completions together. A new article can increase contacts initially by making the correct route easier to find.

Check channel shifts. Fewer portal tickets alongside more calls about the same task may indicate movement rather than resolution. Do not assume every change in contact volume was caused by the self-service content.

The [portal-history guide](/blog/2026/12/30/helpdesk-show-customers-the-right-case-history/) addresses continuity once a case exists. A usable self-service journey must also give unresolved customers an honest path into that owned support process.

## What makes the measurement ready to use?

Rehearse a successful task, irrelevant search, inaccessible answer, blocked fallback and return visit using fictitious records. Confirm which outcomes the events distinguish and which remain unknown.

The final report should make those limits understandable to decision-makers. Self-service is useful when it helps customers make progress; an unsubmitted ticket is insufficient evidence that this happened.

*Official service-measurement and Odoo references reviewed on 13 December 2026. Journeys are illustrative; no customer tracking, live portal change or measured deflection improvement was performed.*
