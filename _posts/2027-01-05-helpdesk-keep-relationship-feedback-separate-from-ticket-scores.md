---
layout: post
title: "Separate Relationship Feedback From Ticket Scores"
date: 2027-01-05 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Surveys, Analytics, Customer Management, Customer Support, Reporting, Quality, Best Practices]
hub: services
description: "Choose customer surveys by the decision they support. Keep relationship NPS, experience feedback and ticket satisfaction distinct when reviewing service."
faqs:
  - q: "Is NPS always a relationship survey?"
    a: "No. Bain distinguishes relationship and experience NPS, as well as competitive benchmarking. State which approach is used instead of treating every recommendation question as the same measure."
  - q: "Can a low relationship score prove that the last support agent performed poorly?"
    a: "No. The response may reflect the broader product, commercial relationship or earlier experiences. Review the respondent's explanation and relevant evidence before assigning a cause."
  - q: "Can ticket satisfaction and NPS be combined into one percentage?"
    a: "Not meaningfully without a separately justified model. Their questions, scales and populations differ; report them distinctly and explain what each can inform."
---

**Short answer:** Choose a feedback measure for the decision you need to make. Ticket satisfaction concerns a defined support experience; relationship feedback concerns the broader customer relationship. NPS can be used in different survey contexts, so state its purpose, timing and population rather than assuming its meaning from the score alone. Keep the resulting measures separate and connect comments to an appropriate follow-up owner.

## Why can two customer scores point in different directions?

A customer rates a support interaction positively because the agent explained a limitation clearly. The same customer gives low relationship feedback because the product repeatedly fails to meet a business need.

Those responses are not contradictory. They concern different questions. Treating the low relationship score as evidence of poor handling would miss the product issue; treating the positive interaction rating as evidence of a healthy relationship would miss it too.

The design task is to preserve those distinctions in collection, reporting and action.

## What does NPS actually calculate?

Bain's [NPS measurement guidance](https://www.netpromotersystem.com/about/measuring-your-net-promoter-score) describes a zero-to-ten recommendation scale. The score subtracts the percentage of detractors, scoring zero to six, from promoters, scoring nine or ten. Responses of seven or eight remain part of the respondent base but are neither group in that subtraction.

The formula does not explain why a person answered as they did. It also does not turn a response into evidence about a specific ticket unless the survey's actual context supports that interpretation.

Do not convert a three-choice support rating into NPS by relabelling categories. It is a different measurement design.

## Why must the survey context be stated?

Bain's [three types of Net Promoter feedback](https://www.netpromotersystem.com/about/three-types-of-net-promoter-scores/) distinguishes competitive, relationship and experience approaches. Relationship feedback is not initiated by a specific completed interaction, while experience feedback is connected to a particular action.

That distinction prevents an over-simple rule that all NPS must describe the whole relationship. An experience NPS survey can concern support, but it still needs a clearly stated event and should not be compared casually with a different survey population.

For a service team, write the purpose in ordinary language before configuring any survey: understand a case interaction, monitor a broader relationship or investigate a specific service experience.

## Which measure fits which decision?

| Decision | Relevant feedback context |
| --- | --- |
| Improve a particular support interaction | Feedback explicitly tied to that experience |
| Understand a broader account concern | Relationship context and supporting comments |
| Review a specific journey across teams | Feedback tied to that defined journey |
| Compare market position | An appropriately designed benchmarking study |

These are design choices, not interchangeable dashboard labels. Include the question and invitation timing with the reported result so reviewers can assess the fit.

Do not assume one respondent represents every user in a business account. A purchaser, administrator and operational user can experience different parts of the relationship.

## How does an illustrative mixed result get handled?

Consider a fictional subscription provider whose customer gives a strong rating after an agent resolves a login issue. In a separately collected relationship survey, the account sponsor reports a low recommendation score and cites uncertainty about renewal pricing.

The support interaction can remain a positive observation. The commercial concern needs the appropriate account owner, not an instruction for the agent to seek a better ticket score.

The team links relevant feedback through the approved customer process while preserving the original question and context. It does not rewrite the survey as a complaint about login support merely because that is the most recent ticket.

These are illustrative responses, not collected customer data or evidence of a particular provider's performance.

## What can an illustrative NPS calculation establish?

Suppose 20 respondents include 12 promoters, five passives and three detractors. Promoters represent 60% and detractors 15%, producing NPS of 45.

That describes the 20 responses under the stated survey design. It does not mean 45% of all customers are satisfied, and it is not a percentage of successfully resolved tickets.

Keep response coverage visible. If the invitation or respondent base changes, investigate the comparability before presenting score movement as improved service or a stronger relationship.

## How should follow-up be assigned?

Use the content of the response and the customer's stated need to choose an owner. Support, account management, product and finance can each have relevant work, but the customer should not have to manage those internal handovers.

Separate immediate recovery from structural improvement. A specific unresolved case may need a prompt answer, while a recurring product or commercial issue needs a broader decision.

Do not use follow-up to pressure the respondent into changing the score. The useful outcome is understanding and addressing the issue, with the original feedback retained according to the approved process.

## What should appear in a management report?

Show the survey purpose, question, scale, timing, population, responses and calculation. Report ticket feedback and relationship measures in distinct sections or clearly labelled views.

Include material changes to invitation rules and known coverage gaps. Avoid a combined “customer happiness” number that conceals differences in how the source measures were collected.

No native Odoo NPS programme is asserted here. A general survey application and an operational closed-loop process need separate capability and implementation checks.

For response-base interpretation, see [reading satisfaction with its response base](/blog/2027/01/05/helpdesk-read-satisfaction-scores-with-their-response-base/).

*Official Bain measurement and survey-context guidance reviewed on 13 December 2026. Calculations and responses are illustrative, with no live survey data.*

For help choosing useful customer feedback measures, see [consulting services](/services/).
