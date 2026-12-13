---
layout: post
title: "HRMS Movers: Transfer Role Without Carrying Old Access"
date: 2027-01-12 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Security, Employees, Integration, Multi-Company, Privacy, Best Practices]
hub: hr
description: "Review HRMS internal transfers against the intended access before and after the move. Remove superseded authority while keeping transition work owned."
faqs:
  - q: "Does changing an employee's department remove old system permissions?"
    a: "Not necessarily. Permissions may come from user groups, individual grants, integrations or external systems. Verify each relevant destination and actual role outcome."
  - q: "Should all previous access be removed immediately during a transfer?"
    a: "Follow the authorised transition design. Any necessary overlap should have explicit scope, authority and an end condition rather than becoming permanent access by default."
  - q: "Is a manager's confirmation enough to close the access transfer?"
    a: "It is one source of evidence. Confirm the actual permissions and relevant successful and denied actions through the appropriate verification route."
---

**Short answer:** Reconcile an internal transfer against the intended access before and after the move, including what must be removed. Review individual grants, groups and connected services rather than assuming a department update changes everything. Any transitional overlap needs explicit authority, limited scope and an end condition.

## Why do internal movers accumulate permissions?

In an illustrative organisation, an employee moves from purchasing to a reporting role. The new analytics access is added promptly, but their previous supplier-maintenance and approval rights remain. The transfer checklist closes because the employee can use the new dashboard.

That demonstrates new access, not a completed role transition. The employee now holds a combination of authority that nobody explicitly reviewed.

Another transfer may genuinely need a short handover period. The issue is not that all overlap is necessarily wrong. It is that the overlap must be authorised and ended, rather than emerging as an accidental result of adding permissions without removing any.

## What should the target access state describe?

Start from the responsibilities of the new role and the legitimate handover work. Compare them with the person's actual current access, not merely the standard role template.

| Access category | Review decision |
| --- | --- |
| Required in the new role | Retain or grant through the approved route |
| No longer required | Remove at the authorised transition point |
| Needed temporarily | Define scope, owner and expiry |
| Unexplained individual grant | Investigate before carrying it forward |
| External or indirect authority | Verify in the destination that actually enforces it |

Include company scope and sensitive records where relevant. A person may need the same application in their new job but a different company or data population. Keeping the application name unchanged does not mean the old scope remains appropriate.

## Which systems need review?

The HR record can trigger a transfer, but it may not enforce access in the identity provider, finance application, document repository or analytics platform. Identify each destination and its responsible owner.

Some permissions arise indirectly through groups or roles. Removing one visible grant may leave equivalent authority through another path. Others may be individual exceptions that no longer correspond to any job requirement.

The [Odoo 20 access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) provides a starting point for reviewing user permissions. Its [multi-company documentation](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) provides relevant company-context guidance. Neither proves that changing an employee's department automatically updates all application or external permissions.

## How should the handover be designed?

Define the effective transfer date and the work that must remain owned. Pending approvals, shared inbox items, scheduled reports or document responsibilities may need reassignment. Leaving authority active merely because work is still assigned is an incomplete solution.

If temporary overlap is necessary, record the business reason, permitted actions, approver and end condition. Consider whether the combination creates a conflict that requires additional controls or another design decision.

The earlier [delegation-expiry guide](/blog/2027/01/11/hrms-delegation-end-temporary-authority-on-time/) explains why unfinished tasks should not silently extend temporary authority. A mover's handover needs the same separation between task ownership and permission.

## What happens in the purchasing-to-reporting example?

The access owner compares the employee's actual permissions with the authorised reporting role. They identify the supplier-maintenance and approval rights as requiring a decision, rather than treating them as harmless historical residue.

Pending purchasing work is reassigned or covered through a specifically approved transition arrangement. The new analytics permission is reviewed for the intended company and data scope. It should not automatically include salary or other sensitive datasets simply because they are present in the reporting platform.

After the changes, ordinary-role verification establishes both that required reporting work is possible and that superseded purchasing actions are unavailable. The result is checked at each relevant enforcement point, not inferred from a green HR checklist.

## How should partial updates be handled?

A transfer can apply in one destination while another is delayed. Keep those outcomes visible. A completed HR update should not conceal an unresolved external access change.

The [partial employee-update guide](/blog/2027/01/07/hrms-integrations-reconcile-partial-employee-updates/) describes destination-specific reconciliation and repair. Use that approach to identify which access owner still needs to act, while preserving supported changes already completed elsewhere.

If the transfer is cancelled before its effective date, review scheduled grants and removals. A withdrawn personnel change should not leave a future integration ready to alter access unexpectedly.

## What should be tested before closing the transfer?

Use fictitious employees and representative roles. Include a normal move, an individual exception, multi-company scope, temporary overlap, a delayed destination and a cancelled future transfer.

Verify permitted and denied actions using the intended ordinary accounts. An administrator's view does not demonstrate the employee's actual outcome. Check exports and direct retrieval where they are relevant to sensitive information.

Keep the before-and-after comparison and unresolved exceptions available to authorised reviewers. Avoid copying full sensitive datasets into the evidence simply to prove that access changed; record the minimum appropriate confirmation.

The transfer is complete when required work is possible, superseded authority is removed or explicitly limited, and remaining exceptions have owners. New access alone establishes only one part of that outcome.

*Official permission guidance reviewed on 13 December 2026. Scenarios are illustrative operational requirements, not a production access audit or assurance that a particular system automatically enforces the transition.*
