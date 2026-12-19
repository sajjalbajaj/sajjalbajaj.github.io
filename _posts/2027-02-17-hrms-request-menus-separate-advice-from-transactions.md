---
layout: post
title: "HRMS Request Menus: Separate Advice From Transactions"
date: 2027-02-17 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Employee Experience, Employees, Knowledge, Helpdesk, Data Quality, Best Practices]
hub: hr
description: "Design HRMS request menus around employee intent. Use service cards to distinguish information, explanation and a request to change a record."
faqs:
  - q: "Should reading a policy page create an employee change request?"
    a: "Not automatically. Distinguish informational use from an explicit request or election. The action and its meaning should be clear to the employee."
  - q: "Must employees know which internal team owns their question?"
    a: "A usable menu should help them reach the appropriate route using their problem or intended outcome. Internal department names alone may not provide that guidance."
  - q: "Does a service card establish an employee's entitlement?"
    a: "No. It explains the route and expected decision. Eligibility and legal or policy interpretation require the applicable authorised review."
---

**Short answer:** Organise HR service choices around what the employee wants to know or change. Distinguish advice, explanation of an existing record and an explicit transaction. A menu should communicate the consequence of choosing a route, including what information is needed and who owns the next response.

## Why does a service catalogue create the wrong work?

A fictional portal offers a single card labelled “Leave”. An employee clicks it to ask what a balance means, completes a mandatory date form and unknowingly submits a new absence request.

The workflow operates successfully on the wrong intention. The problem is not necessarily the leave engine or the employee's care; the entry route failed to explain what it would do.

This article concerns service-menu meaning. The [work-location discovery map](/blog/2027/02/03/hrms-discovery-map-a-work-location-request/) examines the work behind one transaction after its intended outcome is clear.

## Which intentions should be distinguished?

Start with ordinary employee language. A person may want general information, an explanation of their own record, help with an error or an authorised change. Those can lead to different evidence and permissions.

| Employee intention | Card should explain |
| --- | --- |
| Understand a process | Where approved guidance is available and how to ask a question |
| Explain my current record | Which reference helps a reviewer investigate |
| Report a suspected error | What is observed and which correction route follows |
| Request a change | What is being submitted for decision and what happens next |
| Follow an existing request | How to continue the same case without duplicating it |

Do not require an employee to classify the legal or technical cause before they can ask for help. The entry route should narrow the next decision, not transfer specialist work to the requester.

## What should an original service card contain?

Use the following card worksheet before designing a form:

| Field | Card entry |
| --- | --- |
| Employee-facing title | ______ |
| Intended outcome | ______ |
| What choosing this route does | ______ |
| What it does not decide yet | ______ |
| Minimum information needed | ______ |
| Sensitive evidence route, if required | ______ |
| Accountable service owner | ______ |
| Expected next action and fallback | ______ |
| Link to continue an existing request | ______ |

The distinction between action and decision is useful. Submitting a correction enquiry should not imply that a record is already changed or that the employee's preferred result is approved.

## How would the fictional leave card change?

The service owner identifies separate intentions, such as reading approved guidance, questioning a displayed balance and requesting dates. The wording makes clear which route submits a decision request.

The balance-enquiry route asks for an appropriate reference and description without forcing the employee to invent new leave dates. Sensitive supporting details go through the appropriate restricted channel.

The design is then tested with fictional tasks. If participants still submit a transaction while trying to ask a question, the labels or explanation need further review. This is a proposed test, not evidence of a successful portal redesign.

## What does application documentation establish?

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) provides context for employee information and related HR activities. It does not supply the organisation's complete service catalogue or determine how an employee interprets its menu.

Verify the actual applications, routes and permissions available. A service card can link to an existing supported process without implying that every desired catalogue or knowledge feature is native.

The [first-release population sheet](/blog/2027/02/10/hrms-first-release-define-the-included-population/) should identify which employees and processes each route actually supports.

## How should required information be chosen?

Tie every required item to the next decision. An enquiry about a displayed record may need its period and reference, not a full copy of private documents already held elsewhere.

Avoid mandatory specialist categories that the employee cannot reasonably know. Provide an appropriate clarification route when information is missing rather than trapping the request behind a form validation error.

If a card needs a policy statement or consent wording, the relevant owner must establish it. The interface should not invent a legal interpretation merely to complete its introductory text.

## How should duplicate requests be avoided?

Offer a clear route to follow or clarify existing work. A person asking for progress should not have to submit the entire transaction again because the menu exposes only new requests.

Preserve case continuity across cards where the actual implementation supports it. If a misrouted enquiry must be transferred, explain the next step without pretending the employee has made a different substantive request.

The [next-decision ownership guide](/blog/2027/02/10/hrms-requests-name-the-next-decision-owner/) helps establish who accepts ambiguous enquiries when the entry menu cannot classify them safely.

## What should acceptance include?

Use fictional tasks covering advice, record explanation, correction, a new change and progress on an existing case. Ask ordinary participants which route they would choose and what they expect to happen.

Inspect the actual resulting work, not just the selected card. A clear-looking title is insufficient if it opens a transaction with misleading defaults or sends the question to an unowned queue.

The menu is ready when people can reach the intended service without accidentally changing the meaning of their request. More categories do not necessarily improve that outcome; well-explained distinctions matter more than a long list of internal functions.

*Official Employees text re-read on 19 December 2026 from the retained December cache. Menu examples and test tasks are fictional; no portal change, employee election or entitlement decision was performed.*
