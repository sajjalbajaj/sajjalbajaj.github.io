---
layout: post
title: "HRMS Tenant Isolation: Test the Company Boundary"
date: 2026-12-17 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Multi-Company, Security, Privacy, Integration, ERP, Best Practices]
hub: hr
description: "Review HRMS tenant isolation through search, record access and integration tests. Separate a company selector from an enforced company data boundary."
faqs:
  - q: "Does a company selector prove tenant isolation?"
    a: "No. It can change the current working context without establishing every access boundary. Verify the intended record, action and channel restrictions independently."
  - q: "Are an Odoo company and a separate SaaS tenant the same thing?"
    a: "Not necessarily. Odoo multi-company configuration and a provider's tenant architecture describe different design choices. Establish the actual data and identity boundaries before interpreting either label."
  - q: "Can shared-service HR legitimately work across organisations?"
    a: "Yes, where the organisation authorises a defined scope. Test that exception as deliberately as the ordinary restriction, rather than granting broad access to make administration convenient."
---

**Short answer:** Test HRMS tenant isolation against the records, actions and interfaces a person or integration can actually use. A company selector or filtered screen is insufficient evidence of separation. Define the permitted organisational scope, including approved shared-service exceptions, and verify that requests outside that scope are rejected without disclosing employee information.

## What boundary are you trying to establish?

A business may use separate databases, logical tenants in one service, several companies in one database or a combination of those arrangements. The word tenant does not tell an HR manager which information is shared or which controls enforce separation.

Start with an organisational diagram that identifies employee records, user identities, integration accounts and the administration model. Determine whether a shared service handles related companies under a common policy or unrelated organisations under separate agreements. Those circumstances can require different design and review decisions.

Microsoft's [multitenant data architecture guidance](https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/approaches/storage-data) discusses storage and isolation choices. It is a design reference, not proof that a particular HRMS uses Azure or implements one of those choices correctly.

## What does a boundary failure look like to an employee?

Consider an illustrative group with two companies and a central HR team. A local manager is supposed to handle only their own company's staff. Their default list is correctly filtered, but a saved link opens an employee record in the other company.

The initial demonstration appeared successful because the reviewer inspected only the default screen. The employee's concern is whether the manager can access their record, not whether a company name appears at the top of a page.

Investigate the actual route before concluding that the whole architecture has failed. A deliberate shared record, a misassigned group and an incorrectly scoped endpoint can produce different symptoms. Preserve enough evidence to identify the mechanism without copying personnel information unnecessarily.

## Which access paths need testing?

Use fictional records belonging to different scopes. Define the expected outcome for each route:

| Route | Example question |
| --- | --- |
| Search | Can a local user discover another company's employee by name or reference? |
| Direct record link | Does the application recheck access when the user knows an identifier? |
| Relationship field | Does a contact or manager lookup reveal records outside the intended scope? |
| Report or export | Is the permitted population consistent with the employee screen? |
| Integration | Can a service request nominate a company outside its authority? |
| Shared-service role | Does the approved wider role work without granting unrelated administrative capabilities? |

Do not treat obscured identifiers as a security mechanism. A system should enforce the appropriate authorisation even when a caller knows a record reference.

## How does Odoo multi-company fit this discussion?

Odoo documents [multi-company operation](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) and [access rights](https://www.odoo.com/documentation/20.0/applications/general/users/access_rights.html). Review those mechanisms in the actual installed database, including user groups and any custom modules.

A company-aware application can still include intentionally shared records. Identify which objects are shared and why, instead of assuming every visible record must have a company-specific copy. Conversely, an employee record's company field alone does not demonstrate that every related attachment, report or API route is restricted appropriately.

This article does not claim that Odoo multi-company is interchangeable with a managed SaaS provider's tenant isolation guarantee. The architecture, contractual scope and implementation evidence need their own assessment.

## How should a shared-service exception be defined?

Describe the role's purpose and permitted actions across the relevant organisations. An HR specialist may need to prepare records in two companies while a local supervisor needs only a narrower view. Permission to assist another company need not imply permission to change all application settings.

Name the exception owner and the process for review when responsibilities change. Avoid expanding access simply because a user encounters an unexplained error. Diagnose whether the blocked action is legitimate before changing the boundary.

Keep ordinary users in the acceptance test. An administrator who can open everything cannot demonstrate that a restricted person is correctly limited, and a screen recording made under the wrong identity can produce a misleading result.

## What does an illustrative acceptance sequence show?

The local manager searches for a fictional employee in their own company and performs the permitted action. They then attempt the same search and direct-link route for a fictional employee in the other company. The expected outcome is established by the approved role policy, not improvised during the demonstration.

The central HR specialist repeats the relevant actions under their approved wider role. The test confirms both the intended restriction and the legitimate exception. Finally, an integration request tries to change the company parameter while keeping the same service identity. The destination must evaluate the actual permitted scope.

Record outcomes without exposing genuine employees. A denied result should also be reviewed for unnecessary detail that could reveal the existence or attributes of a record the caller should not access.

## What should be retained after testing?

Keep the scope definition, identities used, fictional test records, expected outcomes and observed results. Preserve implementation limits, such as a custom export route that has not yet been assessed. A partial test is useful when labelled as partial; presenting it as complete tenant assurance is not.

For the request context between systems, read [HRMS gateway boundaries](/blog/2026/12/16/hrms-gateways-keep-identity-and-requests-together/). For the evidence needed when a change is disputed, use [HRMS audit reconstruction](/blog/2026/12/16/hrms-audit-evidence-explain-a-sensitive-record-change/).

*Microsoft and Odoo primary sources reviewed on 12 December 2026. The company arrangement and access tests are illustrative. No tenant, employee record or security configuration was accessed or tested for this article.*

For help defining organisational access acceptance, see [Odoo consulting](/services/odoo-consulting/).
