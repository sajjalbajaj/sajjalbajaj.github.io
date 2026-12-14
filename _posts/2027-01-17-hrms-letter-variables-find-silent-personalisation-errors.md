---
layout: post
title: "HRMS Letter Variables: Find Silent Personalisation Errors"
date: 2027-01-17 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Documents, Email, Studio, Employees, Data Quality, Best Practices]
hub: hr
description: "Check HRMS letter variables against their data sources and effective dates. Review generated specimens for company, recipient and missing-value errors."
faqs:
  - q: "Does approved template wording prove the generated letter is correct?"
    a: "No. The wording can be approved while variables resolve to the wrong person, company or date. Review representative generated documents as well as the template."
  - q: "Should missing employee values silently use a generic default?"
    a: "Only where the authorised design establishes that default is appropriate. Otherwise make the missing information visible for review instead of generating misleading wording."
  - q: "Can a template automatically determine the correct legal employing entity?"
    a: "Do not assume that. Establish the intended source and effective context, then obtain the appropriate review for the actual document and arrangement."
---

**Short answer:** Validate a personnel letter's variable sources, not just its wording. Establish which employee, company and effective-date context each value should use, then review generated specimens covering normal and exceptional cases. A polished letter can contain a silently wrong employing entity or recipient because its placeholder resolved successfully to the wrong source.

## Why does a correct template produce an incorrect letter?

Consider an illustrative employee transferring between two group companies. The approved letter template uses the current user's active company for its address block. The HR administrator happens to be working in the other company when generating the letter, so the document names the wrong entity.

Nothing is technically blank or broken. The variable returns a valid value, and the layout looks professional. The failure is that the value does not represent the document's intended business context.

This guide concerns variable-source and specimen review. It does not determine legally required letter wording or establish the validity of an employment document.

## What should every important variable explain?

Treat a variable as a small data decision. Identify its intended meaning, source and relevant date rather than relying on a convenient field name.

| Variable question | Example failure |
| --- | --- |
| Which person? | Contact recipient differs from the employee concerned |
| Which company? | User's active company replaces the employing entity |
| Which date? | Current profile value replaces the value effective for the letter |
| Which address? | Worksite address is mistaken for the required correspondence address |
| Which language? | A default produces wording outside the intended review scope |
| What if missing? | A blank or generic phrase conceals an unresolved requirement |

Different documents may legitimately require different sources. Do not make one global company variable serve every purpose without checking the business meaning.

## What does Odoo document about placeholders?

The [Odoo 20 email-template documentation](https://www.odoo.com/documentation/20.0/applications/general/companies/email_template.html) explains that dynamic placeholders reference database fields and can be used in message content and other template settings. It also describes combinations of fields and related models.

That verifies a mechanism for personalised content. It does not establish that a particular placeholder is the right source for a personnel letter. A relation that returns a company name still needs the appropriate business meaning.

This article treats Template Studio as a requested capability, not a verified standard HR letter product. Check the actual generation engine, document type and installed customisations before relying on any variable path or default.

## How should specimen cases be chosen?

Use fictitious records that expose assumptions rather than only the simplest happy path. Include different companies, a future transfer, a missing optional value, a missing required value and a recipient different from the employee concerned.

Review the rendered document, subject, recipient route and attachments where relevant. A correct PDF can still be sent to the wrong contact, while a correct email can contain an old attachment.

Keep an expected result for each specimen. A reviewer should know the intended entity, person and dates before generation. Otherwise they may approve whatever plausible values appear on the page.

The earlier [template-version guide](/blog/2026/12/19/hrms-templates-keep-published-wording-traceable/) addresses approved wording and published versions. This follow-up focuses on values inserted into that wording.

## What happens in the cross-company letter example?

The document owner identifies the intended entity and effective context for the letter. The implementation owner traces the address-block variable and finds that it depends on the generator's active company rather than the authorised source.

They correct the design through the approved process and test the same fictitious employee while the generator uses different company contexts. The letter should follow the intended document context rather than whichever company the operator last selected.

The owner also reviews whether earlier generated or issued documents were affected. Regenerating a template does not automatically correct files already sent. Any reissue follows the authorised document and employee-communication process.

## How should missing and changed values behave?

Define which missing values should stop generation and which can be omitted safely. A default should be explicit and appropriate to the document, not a workaround that makes every file appear complete.

For a historical or future-effective document, establish whether generation uses current values or values applicable to the stated period. If the system cannot represent the required history, expose that limitation and use an authorised review route.

Do not silently update an issued letter when an employee profile changes. The organisation needs a distinguishable issued artifact and an understood correction process. The current profile and the document sent last month can legitimately differ.

## What should acceptance evidence contain?

Keep the template version, specimen inputs, expected values and generated result available to authorised reviewers. Record the source logic for important variables and unresolved limits without copying unnecessary sensitive data into a general technical ticket.

Include a generation by a user with limited access. A template service should not reveal private values merely because its own execution identity has broad permissions. Review the actual route used to populate and deliver the document.

The process is ready when the owner can explain why each material value appears and reproduce representative results. A successful merge operation proves that variables resolved; it does not prove they resolved to the right business facts.

*Official template scope reviewed on 13 December 2026. All specimens are illustrative and fictional; no legal wording or issued employee letter was changed.*
