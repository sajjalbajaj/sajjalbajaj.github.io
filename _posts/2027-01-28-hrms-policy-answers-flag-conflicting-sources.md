---
layout: post
title: "HRMS Policy Answers: Flag Conflicting Sources"
date: 2027-01-28 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, AI, Knowledge, Documents, Employees, Data Quality, Best Practices]
hub: hr
description: "Check HRMS policy answers against current, applicable sources. Expose document conflicts instead of letting an AI assistant combine incompatible guidance."
faqs:
  - q: "Does the newest uploaded document always contain the applicable policy?"
    a: "No. Upload time, approval status and effective period are different. Establish the authorised version and its scope for the question being asked."
  - q: "Should an assistant average or blend two conflicting policy statements?"
    a: "No. A fluent compromise can invent a rule that neither source authorises. Identify the conflict and use the appropriate policy-owner review."
  - q: "Is a cited answer necessarily applicable to the employee?"
    a: "No. The cited source must match the relevant company, location, employee circumstances and period. A valid citation can still support the wrong context."
---

**Short answer:** Evaluate a policy answer against approved source status, effective period and the employee context relevant to the question. When sources conflict, identify the unresolved difference and route it to the authorised owner. An assistant should not blend old and current wording into a new policy merely because the resulting sentence sounds coherent.

## How does source conflict create an invented answer?

Consider an illustrative employee asking about a future leave request. The knowledge index contains a current policy, an old handbook and a draft change approved for a later date. The assistant combines the current eligibility rule with the future draft's notice period.

Both source passages exist, so the answer can display citations. The combined rule does not exist in any authorised version for the request's period.

This article focuses on source applicability and conflicting documents. The earlier [copilot-access guide](/blog/2027/01/06/hrms-ai-copilots-respect-the-source-audience/) addresses whether the assistant may retrieve the material at all. Permission and applicability are separate requirements.

## What should a policy source identify?

A usable source needs more than a filename and search ranking. Establish its status, version, effective scope and responsible owner.

| Source property | Question it resolves |
| --- | --- |
| Approval status | Is this authorised guidance, a draft or working material? |
| Effective period | When does this wording apply? |
| Organisational scope | Which company, site or employee group is covered? |
| Document relationship | Does it replace, supplement or merely discuss another source? |
| Owner | Who can resolve an ambiguity or conflict? |
| Retrieval state | Has the index received the relevant update or withdrawal? |

A recent upload can be an old document being migrated. An old publication date can still belong to the currently applicable rule. Do not substitute file chronology for policy authority.

## How should the question's context be established?

Clarify the relevant period and organisational scope when they materially affect the answer. Avoid asking for unnecessary personal information. The assistant may be able to explain the general process while directing an individual eligibility decision to HR.

A future request can require a future effective policy rather than today's rule, but only if the authorised source and transition decision support that use. A draft proposal should not be treated as future policy merely because it contains a date.

The [rule-conflict guide](/blog/2027/01/16/hrms-rule-conflicts-explain-which-policy-won/) concerns executable workflow rules. This follow-up deals with the documents from which a language-model answer is constructed, where conflicting passages can be joined without a visible rule-engine error.

## What is the application and AI boundary?

The [Odoo Documents documentation](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) provides a document-management context. It does not establish that a particular knowledge index tracks policy versions or enforces all effective-date requirements.

OWASP's [misinformation guidance](https://genai.owasp.org/llmrisk/llm092025-misinformation/) describes risks from plausible but incorrect model output. In a policy assistant, source citations should support verification rather than act as a substitute for it.

This article does not claim a verified native Odoo policy copilot or prescribe a model-specific retrieval algorithm. The actual vendor, data route and installed controls need review.

## What should an unresolved conflict look like?

The assistant should identify the scope of uncertainty and the appropriate owner or request route. It can cite the relevant authorised material the user may access without exposing restricted drafts or private interpretation notes.

It should not choose whichever passage ranks highest or write a compromise that silently changes the rule. If a policy owner resolves the issue, record that decision and update the appropriate source through its approved process.

A one-case interpretation should not automatically become general policy. The scope of the decision matters, especially where an employee exception is involved.

## What happens in the leave-request example?

The reviewer identifies which approved policy applies to the request period and establishes that the later wording is still draft material. The assistant's answer is corrected to use the applicable source or to state the unresolved transition question.

The old handbook's status is made explicit in the source collection. Any indexing update is verified so the assistant does not continue retrieving the same superseded passage as authoritative guidance.

If the sources genuinely remain inconsistent, the policy owner resolves the conflict. The employee receives an accurate next step rather than an invented blended entitlement.

## What should acceptance testing demonstrate?

Use fictional policies with a current version, superseded handbook, approved future change, unapproved draft and company-specific supplement. Ask questions about different periods and scopes.

Inspect the retrieved passages and generated answer. A citation to a real document is not enough if the answer uses its terms outside the relevant period. Test a source withdrawal after indexing and record how the updated state reaches retrieval.

The capability is ready when it can distinguish an applicable answer from a policy question needing review. A confident response should be the result of supported source selection, not a way to conceal conflict between documents.

*Official document and AI-risk evidence reviewed on 13 December 2026. Policies are fictional; no employee entitlement, legal interpretation or installed-copilot test was performed.*
