---
layout: post
title: "HRMS Approvals: Recheck a Changed Request"
date: 2026-12-21 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Studio, Business Automation, Employees, Data Quality, ERP Implementation, Best Practices]
hub: hr
description: "Connect an HRMS approval to the request version it covered. Review changes to dates, values or scope before the approved action is carried out downstream."
faqs:
  - q: "Does an approval apply to every later version of a request?"
    a: "Not automatically. Define which changes are material and what review is required before the altered request is executed. Preserve the original approval context."
  - q: "Will Odoo Studio automatically revoke approval after any edit?"
    a: "Do not assume that behaviour. The documented approval mechanism and the required change controls must be tested in the installed configuration, with additional design where necessary."
  - q: "Is the approver always the person who executes the action?"
    a: "No. Approval and execution can be separate responsibilities. The receiving person needs evidence that the actual action remains within the authorised scope."
---

**Short answer:** Connect an HRMS approval to the facts and version that the reviewer considered. If the request changes before execution, compare the changed facts with the approved scope and apply the agreed review rule. An old approval marker should not silently become authority for a different amount, date, person or outcome.

## What goes wrong when a request remains editable?

Consider an illustrative employee request for a training course. The manager approves a specified course, dates and expected cost. Before booking, the course is replaced with another event and the travel requirement changes. The record still displays approved, so an administrator assumes the booking can proceed.

The manager may support the new arrangement, but that decision has not yet been established. The record now combines a previous approval with current information that was not necessarily reviewed. A tidy workflow status conceals a gap in authority.

This guide describes approval evidence and change handling. It does not determine what an organisation must approve, set financial authority limits or claim a legal effect for an electronic approval. Those decisions belong to the applicable policy and authorised owner.

## Which facts define the approved scope?

Identify the fields or linked records that affect the decision:

| Approved element | Example of a material change |
| --- | --- |
| Person or population | The request is reassigned to another employee |
| Purpose | Training becomes a different activity |
| Value or quantity | The proposed cost or number of places changes |
| Dates | The action moves into a different availability or policy period |
| Supporting terms | A condition or document is replaced |
| Destination | A downstream action uses a different approved recipient or supplier |

Not every edit needs the same response. Correcting a spelling error may differ from changing the selected course. Define the distinction in advance so reviewers are not asked to reapprove harmless edits while significant changes pass unnoticed.

## How can the implementation preserve the decision context?

Use a supported version, snapshot, change log or another approved mechanism that lets the reviewer reconstruct what was considered. Record the approval identity, time, relevant scope and any stated conditions.

An implementation may restrict edits after a decision, require a new review for selected changes or provide a controlled amendment process. Choose the approach according to the work and verify its behaviour. A disabled button on one screen should not be treated as proof that imports or integrations cannot alter the same record.

Odoo's [Studio approval-rule documentation](https://www.odoo.com/documentation/20.0/applications/studio/approval_rules.html) describes approval steps associated with actions. It does not establish that every possible later edit automatically invalidates every approval. Test the actual configuration against the required change scenarios.

## What should happen in the training example?

The administrator compares the current course and travel details with the approved scope. The change is routed to the appropriate reviewer under the agreed policy. The original approval remains understandable rather than being rewritten as though it covered the new event.

The reviewer can approve the amendment, reject it or ask for clarification. The final execution record references the accepted current scope. If a booking was already made before the change was noticed, record that state and use the appropriate recovery process rather than pretending the action is still only a request.

A contrasting example corrects a misspelled course title while retaining the same underlying course identifier and terms. The authorised change rule may allow that correction without a full new decision. The important point is that the distinction is deliberate and evidenced.

## How should conditions and delegation be handled?

An approval can depend on a condition such as confirming availability or receiving a required document. The receiving team needs to see whether that condition was met. An unconditional green status can be misleading if the condition lives only in a private message.

For a delegate, preserve who had authority and for which scope at the decision time. Temporary cover should not become a reason to treat all actions by the delegate as permanently authorised. Any expiry or reassignment rule needs a supported process.

Avoid asking the executing administrator to infer the approver's intention. If the evidence does not establish whether the changed request remains covered, route the question to the appropriate owner rather than using broad technical access to finish the action.

## What should downstream teams verify?

The person carrying out the action should identify the current authorised request and any unresolved conditions. A message saying “approved” without a usable record reference may be insufficient where the underlying details can change.

Check integrations as well as human actions. A queued job can contain an earlier version while the screen displays a later one, or it can read current values after approval without detecting a material change. Define which version should govern execution and test the boundary explicitly.

## What acceptance cases reveal the gap?

Use an unchanged request, a minor correction, a material value change, a changed employee, a replaced document and a request altered while an execution job waits. State the intended response for each before running the demonstration.

The evidence should show what was approved, what changed, who decided the next step and what was actually executed. A workflow that merely retains an approval date is not necessarily sufficient for those questions.

For applicability decisions, see [HRMS policy rules](/blog/2026/12/18/hrms-policy-rules-separate-dates-and-eligibility/). For reconstructing the event sequence, use [HRMS audit evidence](/blog/2026/12/16/hrms-audit-evidence-explain-a-sensitive-record-change/).

*Official Odoo 20 approval documentation reviewed on 12 December 2026. The training request and amendment cases are illustrative; no approval configuration or actual employee expenditure was tested.*

For help connecting approval evidence to the final action, see [Odoo consulting services](/services/odoo-consulting/).
