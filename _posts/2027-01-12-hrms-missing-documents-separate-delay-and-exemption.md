---
layout: post
title: "HRMS Missing Documents: Separate Delay and Exemption"
date: 2027-01-12 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Documents, Document Management, Sign, Employees, Privacy, Best Practices]
hub: hr
description: "Review HRMS missing documents by requirement, applicability and approved exception. Keep waiting, exemption and unusable evidence distinct in HR records."
faqs:
  - q: "Does an empty document field prove the employee failed to provide it?"
    a: "No. The requirement may not apply, an approved exception may exist, or the document may be stored through another authorised route. Establish the actual position first."
  - q: "Should an approved exemption be marked as a document received?"
    a: "No. Preserve exemption as a distinct outcome with its authority and scope. Marking it received creates misleading evidence and prevents an accurate explanation."
  - q: "Can a signed file satisfy any requirement with the same document name?"
    a: "Not automatically. Check the required version, person, purpose and signature evidence. A file's name or presence does not establish that it satisfies the specific requirement."
---

**Short answer:** Review missing personnel documents against the requirement that applies to the person, period and process. Distinguish not requested, waiting, unusable evidence, not applicable and authorised exemption. A blank field should not become an automatic accusation of employee delay, and an exemption should not be disguised as a document that was received.

## Why does a completeness dashboard mislead?

Consider an illustrative onboarding dashboard showing three employees with the same “missing document” warning. One has not yet received the request. Another has uploaded an outdated version. The third has an authorised exemption because the requirement does not apply to their arrangement.

A reminder sent to all three would miss the cause in every case. The first needs the request issued, the second needs clarification about suitable evidence and the third needs the exception represented correctly.

The dashboard is useful only if its statuses preserve the distinctions necessary for the next action.

## What exactly is required?

Identify the requirement before assessing the employee record. The organisation should establish its purpose, applicability, acceptable evidence, responsible reviewer and any relevant timing.

Some requirements come from policy or operational readiness; others may concern jurisdiction-specific obligations. This article does not decide which documents an employer may or must collect. That needs the appropriate HR, privacy and specialist review.

| Requirement element | Practical question |
| --- | --- |
| Purpose | What decision or obligation does this evidence support? |
| Applicability | Which people and circumstances are covered? |
| Version | What wording, form or evidence standard is current? |
| Timing | When is the evidence actually needed? |
| Reviewer | Who may accept it or decide an exception? |
| Retention and access | Who needs the record and under what approved arrangement? |

Avoid collecting a document solely because a template checklist includes it. The checklist should reflect the approved requirement, not create a new one by default.

## How should the status model work?

Use statuses that indicate the next decision. “Requested” means a request was issued, while “received” means something arrived. “Accepted” should mean the authorised reviewer found it suitable for the specific requirement.

A rejected or unusable file needs an understandable reason and follow-up. An expired document can differ from a wrong-person upload. Treating both as “missing” obscures the necessary action and may frustrate employees who already supplied information.

Keep “not applicable” separate from “exempted”. The former can follow the requirement's scope; the latter may involve an authorised exception from an otherwise applicable requirement. Each needs enough evidence to explain the decision without unnecessary disclosure.

## How does this fit Odoo documents and signatures?

The [Odoo 20 Documents documentation](https://www.odoo.com/documentation/20.0/applications/productivity/documents.html) provides a document-management context, while the [Sign documentation](https://www.odoo.com/documentation/20.0/applications/productivity/sign.html) addresses signature workflows.

Neither establishes that every uploaded or signed file satisfies a particular personnel requirement. Verify the intended person, document version, purpose and supporting signature evidence through the actual process. This article does not assert legal validity for a signature or prescribe evidentiary requirements for every jurisdiction.

For a focused signature review, see [verifying the right person signed](/blog/2026/12/22/hrms-documents-verify-the-right-person-signed/).

## What happens to the three onboarding cases?

The onboarding owner identifies that the first employee never received the request. They issue it through the approved route and record the new follow-up date based on that event, rather than treating the employee as overdue from an unseen checklist date.

The second employee receives a specific explanation of what makes the supplied version unsuitable and what evidence is needed. The earlier submission remains part of the controlled history rather than being deleted to suggest no attempt was made.

The third employee's exception is recorded with its authority, scope and any review condition. The completeness view shows a resolved exception rather than a fabricated received document. If the employee's circumstances later change, the requirement can be reassessed on the appropriate basis.

## How should reminders and escalation behave?

Route reminders according to the actual status and owner. A reviewer holding a received file may need the next action; another reminder to the employee would be misleading. Approved exceptions should not continue generating routine requests unless their review condition is reached.

Avoid exposing sensitive document reasons in a broad manager dashboard. Operational users may need to know that a requirement is resolved or requires action without seeing private supporting material.

Escalation should reflect the consequence and applicable process, not just how long a field has been blank. Where a document affects permission to perform work, the authorised decision-maker must establish the appropriate restriction or exception. The software should not invent that authority.

## What should acceptance testing demonstrate?

Use fictitious requirements and files representing unrequested, pending, received-but-unreviewed, accepted, unsuitable, not-applicable and exempted cases. Include a changed employee circumstance and a superseded document version.

Ask the responsible reviewer to explain the next action for each case and verify that reminders follow the actual owner. Check that an ordinary user cannot create their own exemption or view another employee's supporting documents.

A sound process explains why a requirement is satisfied, unresolved or excepted. That is a more useful standard than making every completeness indicator green by calling all outcomes “received”.

*Official source scope reviewed on 13 December 2026. Scenarios are illustrative; collection authority, signature validity and retention requirements need arrangement-specific review.*
