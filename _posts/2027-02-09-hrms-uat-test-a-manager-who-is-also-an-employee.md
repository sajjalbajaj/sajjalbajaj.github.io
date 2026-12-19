---
layout: post
title: "HRMS UAT: Test a Manager Who Is Also an Employee"
date: 2027-02-09 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Employees, Security, Privacy, Quality, Best Practices]
hub: hr
description: "Test HRMS permissions for a manager using self-service. Use a combined-role matrix for own requests, team work and decisions that require another owner."
faqs:
  - q: "Does passing separate employee and manager tests prove their combined role is correct?"
    a: "No. Permissions can interact when one account holds both roles. Test the actual combination against its own expected permitted and denied actions."
  - q: "Should every manager be prevented from approving their own request?"
    a: "Establish the organisation's authorised policy for the specific action. This guide does not invent a universal rule; the test should expose whether the implementation follows the approved decision."
  - q: "Can an administrator's impersonation replace ordinary-user evidence?"
    a: "Do not assume equivalence. Use the intended account and route in an authorised test setup, recording any tooling limitation that changes the effective permissions."
---

**Short answer:** Test the real combination of employee and manager permissions on one ordinary account. Define expected actions for the person's own request, direct reports and unrelated employees before execution. Separate successful self-service from authority to decide, and preserve denied outcomes as important acceptance evidence.

## What defect can separate role demonstrations miss?

In a fictional release, the employee test account can submit a request and the manager test account can review team requests. Both demonstrations pass. A real manager using self-service later sees a decision control on their own request because the combined permissions were never examined.

Whether that control is appropriate depends on the approved policy. The test should establish the expected result first, rather than declaring any self-decision universally allowed or forbidden.

This article turns one role combination into a concrete UAT pack. The earlier [fictional population guide](/blog/2027/02/02/hrms-uat-data-cover-roles-without-copying-people/) helps construct the necessary specimens; merely including them does not execute the combined-role test.

## Which identities and relationships are required?

Create fictional manager M, direct report R and unrelated employee U. Establish their company and reporting relationships and the account intended to act as M. Include the person who should decide M's own request where the authorised process requires another owner.

Confirm the test accounts' actual permissions. A temporary administrator grant used to prepare data can invalidate the result if it remains active during execution.

The [Odoo 20 access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) describes roles, groups and permission management. It provides a security context, not proof that a particular combined account matches the organisation's intended decision boundary.

## How should expected actions be defined?

Write expectations for the relevant process and population. Separate viewing, editing, submitting, deciding and exporting; one allowed action does not establish all the others.

| Acting account | Target | Expected decision to establish |
| --- | --- | --- |
| M | Own request | Permitted self-service actions and required decision route |
| M | R's request | Scope of manager review and authority |
| M | U's request | Intended restriction or specifically authorised exception |
| R | M's request | Appropriate employee visibility only |
| Designated reviewer | M's request | Required independent decision path, if applicable |

Do not fill the matrix from the system's current behaviour. Obtain the expected basis from the responsible process and security owners before running the test.

## What reusable execution sheet can be used?

Complete one row per action, preserving the relevant configuration and fixture version:

| Field | Test entry |
| --- | --- |
| Scenario/action reference | ______ |
| Acting ordinary account and active role combination | ______ |
| Target specimen and relationship | ______ |
| Expected permitted or denied result | ______ |
| Authorised process basis | ______ |
| Route tested: screen, report or other interface | ______ |
| Actual result and minimal evidence | ______ |
| Difference, owner and required retest | ______ |

Use fictitious sensitive values to distinguish records. There is no need to expose actual employee details to demonstrate an inappropriate retrieval.

## What happens in the own-request scenario?

M submits a harmless fictional request through the ordinary employee route. The observer checks the available actions and attempts only the authorised test steps needed to verify the intended boundary.

If another reviewer is required, establish that the request reaches that owner and that M cannot complete the restricted decision through another supported route. Hiding one button would be insufficient if an export, direct action or alternative form bypasses the same intended boundary.

If the policy explicitly permits an action, verify that it remains usable. Security acceptance is not improved by blocking legitimate self-service indiscriminately.

The [export-permission guide](/blog/2027/01/16/hrms-export-permissions-test-beyond-the-screen/) provides related channel-specific checks when the request involves a downloadable result.

## Which variations deserve separate cases?

Change R's manager after the request begins. Establish whether the original or new reviewer should act under the approved process and whether the actual route follows that decision.

Add temporary delegated cover and identify any standing permissions M already holds. A delegation ending may not remove authority arising through another legitimate role. The test should explain that difference rather than concluding expiry failed solely because some action remains available.

Include a company context change where relevant. Do not assume one team relationship gives the manager identical access to every company or employee population.

## How should a failed result be handled?

Record the action, expected basis, observed outcome and effective account. Distinguish a wrong fixture relationship from an implementation permission gap; both can produce the same visible surprise.

Keep the original evidence and the corrected configuration reference when retesting. A later pass does not make the first run a pass, and it should not erase what caused the issue.

Avoid copying complete test-account credentials or sensitive response bodies into a general defect ticket. Provide the minimum appropriate evidence through the approved review route.

## What makes the pack ready for acceptance?

Review the matrix with both process and access owners. Confirm that it includes useful employee actions, intended manager authority and representative denied actions through the actual account combination.

The pack is ready when the reviewer can explain why M may act on one record and must not act on another. Passing isolated employee and manager demonstrations cannot establish the result of combining them in the same person's working account.

*Official access-rights text reviewed on 17 December 2026 from the retained December cache. Accounts and requests are fictional; no production permission test or universal self-approval policy is asserted.*
