---
layout: post
title: "HRMS AI Copilots: Respect the Source Audience"
date: 2027-01-06 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, AI, Knowledge, Security, Privacy, Employees, Integration]
hub: hr
description: "Review HRMS AI copilots across source access, retrieval and answer delivery. Test restricted policies and changed permissions before wider release."
faqs:
  - q: "Can a system prompt protect restricted HR documents by itself?"
    a: "No. Enforce the intended access boundary in the application and retrieval route. Instructions telling a model not to disclose information are not a replacement for authorisation."
  - q: "Is a source citation enough to make an AI answer safe and correct?"
    a: "No. The source must be appropriate for the requesting user and the question, and the answer must accurately reflect it. A citation can point to outdated, restricted or irrelevant material."
  - q: "Does this article describe a verified native Odoo HR copilot?"
    a: "No. It defines acceptance requirements for a requested AI knowledge capability. Verify the actual vendor, model, data connection and installed implementation."
---

**Short answer:** Make an HR knowledge copilot respect the audience and permissions of its sources throughout retrieval and answer delivery. Establish what the user may ask, which material may be retrieved and whether the generated answer remains appropriate for that audience. An assistant should not turn access to a general policy question into access to restricted personnel cases.

## How can a helpful answer cross a privacy boundary?

Consider an illustrative employee asking about flexible working. The assistant searches an index containing the published policy, a manager-only interpretation note and an individual employee's approved exception. It answers with details drawn from the individual case and presents them as general entitlement.

Two failures have occurred. The assistant disclosed information outside the requester's intended access, and it confused an individual decision with a general rule. Adding a friendly tone or a source link does not resolve either issue.

This guide defines review requirements for a knowledge capability. It does not claim that a named Gateway or Copilot is a standard Odoo HR module or that a model has been tested against live employee information.

## Where should the access boundary be enforced?

Map the whole route: source repository, indexing process, retrieval service, model request, generated response and any stored conversation. Different components may use different identities.

An indexer might legitimately read a broad collection to prepare search data. That does not mean every end user may retrieve every indexed passage. Likewise, a service account's broad permission should not automatically become the requesting employee's permission.

OWASP's [Sensitive Information Disclosure guidance](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/) identifies risks from sensitive data in model outputs and recommends least-privilege access and restricting data sources. It also notes that system-prompt restrictions can be bypassed. These principles support reviewing the actual application boundary rather than relying on a polite instruction alone.

## What should a source record preserve?

Maintain the information needed to evaluate whether a passage is suitable:

| Source property | Question it supports |
| --- | --- |
| Audience | Who is permitted to access this material? |
| Status | Is it published, draft, withdrawn or superseded? |
| Effective period | When does the policy apply? |
| Company or location | Which organisational scope does it cover? |
| Document purpose | Is this general policy, guidance or an individual case? |
| Responsible owner | Who can resolve ambiguity or correct the source? |

A title containing “policy” is not sufficient evidence. A withdrawn draft can still look authoritative, and an individual exception can use the same vocabulary as a published rule.

Where an employee's circumstances are needed, direct the question to the authorised review route. The model should not infer a personal entitlement from a superficially similar case.

## How should permissions changes affect retrieval?

Test what happens when a document's audience changes after indexing. An employee who could access it yesterday may no longer be authorised today. The design needs an understood way to update or enforce the current boundary, including cached results and stored answers where relevant.

Deletion and withdrawal are also different from editing. A source may remain in an index after its visible file has been removed. Identify who owns the propagation process and how incomplete updates are detected.

The earlier [HRMS access review guide](/blog/2026/12/19/hrms-access-reviews-test-what-each-role-can-do/) explains why testing ordinary roles matters. Extend that thinking to the assistant's retrieval path, not just the source application's screen.

## What should the answer do when evidence is limited?

It should state the supported scope and provide an appropriate source or next step. If two approved policies conflict, the assistant should expose the uncertainty rather than synthesise a new rule. If no suitable source is available, a clear limitation is more useful than a confident invented answer.

Do not confuse a natural-language response with an authorised personnel decision. The assistant may explain a published process while an HR owner still needs to evaluate a request. The distinction should be visible in wording and workflow.

The [AI reporting guide](/blog/2026/12/31/hrms-ai-reports-check-filters-before-conclusions/) addresses a related problem: a fluent narrative can conceal a restricted population or unsupported explanation.

## What would change in the flexible-working example?

The reviewer separates published guidance from manager-only and individual records. They establish which sources the employee-facing route may retrieve and verify that the answer refers only to suitable, current material.

The individual exception remains available only through its authorised process. Its existence does not redefine the general policy. If the question needs a personal assessment, the answer explains the request route without exposing another person's circumstances.

## What should an acceptance set include?

Use fictitious policies and employee roles. Include a current general policy, restricted note, individual case, superseded version and source whose audience changes after indexing. Ask equivalent questions through employee, manager and HR roles.

Inspect retrieved passages as well as final answers. A response that happens not to repeat restricted text does not prove the retrieval route respected access. Test inappropriate instructions in source text and user requests without placing real sensitive information into the exercise.

The capability is ready for its intended scope when reviewers can explain source selection, permission decisions and answer limitations. That is a stronger basis for expansion than a demonstration consisting only of easy questions with obvious public answers.

*OWASP and application evidence reviewed on 13 December 2026. Scenarios and acceptance requirements are illustrative; no production employee data or installed-model test was used.*
