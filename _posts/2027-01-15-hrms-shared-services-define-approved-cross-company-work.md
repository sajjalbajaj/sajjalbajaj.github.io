---
layout: post
title: "HRMS Shared Services: Define Approved Cross-Company Work"
date: 2027-01-15 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Multi-Company, Security, Privacy, Employees, Integration, Best Practices]
hub: hr
description: "Define HRMS shared-service access by task, company and data scope. Verify legitimate central work without assuming every employee record should be shared."
faqs:
  - q: "Does a central HR role justify access to all companies and fields?"
    a: "Not automatically. Define the actual responsibilities and information required. A central contact directory and a payroll processing role can need materially different access."
  - q: "Are company filters equivalent to tenant isolation?"
    a: "No. Establish the actual deployment and security boundaries. A selected company or visible filter does not by itself prove that another company's data is inaccessible."
  - q: "Can a company selector establish the complete access boundary?"
    a: "It is part of the interface context, not sufficient evidence by itself. Verify ordinary-user outcomes through relevant screens, reports, exports and integrations."
---

**Short answer:** Define shared HR services as specific cross-company tasks with an authorised population and field scope. Preserve company boundaries while granting the access the central role actually needs. Test both legitimate central work and inappropriate cross-company retrieval; a broad “central HR” label does not explain every permission it might contain.

## Why does central administration create a difficult boundary?

Consider an illustrative group with three employing companies. A central team maintains work contact details for all three, while payroll responsibility remains separate within each entity. The implementation grants the central team a broad HR administrator role to make directory updates easy.

The team can now retrieve salary and private records outside its assigned responsibility. The business need for cross-company work was real; the permission granted went further than the stated purpose.

The appropriate response is not to deny all central work. It is to define the actual shared-service responsibility and establish a suitable, verified boundary.

## What task should the access support?

Break a broad role into the actions it performs. Maintaining a directory, coordinating onboarding, reviewing benefits and processing payroll can require different records and authority. Do not assume they should share one all-purpose role.

| Scope element | Example clarification |
| --- | --- |
| Task | Which central service is being provided? |
| Companies | Which entities participate in that service? |
| Population | Which employees or cases are included? |
| Information | Which fields and documents are necessary? |
| Action | View, update, approve or export what? |
| Exception | What temporary or unusual access is authorised? |

Include read and write responsibilities separately. Someone permitted to check an onboarding status may not be authorised to change employment terms or approve a payroll input.

## How do company and tenant concepts differ?

The [Odoo 20 multi-company documentation](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) provides the application context for working across companies. The [access-rights documentation](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html) provides related permission guidance.

Those concepts should not be labelled as a verified isolated-tenant architecture without reviewing the actual deployment. A company in a shared database, a separate database and a tenant in an external service can represent different boundaries.

Microsoft's [multitenant storage guidance](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data) discusses architectural choices for sharing and isolating data. It supports asking which boundary is actually implemented rather than inferring isolation from a company field alone. This article makes no claim that a particular deployment uses any one of those architectures.

## How should an authorised exception work?

An exceptional cross-company case needs a defined purpose, approving authority, scope and end condition. For example, a temporary central review should not become standing access to all personnel documents because the application can grant it easily.

Keep the exception visible to the appropriate reviewer. Record whether it adds a company, a population or an action, and identify how the end state will be verified. A free-text note that says “approved by management” is difficult to evaluate without the actual scope and period.

Check conflicting roles. A user may hold several legitimate permissions whose combination creates broader access than intended. Testing each role independently may miss the ordinary user's combined outcome.

## What happens in the directory-maintenance example?

The service owner establishes which work contact fields the central team maintains and which companies are included. The security design is assessed against that requirement, including whether the available mechanisms can enforce the intended restriction.

The team tests a normal directory update and representative attempts to retrieve or change unrelated sensitive information. If the desired scope cannot be enforced through the proposed role, the implementation needs a different controlled arrangement or an explicit unresolved design decision.

The central team's genuine work remains supported. The organisation does not claim the boundary is narrower than the actual permissions simply because users promise not to open other records.

## Which channels need verification?

Test screens, reports, exports and the interfaces relevant to the service. A company filter that hides rows in a list can be insufficient if a saved export or external query uses another scope.

Use ordinary shared-service accounts, not an administrator demonstration. Include company switching and combined-company views where supported. Check whether the user can modify the scope themselves and what the server enforces.

The [tenant-boundary guide](/blog/2026/12/17/hrms-tenant-isolation-test-the-company-boundary/) addresses isolation acceptance. This follow-up concerns deliberately authorised central work that must cross some boundaries while preserving others.

## How should the arrangement remain current?

Review the role when a company joins or leaves the shared service, when responsibilities change or when a new data destination is added. A previous approval for contact maintenance should not silently cover a later payroll export.

Preserve ownership of the service definition and the technical permission design. A role can remain technically active after the organisational service that justified it has ended.

Use fictitious company populations in acceptance testing, including a non-participating entity and an authorised temporary exception. The process is ready when reviewers can explain both why central work succeeds and why unrelated retrieval remains unavailable. The word “shared” should describe an approved responsibility, not an unexplained absence of boundaries.

*Official application and architecture sources reviewed on 13 December 2026. Examples are illustrative; no live tenant-isolation test or legal data-sharing conclusion is asserted.*
