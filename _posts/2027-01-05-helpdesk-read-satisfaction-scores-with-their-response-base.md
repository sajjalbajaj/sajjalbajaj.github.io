---
layout: post
title: "Helpdesk: Read Satisfaction With Its Response Base"
date: 2027-01-05 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Surveys, Analytics, Reporting, Customer Support, Data Quality, Quality, Best Practices]
hub: services
description: "Read support satisfaction with invitation and response counts. Check who is missing, how ratings were requested and what the feedback actually supports."
faqs:
  - q: "Does a high satisfaction percentage describe every supported customer?"
    a: "No. It describes the responses included in the calculation. Report the eligible, invited and responding groups and examine who may be missing."
  - q: "Can no response be treated as a satisfied response?"
    a: "No. Silence does not establish satisfaction. Keep non-response separate and avoid converting an unknown outcome into a positive rating."
  - q: "Can a three-choice support rating be compared directly with NPS?"
    a: "No. The question, scale, purpose and calculation differ. Preserve the measure definition and do not relabel one score as another."
---

**Short answer:** Present a satisfaction score with the number of eligible cases, invitations and usable responses. State the question, scale, timing and calculation, then review which customers are missing. Use comments and case evidence to understand the result. A high percentage from a small or selectively invited group is feedback from that group, not proof that every customer received good service.

## Why can a strong score create false confidence?

A support dashboard displays 90% satisfied. The number looks reassuring until the reviewer finds that only ten people responded and several channels never received the rating request.

The calculation may be correct. The interpretation is too broad. Customers with long-running unresolved cases might be excluded because invitations are sent only after closure, while customers using an unconnected channel may never be invited at all.

A response-base review makes that limitation visible without dismissing the feedback that was received.

## Which groups should be counted separately?

Start with eligible cases under the survey's stated purpose. Then identify invitations actually attempted, any known delivery exclusions and usable responses.

Define how repeat responses, reopened cases and multiple contacts on one case are handled. One customer can generate several support interactions; the unit being measured must remain clear.

| Group | Question it answers |
| --- | --- |
| Eligible cases | Which support experiences were within scope? |
| Invited cases or people | Who was actually asked? |
| Known delivery failures | Which invitations could not reach the intended route? |
| Respondents | Who provided usable feedback? |
| Non-respondents | Which invited outcomes remain unknown? |

Do not call the invitation rate a response rate. The first concerns survey coverage; the second concerns participation among the defined invited group.

## What does the Odoo reporting example establish?

Odoo's [Helpdesk reporting reference](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/reports.html) describes customer ratings and comments linked to support tickets. It maps satisfied, neutral and dissatisfied feedback to documented numerical rating values.

That representation is not automatically a custom CSAT percentage, and it is not the zero-to-ten NPS scale. Explain the actual calculation used in any management report.

Verify invitation behaviour in the installed setup separately. A rating report showing received responses does not by itself establish that all eligible customers were asked or that every invitation reached them.

## What does an illustrative response-base review show?

Consider a fictional team with 100 eligible closed cases. It invited 60 and received ten responses: nine satisfied and one dissatisfied. Its satisfied-response share is 90%, and its response rate among invited cases is about 16.7%.

Neither result describes the 40 cases that were not invited. Nor does it establish the satisfaction of the 50 invited non-respondents. The review asks why invitations covered only part of the eligible group and whether the missing cases differ in channel or complexity.

Suppose the excluded cases used a telephone workflow. The appropriate next action is to examine that coverage gap, not to silently declare telephone customers satisfied or dissatisfied.

These counts are illustrative. They are not website analytics, client results or evidence that the same pattern exists in a live support operation.

## How can timing affect the meaning of feedback?

A survey sent immediately after an initial reply asks the customer to judge a different experience from one sent after the remedy is completed. Keep the timing aligned with the stated question.

If a ticket closes administratively while fulfilment remains outstanding, a rating request may arrive before the customer can assess the outcome. Review that workflow instead of assuming the customer misunderstood the survey.

Do not pressure agents to delay invitations to unhappy customers or close easy cases early to improve a score. Such behaviour changes the response base and weakens the measure's usefulness.

## Which comparisons need particular care?

Compare periods only when the question, scale, eligibility and invitation method are sufficiently consistent. A new channel or changed closure rule can alter the population even when service quality has not changed.

Review case mix and small response counts before ranking teams. A difference between two tiny samples can be highly sensitive to a single response.

Avoid publishing a confident trend without the underlying counts. Where formal statistical inference is needed, use an appropriate analytical review rather than improvising certainty from a dashboard percentage.

## How should comments and low ratings lead to action?

Read the feedback with the relevant case evidence. A low rating can concern the product, policy, waiting time or support interaction. It should prompt understanding rather than an automatic judgement about one agent.

Define an owned follow-up route where appropriate, respecting the respondent's preferences and privacy. Separate customer recovery from the broader process improvement that the feedback may suggest.

Also inspect positive comments for useful practices. The objective is learning from the experience, not merely finding a way to remove negative responses from the report.

## What evidence makes the report ready for decisions?

Retain the measure definition, counts, known coverage gaps and a clear statement of what cannot be inferred. Check a sample from invitation to recorded response and investigate duplicate or missing cases.

Review whether action owners can use the result. A satisfaction score without an accepted follow-up process can describe problems repeatedly without changing the service.

For the operational totals around the survey, read [explaining backlog before comparing teams](/blog/2027/01/04/helpdesk-explain-the-backlog-before-comparing-teams/).

*Odoo 20 rating definitions reviewed on 13 December 2026. All survey counts are illustrative; no live feedback or private customer records were used.*

For help making support measures clear and useful, see [consulting services](/services/).
