---
layout: post
title: "HRMS Entity Maps: Separate Employer and Service Owner"
date: 2027-02-04 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Multi-Company, ERP Implementation, Employees, Data Quality, Privacy, Best Practices]
hub: hr
description: "Map HRMS employing entities, worksites and shared-service owners before configuration. Keep responsibility relationships clear without assuming access."
faqs:
  - q: "Does the employee's worksite identify their legal employer?"
    a: "Not necessarily. Establish the relationship from the appropriate authorised records and review. A physical location or service team can differ from the employing entity."
  - q: "Does a central HR service become the employer because it handles requests?"
    a: "No such conclusion follows from service ownership alone. Separate administrative responsibility from the underlying employment and organisational relationships."
  - q: "Can a company field in an HRMS settle an uncertain legal relationship?"
    a: "No. The application should reflect a supported decision, not invent it. Uncertain entity or employment mappings need the appropriate specialist review."
---

**Short answer:** Map the employing entity, worksite, organisational reporting line and service owner as separate relationships before configuring employee records. Establish the authoritative source for each and record uncertainty explicitly. A central team handling HR work does not make every employee part of that team's company or justify identical access across entities.

## Where does a company map become misleading?

Consider a fictional group with two employing entities and a central administration team. Staff from both entities work at the same site. A migration spreadsheet contains one column called “company”, filled sometimes with the employer, sometimes the site operator and sometimes the team handling requests.

Importing that column directly would create apparently complete records with inconsistent meanings. No validation of spelling or duplicate names would resolve the semantic problem.

This article focuses on mapping those relationships. The earlier [shared-services access guide](/blog/2027/01/15/hrms-shared-services-define-approved-cross-company-work/) addresses what the central role should be permitted to do once its responsibility is understood.

## Which relationships should the workshop distinguish?

Ask which business question each label answers. Avoid forcing all organisational relationships into one convenient field.

| Relationship | Question to establish |
| --- | --- |
| Employing entity | Which supported employment relationship applies? |
| Worksite | Where is work performed for the relevant period? |
| Reporting line | Who manages the defined work or employee process? |
| HR service owner | Who receives and progresses the administrative request? |
| Payroll responsibility | Which authorised function handles the relevant calculation and review? |
| Data responsibility | Who maintains and approves the source mapping? |

This is not a legal classification formula. Where the underlying employment or entity relationship is uncertain, the appropriate specialist must establish it before the system map is accepted.

## What does Odoo multi-company documentation establish?

The [Odoo 20 multi-company documentation](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) describes multiple companies in one database, company-specific configuration and authorised company selection.

Those mechanisms need a sound organisational map as input. They do not determine which entity employs a person or whether a site and employer should be represented identically. Nor does company selection alone establish tenant isolation or the complete access boundary.

Verify the actual application model and deployment before mapping the worksheet into fields. A vendor-independent relationship should not be assumed to correspond to one named Odoo object without review.

## What specimen crosswalk can be used?

The following fictional rows deliberately distinguish the relationships. They are not a recommended legal structure.

| Specimen | Supported employer | Worksite | HR service owner | Mapping issue |
| --- | --- | --- | --- | --- |
| E-A | Entity A | Shared site | Central HR | None identified in specimen |
| E-B | Entity B | Shared site | Central HR | Same site does not imply same employer |
| E-C | Unconfirmed | Shared site | Local coordinator | Hold employer mapping for review |
| E-D | Entity A before a dated change | Remote site | Central HR | Effective period needs separate mapping |

The unconfirmed row is important. A process that cannot represent uncertainty may silently assign the default company and make the source problem harder to find later.

## How should the crosswalk be completed?

Use this reusable decision record for each distinct relationship type or unresolved source rule:

| Field | Workshop entry |
| --- | --- |
| Source label and meaning | ______ |
| Authoritative evidence and owner | ______ |
| Proposed target relationship | ______ |
| Relevant effective dates | ______ |
| Conflicting source or uncertainty | ______ |
| Specialist or business decision required | ______ |
| Import restriction while unresolved | ______ |
| Acceptance evidence | ______ |

Do not copy full employment documents into a broad mapping spreadsheet merely to support the reference. Keep restricted evidence accessible through the appropriate controlled route.

## How does the fictional spreadsheet get repaired?

The team identifies the different meanings currently stored in “company” and separates them in the migration design. Supported employer mappings are distinguished from site and service-owner assignments.

For E-C, the team obtains an authorised decision rather than selecting whichever entity has the most employees at the site. Work independent of that decision can continue, but dependent import and payroll assumptions remain visibly constrained.

For E-D, the relevant dates are reviewed. Today's organisational picture should not automatically replace the relationship that applied during an earlier period.

## What happens after the map reaches configuration?

Verify that employee views, routing and reports use the intended relationship. A request may need the central service owner for assignment while a payroll review uses employing-entity scope. Those are not necessarily the same filter.

Check the ordinary user's outcome. A correct map does not automatically create correct permissions, especially when users hold several roles or work across companies.

The [tenant-boundary guide](/blog/2026/12/17/hrms-tenant-isolation-test-the-company-boundary/) supplies related access acceptance. Keep that test separate from the question of whether the source relationship itself is correct.

## What makes the mapping ready to accept?

Review representative rows with HR, payroll, data and relevant specialist owners. Include the shared-site and unresolved-entity specimens rather than only obvious single-company examples.

Ask a reviewer to explain which relationship drives each downstream decision and where the evidence comes from. Record limitations and unconfirmed cases instead of making the dataset appear complete by defaulting them.

The map is useful when “company” no longer hides several incompatible meanings. It should give configuration and migration a supported organisational basis, while keeping legal determination and access authority in their proper review processes.

*Official multi-company text reviewed on 15 December 2026 from the retained December cache. Entities and records are fictional; no legal employer determination, import or permission change was performed.*
