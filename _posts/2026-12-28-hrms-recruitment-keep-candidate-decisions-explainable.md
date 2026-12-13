---
layout: post
title: "HRMS Recruitment: Keep Candidate Decisions Explainable"
date: 2026-12-28 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Recruitment, Employees, Data Quality, Activities, Privacy, Best Practices]
hub: hr
description: "Connect HRMS recruitment stages to candidate decisions and communications. Resolve conflicting status updates before sending another applicant message."
faqs:
  - q: "Does moving an applicant to a stage prove a hiring decision?"
    a: "Not by itself. Establish which decision the stage represents, who authorised it and what evidence supports it. A technical move or scheduling event can have another meaning."
  - q: "Should interview notes be visible to everyone coordinating recruitment?"
    a: "No universal access rule is appropriate. Determine which information each role needs and protect unrelated or sensitive detail through the approved recruitment process."
  - q: "Can an ATS choose the correct candidate without human review?"
    a: "Do not infer that from a pipeline or score. Selection criteria, evidence and accountable decisions require the organisation's appropriate review and applicable specialist advice."
---

**Short answer:** Make recruitment stages reflect agreed decisions, with a responsible reviewer and a clear communication outcome. Scheduling an interview, collecting feedback and deciding whether to proceed are different events. An HRMS should preserve those distinctions so candidates receive consistent messages and the team can explain what happened.

## What does conflicting recruitment status feel like?

Consider an illustrative applicant who receives an interview invitation and a rejection message on the same afternoon. The recruiter scheduled the conversation while another team member moved the application after interpreting an incomplete note as a final decision.

The problem is not simply an unfortunate email. The team has not agreed which event authorises a stage change or a candidate communication. Both employees may have used the application as configured, yet the combined outcome is confusing and damaging to the candidate experience.

This guide addresses decision records and coordination. It does not recommend selection criteria, determine a person's suitability or provide employment-law advice. Hiring policy and applicable requirements need the organisation's authorised review.

## Which events should be recorded separately?

Distinguish the work from its decision:

| Event | What it establishes | What it does not establish |
| --- | --- | --- |
| Application received | The organisation has a submission to review | The applicant meets the role requirements |
| Interview arranged | A conversation has been scheduled | A reviewer has accepted the applicant's suitability |
| Feedback submitted | A participant recorded evidence or opinion | A final decision has been authorised |
| Decision recorded | The appropriate reviewer made the stated choice | Every related communication was sent correctly |
| Candidate informed | The intended message was issued through a verified route | The person necessarily understood or accepted it |

Define the stage meanings in plain language. Avoid labels such as “approved” when different team members interpret them as interview readiness, final selection or administrative completion.

## How should evidence support a decision?

Keep relevant observations distinguishable from opinion and from facts supplied by the applicant. An interviewer may report an answer, assess it against an agreed criterion and make a recommendation. Those should not become an unexplained numeric score that later reviewers cannot interpret.

Record who is responsible for the actual next decision. A hiring manager may need to consider several inputs, while a recruiter coordinates the process and communication. Technical permission to move a card does not automatically confer hiring authority.

Odoo's [Recruitment documentation](https://www.odoo.com/documentation/20.0/applications/hr/recruitment.html) provides the application context. Verify the actual stage, feedback and communication configuration rather than assuming every stage transition has the organisation's required approval controls.

## What should trigger a candidate message?

Identify the reviewed event and current application before sending. A message about an interview should refer to the accepted scheduling arrangement. A decision message should follow the authorised decision, with wording appropriate to that communication.

Check for pending or superseded work. A queued message based on an earlier state can become inappropriate after a decision changes. Establish how the implementation handles that timing and how a person can stop or correct a pending communication through the supported process.

Do not assume all candidate conversations are captured automatically. Clarify how relevant phone or external messages are recorded so the next coordinator understands the current commitment without collecting unrelated personal information.

## How is the illustrative conflict resolved?

The recruiting owner establishes the actual authorised decision and the messages already issued. They provide the candidate a coherent correction through the appropriate process, rather than silently changing the application card and hoping the conflicting message is ignored.

The team then identifies why the stage move was treated as final. Perhaps the label was ambiguous, authority was too broad or the communication trigger read an intermediate state. The corrective design follows that cause. Changing the email template alone would not resolve an ambiguous decision boundary.

A contrasting case has a genuinely revised hiring decision after new relevant information. That revision needs a record and appropriate communication. It should not be presented as a mere system error if a different substantive decision was actually made.

## How should record identity be checked?

Make sure feedback and decisions belong to the right application and role. One person may apply for several positions, and one application may involve several interviews. Combining those records casually can attach the wrong assessment or outcome.

Use the existing [duplicate-candidate review](/blog/2026/11/26/odoo-recruitment-duplicate-candidate-records/) for that separate data-quality decision. Deduplication should not rewrite or merge unrelated hiring decisions just because the candidate name matches.

Access should follow the information needed for the task. A coordinator may need scheduling and status information without unrestricted access to every private assessment. Review normal-user behaviour and exports where applicable.

## What should acceptance testing include?

Use fictional applications to test an interview arrangement, incomplete feedback, an unauthorised stage change, a revised decision and a queued message after the application changes. Ask the team to explain who can decide and what the candidate should receive.

Measure conflicting communications and decisions without sufficient context alongside throughput. Moving applications faster is not necessarily an improvement if reviewers cannot reconstruct the basis or candidates repeatedly seek clarification.

For communication control, read [HRMS email routing](/blog/2026/12/25/hrms-email-keep-replies-attached-to-the-right-work/). For reusable wording, use [HRMS templates](/blog/2026/12/19/hrms-templates-keep-published-wording-traceable/).

*Official Odoo 20 recruitment references reviewed on 13 December 2026. The applicant and message conflict are illustrative. No candidate record, assessment or actual selection decision was inspected.*

For help defining a traceable recruitment workflow, see [Odoo consulting services](/services/odoo-consulting/).
