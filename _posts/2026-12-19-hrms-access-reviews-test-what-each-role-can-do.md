---
layout: post
title: "HRMS Access Reviews: Test What Each Role Can Do"
date: 2026-12-19 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Employees, Security, Privacy, ERP Implementation, ERP, Best Practices]
hub: hr
description: "Review HRMS access through employee records, actions and organisational scope. Test ordinary roles and exceptions instead of relying on screen visibility."
faqs:
  - q: "Does hiding a field stop every user from accessing its value?"
    a: "Not necessarily. A layout decision and an enforced access restriction are different mechanisms. Verify the intended boundary through the interfaces used in the actual implementation."
  - q: "Should managers receive administrator rights to resolve access problems?"
    a: "No broad permission change should substitute for understanding the required task. Identify the legitimate action and implement the narrow supported access needed for it."
  - q: "Can an access review rely on the list of role names?"
    a: "No. Roles can inherit permissions or be combined. Review effective access and representative outcomes for the actual identities involved."
---

**Short answer:** Review HRMS access by testing which records a role can discover, read, change and act on within its permitted organisational scope. Role names and screen layouts provide useful context, but effective access is the outcome that matters. Include legitimate exceptions and rejected actions so the review establishes both usability and the intended boundary.

## What employee problem should an access review prevent?

Consider an illustrative line manager who needs to confirm team availability. They can open a staff profile and also see sensitive information unrelated to that task. The manager did not request that information, and the employee would not expect ordinary scheduling work to expose it.

At the same time, another manager cannot perform a legitimate absence approval. Granting both people a broad administrator group would make the second task possible while potentially widening the first problem. A useful review separates those requirements instead of treating every access issue as insufficient permission.

This article uses “Access Rights Studio” as a capability description for permissions design and administration. It does not claim that a named module with that title exists in standard Odoo or that an editor can express every required restriction.

## How should the permission requirement be written?

Specify the role, object, action and scope. “Manager access” is too broad to assess. “A manager may review availability and approve the applicable requests for their assigned team” gives the reviewer something concrete to test, while still requiring a definition of the assigned-team relationship.

Record the distinction between viewing a record and performing a consequential action. A person may need enough information to prepare a request without being authorised to approve it. A reporting role may need aggregated information while not needing access to the underlying sensitive detail.

Odoo's [access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) describes its permission framework. Review effective groups and record rules in the installed environment; the intended business policy should not be inferred from a convenient default group.

## What belongs in a review matrix?

Use a small set of representative actions rather than a long list of unexplained checkmarks:

| Role | Permitted task | Negative test |
| --- | --- | --- |
| Employee | View and maintain approved personal information | Attempt a change reserved for HR review |
| Line manager | Handle agreed team responsibilities | Attempt the same task for another team |
| HR specialist | Prepare records within their assigned function | Attempt unrelated administration or restricted case access |
| Temporary delegate | Perform the authorised covered task | Attempt work outside the delegation scope |
| Integration identity | Update the explicitly supported fields | Attempt another operation or organisational scope |

The matrix is a proposed starting point. Actual roles, employment relationships and specialist restrictions must be agreed by the organisation. Do not use an example as permission to expose information merely because a similar role exists elsewhere.

## Why do combined roles need attention?

One person can hold several responsibilities. A specialist may also act as a manager or temporary approver. The resulting effective access can differ from a test of each role in isolation.

Inspect inherited or combined permissions and any organisation-specific overrides. A role review that checks only the most recently assigned group may miss a broader permission retained from an earlier job. Reassignments and temporary coverage are useful scenarios because they reveal whether access accumulates without deliberate review.

Keep the identity used for a test explicit. An administrator may see records the ordinary user cannot, and a tester who switches companies or roles during a demonstration may unintentionally change the conditions being assessed.

## What does an illustrative review reveal?

The organisation defines the line manager's requirement as reviewing availability and approving the relevant team request. Testing shows that one account has a legacy HR group from an earlier assignment, while another lacks the relationship used to identify its team.

The corrective decisions differ. The first needs a review of unnecessary retained access. The second needs the intended team relationship or supported permission configuration repaired. Giving both more rights would conceal the distinction.

After correction, repeat the original tasks and the negative cases. Confirm the manager can perform the legitimate action and cannot perform the equivalent action outside the approved scope. A successful approval alone does not establish the boundary.

## Which interfaces should be considered?

Start with the interfaces the role actually uses: ordinary forms, searches, reports and approved integrations. Add other relevant channels where the implementation exposes the same information. A restricted-looking screen should not be accepted as the sole evidence for a sensitive-data boundary.

Separate discoverability from full access. A lookup that reveals employee names or sensitive categories can matter even if the underlying record cannot be opened. Define what information the user needs to complete the legitimate task and review unnecessary disclosure accordingly.

Do not extend the assessment through uncontrolled experimentation on genuine personnel data. Use fictional records or another authorised test arrangement, and retain only the evidence needed to document the result.

## How should exceptions and expiry be handled?

Give approved exceptions a purpose, owner and review condition. Temporary coverage should have a defined end or review point rather than becoming permanent through neglect. If the application cannot enforce a requested expiry directly, document the operational control and test that it is followed.

Access removal can affect pending work. Identify requests awaiting the departing approver and decide who will receive them. Removing permission without addressing those dependencies can protect the boundary while leaving employees unable to obtain a decision.

For organisational scope, read [HRMS tenant and company boundaries](/blog/2026/12/17/hrms-tenant-isolation-test-the-company-boundary/). For explaining a disputed change, use [HRMS audit evidence](/blog/2026/12/16/hrms-audit-evidence-explain-a-sensitive-record-change/).

*Odoo 20 access guidance reviewed on 12 December 2026. Roles, tasks and review results in the example are illustrative. No genuine employee access or installed permission configuration was tested.*

For help specifying ordinary-user acceptance before changing permissions, see [Odoo consulting](/services/odoo-consulting/).
