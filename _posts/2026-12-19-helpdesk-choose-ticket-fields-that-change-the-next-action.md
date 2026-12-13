---
layout: post
title: "Helpdesk: Choose Fields That Change the Next Action"
date: 2026-12-19 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Odoo, Odoo 20, Studio, Data Quality, Customer Support, Best Practices, Customer Management]
hub: services
description: "Choose support fields by the routing or decision they enable. Test missing data, conditional requirements and visibility before adding mandatory inputs."
faqs:
  - q: "Should every support field be required at submission?"
    a: "No. Require information only when it is genuinely needed at that step and the requester can reasonably provide it. Later investigation can enrich the case without blocking initial reporting."
  - q: "Does hiding a field establish that its data is protected?"
    a: "Not by itself. View visibility and data-access controls are separate concerns. Verify the intended permissions and all relevant access paths rather than relying on a hidden input."
  - q: "How should a team decide whether to add a custom field?"
    a: "Name the decision, action or report that needs the value, define its meaning and owner, and establish what happens when it is missing or uncertain. Remove fields with no justified use."
---

**Short answer:** Add a support field when its value changes a real decision, action or justified report. Define the meaning, who supplies it and when it is needed. Test uncertain and missing values before making it mandatory. A longer form can increase the appearance of control while making legitimate customer issues harder to report.

## Which problem should the field solve?

Imagine an illustrative equipment support team asking every requester for a serial number, installation date, fault category and contract reference. Some customers can provide all four. Others can only describe the symptom and send a product photograph.

If the form refuses submission without every field, the second group may phone another department or send an unstructured email. The business has collected cleaner-looking form records while pushing difficult cases into a less visible route.

Start with the decisions those fields support. A serial number may identify a specific unit. A contract reference may help establish which agreement to review. A customer-selected fault category may be only an initial suggestion, not a diagnosis.

## What belongs in the field register?

| Field decision | Question to answer |
| --- | --- |
| Purpose | Which action or analysis depends on the value? |
| Definition | What does this value mean, including unknown or not applicable? |
| Source | Who is able and authorised to supply it? |
| Timing | Is it needed at intake, triage or later investigation? |
| Validation | What makes the value usable rather than merely nonblank? |
| Ownership | Who corrects or maintains it? |
| Visibility | Which users and connected systems should receive it? |

Use the register to challenge each proposed input. “Management might want it” is too vague to establish a permanent collection requirement without a more specific decision or reporting need.

## How do data types change the result?

Choose a type that reflects the meaning. A date, a controlled selection, a reference to another record and a free-text explanation behave differently in validation and reporting. A serial reference that contains leading zeroes should not be treated casually as a quantity.

Odoo's [fields and widgets documentation](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) explains simple and relational fields and configurable properties. Verify the actual model and available configuration before adding fields to a Helpdesk process. A visible input on one form is not proof of consistent behaviour across every intake or integration path.

Keep labels and help text meaningful for the person entering the data. A customer should not need to understand the organisation's internal team codes to describe a fault.

## When should a field become mandatory?

Make the requirement specific to the step that needs it. Intake may require enough information to contact the requester and understand the issue. A later approval could require a verified asset reference. An investigation may establish a category that the customer could not reasonably select at the start.

Define an exception path where important work must proceed despite incomplete information. The exception should identify what is missing and who will obtain it. It should not encourage agents to enter invented values simply to pass validation.

Conditional requirements can improve relevance, but their conditions need tests. If selecting “Other” is the only way to submit a legitimate request, examine the classification rather than treating every such entry as user error.

## What happens in the equipment example?

The team identifies a minimum initial record: contact route, issue description and enough product context to begin triage. A customer with no accessible serial label can provide an approved alternative description or image, with the missing serial reference visible for follow up.

The agent later confirms the unit and records the verified serial reference. The contract question is reviewed by the appropriate owner rather than answered from the customer's uncertain selection. The fault category is updated after investigation where necessary.

This design does not promise eligibility or a particular technical remedy. It makes the information state honest and keeps the next action owned.

## Why must every intake path be checked?

A field that is required on a website form may not be supplied by email, chat or an integration. Decide what the receiving process should do in those cases. Rejecting an API event and displaying a helpful customer form error are different outcomes.

Also test staff-created cases and imported records if those paths are used. A blanket requirement can block a migration or an internal escalation that was valid under the approved process.

Keep the validation rule close to the business decision it protects. If a value is essential only before a particular downstream action, assess whether that transition is the appropriate enforcement point.

## How should field visibility be reviewed?

Separate reducing screen clutter from restricting data access. A hidden field may still exist in a model, export or integration. Review the actual permission controls for sensitive values and test normal user roles.

Check whether the value appears in customer-facing templates, notifications or portal pages. A harmless-looking internal category can expose an unreviewed assessment when inserted into a reply automatically.

Do not collect sensitive information just because a custom field is easy to add. Establish the purpose and approved handling first.

## Which acceptance cases provide useful evidence?

Test a complete request, an unknown value, a not-applicable case and a legitimate request that does not fit the current classification. Submit them through the actual channels in scope and inspect the resulting ticket and next action.

Ask an ordinary agent to correct a mistaken value and explain whether the correction affects routing or reporting. If an integration depends on the old value, confirm how that change is communicated.

Review whether agents use placeholders to bypass the form. Repeated entries such as arbitrary numbers or “test” may indicate a requirement the process cannot satisfy, rather than proof that more validation is needed.

For case meaning, use [what one ticket represents](/blog/2026/12/16/helpdesk-define-what-one-ticket-should-represent/). For initial service setup, see [Helpdesk configuration](/blog/2026/09/28/how-to-set-up-helpdesk-odoo/).

*Official Odoo 20 field documentation reviewed on 12 December 2026. The equipment fields and progressive-enrichment design are illustrative requirements, not a configured database or a claim of universal field-level security.*

For help defining the data needed for a usable support process, see [Odoo consulting](/services/odoo-consulting/).
