---
layout: post
title: "HRMS Service Routing: Test an Entity Change Mid-Request"
date: 2027-02-18 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Multi-Company, Employees, Activities, Helpdesk, Data Quality, Best Practices]
hub: hr
description: "Test HRMS request ownership when an employee's entity context changes mid-process. Use a routing worksheet for responsibility, handover and access."
faqs:
  - q: "Should an open request always move to the employee's newest service team?"
    a: "No universal rule is assumed. Establish which responsibility governs the existing request and whether an authorised handover is required."
  - q: "Does updating the employee company establish that the receiving team accepted the case?"
    a: "No. Verify case ownership, necessary access and outstanding work separately from the personnel record change."
  - q: "Does this article determine legal employer responsibility?"
    a: "No. It tests routing against supported organisational decisions. Uncertain employment or entity obligations need appropriate specialist review."
---

**Short answer:** Define who owns an existing employee request when its organisational context changes, then test that rule explicitly. Preserve the original decision basis, authorised handover and receiving acceptance. The newest company value should not silently decide every pending request's owner or disclosure audience.

## How does a valid transfer strand an older request?

A fictional employee submits a document enquiry while supported by Service A. Before the enquiry is resolved, a personnel change places their current record under Service B. The queue filter follows the new company value, so A no longer sees the request. B does not see it either because the case still has A's team assignment.

The personnel change can be correct while the service case becomes operationally invisible. Sorting by current employee attributes alone does not establish continuity.

This article tests that transition. The [entity-map guide](/blog/2027/02/04/hrms-entity-maps-separate-employer-and-service-owner/) owns the underlying relationships, and the [decision-owner register](/blog/2027/02/10/hrms-requests-name-the-next-decision-owner/) establishes authority before the test.

## Which rule must the organisation decide?

Establish whether this request type remains with its original owner, transfers under defined conditions or needs a joint review. Its historical period and outstanding question can matter.

Do not assume every request follows one rule. A question about an earlier record can need a different arrangement from a new future-effective service request.

| Context | Question for the owner |
| --- | --- |
| Original request | What matter and period did it concern? |
| Personnel change | Which supported relationship changed and when? |
| Existing decision | What authority or evidence must remain valid? |
| Continuing service | Who now owes the next action? |
| Visibility | Who needs access during and after handover? |
| Communication | Who explains the next step to the employee? |

The routing rule should follow an authorised interpretation, not whichever join or filter the interface currently uses.

## What does product documentation establish?

The [Odoo 20 multi-company reference](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) provides the company-context and user-access background. The [Activities documentation](https://www.odoo.com/documentation/20.0/applications/essentials/activities.html) describes assigned follow-up work.

Those mechanisms do not prove that a custom request automatically transfers correctly when employee context changes. Verify the actual record rules, queue filters, assignment logic and interfaces involved.

This is a test design for a proposed requirement. No native entity-transfer case-routing capability is claimed.

## Which transition worksheet should be prepared?

Use fictional records and define expected outcomes before changing the fixture:

| Field | Routing specimen |
| --- | --- |
| Request type, source reference and period | ______ |
| Original service owner and assignment | ______ |
| Supported context change and effective timing | ______ |
| Required continuing responsibility | ______ |
| Decision or authority preserved | ______ |
| Permitted access before/during/after | ______ |
| Receiving acceptance evidence | ______ |
| Employee update and reply route | ______ |
| Actual result and unresolved exception | ______ |

The worksheet should identify both ownership and visibility. Moving the work without appropriate access, or broadening access without accepted ownership, leaves an incomplete handover.

## What happens in the disappearing-enquiry example?

The observer captures the request's initial queue membership and owner, applies the fictional context change through the test route and checks the expected continuing responsibility.

If the request disappears from operational review, the report identifies which filter and assignment relationship no longer align. It should not declare the case resolved because the personnel transfer completed.

The solution owner then assesses the authorised repair. Restoring visibility must not give the receiving team unnecessary historical information or leave both teams assuming the other now owns the response.

## How should history and employee communication behave?

Preserve the original submission and supported decisions. A transferred case should not look like a newly submitted request whose clock starts again without an authorised basis.

Confirm the employee can continue the conversation through the intended route. An old notification may still point to an earlier queue or case reference, and the new team may not receive replies automatically.

The [in-flight cutover guide](/blog/2027/02/13/hrms-cutover-handle-requests-started-in-the-old-system/) addresses a related boundary between systems. Here the change occurs within organisational responsibility, but continuity still needs explicit evidence.

## Which variations should be tested?

Include a future context change, a backdated correction, a cancelled transfer and a request about an earlier period. Use one request that should remain with A and another whose authorised rule transfers it to B.

Also test an ordinary user from each team and an unrelated role. An administrator's combined view could conceal the very visibility gap the exercise is intended to expose.

A delayed integration response should remain a destination-specific exception rather than being treated as proof that every context has changed together.

## What establishes acceptance?

Ask another reviewer to find the request and identify its next owner before and after the change using ordinary role evidence. They should be able to explain which history and access continue and why.

The case is supported when it has an authorised owner, usable communication and appropriate visibility throughout the transition. A current company label alone cannot supply those outcomes.

*Official company and activity text re-read on 19 December 2026 from retained December sources. Records and transfers are fictional; no case ownership or production permissions were changed.*
