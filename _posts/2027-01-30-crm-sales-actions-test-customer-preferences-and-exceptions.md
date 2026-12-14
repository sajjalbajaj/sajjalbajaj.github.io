---
layout: post
title: "AI Sales Actions: Test Customer Preferences and Exceptions"
date: 2027-01-30 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "AI", "Automation", "Privacy", "Security", "Best Practices"]
hub: sales
description: "Test AI sales actions against customer preferences and exceptions. Check stale recommendations, changed records and denied cases before enabling execution."
faqs:
  - q: "Is testing a successful AI sales action enough?"
    a: "No. Test conditions under which the action must not occur, including changed preferences, wrong recipients and stale approvals. The execution boundary should enforce the intended restriction."
  - q: "Does a prompt telling an agent to respect preferences guarantee enforcement?"
    a: "No. Odoo's AI server action guidance says tools must enforce required business rules. Verify the implemented control and its result rather than relying only on generated reasoning."
  - q: "What if a preference changes after a recommendation was accepted?"
    a: "Review the current condition at the required execution point. Acceptance of an earlier recommendation should not silently override a later relevant customer instruction."
---

**Short answer:** Test AI sales actions against the cases where execution must be refused or reviewed, not only a successful demonstration. Include customer preferences that change after a recommendation, stale context and exceptions requiring authority. The action should follow current enforced conditions even when the AI's earlier explanation sounds persuasive.

## Which boundary needs to hold?

A recommendation may suggest sending a proposal reminder, arranging a call or preparing an expansion message. Each action has prerequisites beyond relevance: the right recipient, current communication instructions, appropriate scope and any required approval.

Write the conditions in observable terms before testing. “Respect customer preferences” is a useful goal but insufficient as an acceptance result. Identify which preference source applies, when it is checked and what should happen if it is unavailable or conflicting.

The earlier [reviewable AI action guide](/blog/2027/01/12/crm-sales-actions-keep-the-recommendation-reviewable/) defines the overall decision boundary. Here the task is verifying its negative and changing-state cases.

## What does the execution model require?

Odoo's [AI server action guidance](https://www.odoo.com/documentation/20.0/applications/productivity/ai/server-actions.html) states that the tools executing operations must enforce required business rules and can run without an additional approval prompt. A natural-language instruction should therefore not be treated as an enforced stop by itself.

Verify the actual tool, permissions and workflow implementation. This article describes acceptance requirements, not a claim that every native CRM action contains a complete preference engine or a code recipe for one.

## How does a valid recommendation become stale?

In an illustrative workflow, a salesperson accepts an AI recommendation to send a follow-up tomorrow. Later that day, the customer asks to pause sales messages until an internal review is complete. The scheduled action still holds the earlier recommendation.

If execution trusts only the acceptance time, the customer receives a message contrary to the newer instruction. The test needs to establish how the current approved preference is checked and what result occurs when it changed.

The correct outcome may be suppression, review or another defined handling under the organisation's policy. The AI should not invent a reason to override the new instruction because the earlier message was already drafted.

## Which negative cases should be included?

Use fictional contacts and a controlled environment:

| Case | Expected decision to define |
| --- | --- |
| Preference changes after recommendation | Apply the current approved condition at execution |
| Recipient belongs to another account | Refuse or route for identity review |
| Required source unavailable | Follow the defined uncertainty path |
| Approval concerns an older offer | Do not treat it as unrestricted current authority |
| Action already completed | Avoid repeating the same customer-facing event |
| Explicit exception requested | Require the appropriate authority and scope |

Record the observed result, not only the agent's explanation. A message can be blocked successfully while the explanation is poor, or sent incorrectly despite reassuring prose.

## How should permitted exceptions be tested?

An exception needs a source, authorised reviewer and precise scope. A customer asking for one requested document does not necessarily reopen every marketing sequence. A manager approving one action should not create indefinite permission for future contact.

Test the boundary after the exception is consumed or ends. The next action should return to the normal policy rather than inheriting the exception silently.

Keep commercial, marketing and service communication distinctions aligned with the organisation's approved process. This article does not decide the legal interpretation of a particular customer request.

## What evidence helps diagnose a failure?

Retain the recommendation reference, relevant input state, decision-time changes and execution result within the appropriate access scope. Do not collect unnecessary private message content merely to make the test record look comprehensive.

Distinguish a model choosing the wrong action from a tool failing to enforce a required condition. The remedies differ. Improving the prompt may help interpretation, while an enforcement failure needs review of the execution design.

Also check downstream effects. A refused email should not leave a completed-contact activity implying that the customer was reached.

## When is automated execution ready?

The responsible reviewer should see permitted cases work and prohibited or uncertain cases follow the defined route, including a condition changed after recommendation acceptance. Verify repeat handling and the associated CRM outcome.

This establishes evidence for a bounded deployment. It does not guarantee that AI always chooses the best commercial action or that preference handling is legally complete. It makes the essential restrictions testable instead of assuming a successful demonstration proves them.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
