---
layout: post
title: "AI Sales Emails: Check the Facts Behind the Personalisation"
date: 2027-01-11 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "AI", "Email", "Sales Management", "Data Quality", "Best Practices"]
hub: sales
description: "Review AI sales email facts before sending personalised content. Check customer identity, commitments and source evidence so fluent wording stays accurate."
faqs:
  - q: "Does a personalised AI email prove the underlying facts are correct?"
    a: "No. Personalisation can restate stale or incorrect context fluently. Verify the customer, requirement, commercial statements and promised next action against appropriate source records."
  - q: "When does Odoo evaluate AI prompts in an email template?"
    a: "Its documentation states that prompts are evaluated in context when the email is created for sending, separately for each record in a bulk send. A prior sample does not by itself validate every later generated message."
  - q: "How should missing customer information affect a draft?"
    a: "Leave out unsupported claims or ask for clarification. Do not fill a missing requirement, budget or decision with a plausible invention just to make the message sound tailored."
---

**Short answer:** Review an AI-generated sales email against the facts it uses, especially identity, requirements and commercial commitments. Personalisation should make a verified message more relevant; it should not invent a relationship or convert an internal estimate into a customer promise. Check the final content produced for the recipient at the actual generation step.

## Which claims are safe to personalise?

A first response can refer to the question the person submitted. A proposal follow up can reference the correct quotation and agreed next discussion. A speculative statement about budget approval, urgency or purchasing authority needs evidence beyond a polished writing style.

Classify the content before generating it. Stable explanatory wording is different from current stock availability, delivery dates or negotiated terms. The latter may require a live authoritative source and an authorised decision, not simply an opportunity note.

Do not give the model unrestricted access to unrelated customer records just to improve the tone. The selected context should be relevant to the task and appropriate for the receiving audience.

## What does the product feature actually generate?

Odoo's [AI email template documentation](https://www.odoo.com/documentation/20.0/applications/productivity/ai/email-templates.html) describes prompts evaluated using the current record, separately for each record when sending in bulk. This creates an important review boundary: a sample generated earlier does not necessarily establish the exact text produced later for every recipient.

Confirm whether the implemented workflow lets the sender inspect and retain the final generated content before release. Where generation occurs at send time, choose a design that meets the required review standard rather than assuming a preview freezes the eventual output. This article does not claim that every template provides a built-in approval gate.

## How can plausible personalisation create a false commitment?

In an illustrative opportunity, an internal note says “customer hopes to launch in March; feasibility still under review”. An AI follow up says “We are ready to deliver your March launch”. The draft has converted a customer's aspiration and an unresolved assessment into the supplier's commitment.

The correction is not only to soften the tone. Preserve the status of the fact: the customer mentioned a target, and the team still needs to assess feasibility. An appropriate response can acknowledge that target and identify the next review without promising delivery.

The same risk appears when an old quotation is described as the latest offer or a contact is called the budget approver without confirmation. Check the meaning of the source, not merely whether a matching phrase exists somewhere in CRM.

## What should the factual review cover?

Use a compact claim check:

| Claim in the email | Evidence required for release |
| --- | --- |
| Customer and company | Correct recipient and relevant account relationship |
| Requirement | Customer statement or verified qualification record |
| Proposal details | Appropriate quotation reference and revision |
| Delivery or availability | Current authorised source and applicable conditions |
| Agreed next step | Actual agreement, owner and realistic timing |
| Relationship statement | Support for any claimed previous conversation or commitment |

Keep a distinction between the source and the draft. A generated email should not become the evidence supporting its own claims in a later message.

## How should uncertain or conflicting context be handled?

Ask the model to preserve uncertainty, but verify that it does so. An instruction alone is not an enforced commercial control. If the sources conflict materially, route the draft for clarification rather than choosing the version that sounds most confident.

Allow a useful incomplete message. “I am checking the delivery position and will confirm the next step” can be appropriate when it reflects an actual owned task. It is better than manufacturing a specific date to make the message appear helpful.

Do not add a response deadline unless the sender can fulfil it. Even a cautious sentence can create an unsupported promise if nobody owns the follow up.

## What should be tested before bulk use?

Use fictional records with missing requirements, a changed quotation, two similar company names and an explicit unresolved condition. Inspect the actual generated text for each case and verify the recipient context.

Include an adverse example in which the available text contains a request rather than an agreement. The generated email should preserve that distinction. Confirm how the final message and its relevant references can be reconstructed after sending.

This establishes a bounded review of generated communication. It does not guarantee error-free output, prove that every future record is suitable or justify sending without an accountable owner. The sender remains responsible for the commercial meaning of the message released.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
