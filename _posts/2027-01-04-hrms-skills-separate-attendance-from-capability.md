---
layout: post
title: "HRMS Skills: Separate Attendance from Capability"
date: 2027-01-04 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Training, Employees, Appraisals, Quality, Planning, Best Practices]
hub: hr
description: "Build HRMS skills records that distinguish course attendance, assessment and authorisation. Check evidence before assigning capability-dependent work."
faqs:
  - q: "Does course completion prove that an employee can perform a task?"
    a: "It shows the defined course requirement was completed. Task competence may need a separate assessment, supervised practice or other evidence appropriate to the role."
  - q: "Should every skill record have an expiry date?"
    a: "Not necessarily. Determine review and expiry requirements from the actual skill, applicable requirements and approved policy. Do not invent a universal renewal interval."
  - q: "Can a skill label automatically authorise regulated or hazardous work?"
    a: "No. Verify the relevant qualifications, permissions, supervision and specialist requirements. A profile label is not a substitute for the required authorisation."
---

**Short answer:** Record learning attendance, demonstrated capability and work authorisation as distinct kinds of evidence. Define what each skill level means and who may assess it. Before using the skills inventory for staffing, check the relevant task, evidence, review conditions and any restrictions; a completed course should not silently become permission to work independently.

## Why does a completed course fail as a staffing decision?

Consider an illustrative employee who attends an introductory session on a new customer-support platform. The course record automatically contributes a “trained” label to their profile. A supervisor searches the skills inventory and assigns the employee to handle complex escalations independently.

The employee attended the session, but nobody assessed that escalation capability. The training record is accurate while the inference drawn from it is unsupported. Renaming “trained” to “expert” would make the confusion worse, not resolve it.

This article describes a learning-to-capability process. It does not certify professional competence, specify safety qualifications or prescribe the requirements for regulated work.

## Which distinctions should a skills inventory preserve?

Start by giving each record a clear meaning:

| Evidence type | What it may establish |
| --- | --- |
| Enrolment | A person is expected to participate in a learning activity |
| Attendance or completion | The activity's defined participation requirement was met |
| Assessment result | A particular assessment was completed against stated criteria |
| Demonstrated skill | Evidence supports a defined capability in a stated context |
| Authorisation | The responsible authority permits specified work under applicable conditions |

These can be related without being interchangeable. A person may complete a course and still require supervised practice. Another may demonstrate a skill through prior experience without attending the new course. The process needs an approved route for evaluating that evidence rather than forcing everyone into a misleading attendance field.

## How should a skill level be defined?

Describe the task or outcome, not just a numerical rating. “Level three” is hard to use if one assessor means independent routine work and another means coaching colleagues through unusual cases.

Agree the evidence appropriate to the capability. Depending on the task, that might include reviewed work, a practical exercise, an assessment or recognised documentation. Define who may assess the evidence and how uncertainty or disagreement is handled.

Record relevant scope. Capability with one process, product or environment may not transfer automatically to another. A broad label should not conceal restrictions that matter to the staffing decision.

Review conditions also need a basis. A qualification may have a defined validity period; a practical skill may need reassessment after a significant process change. Do not manufacture an annual expiry solely because the HRMS offers a date field. Specialist and local requirements must govern where applicable.

## How does this relate to Odoo Employees?

The [Odoo 20 Employees documentation](https://www.odoo.com/documentation/20.0/applications/hr/employees.html) describes learning, certifications, training attendance and a skills inventory. It also describes enabling Skills Management to display experience, skills and certifications on employee profiles.

That establishes relevant places to hold information. It does not establish that every completed training automatically proves competence, that a profile label authorises work, or that a custom staffing rule evaluates evidence appropriately. Check the actual configuration and any integration consuming the data.

The [performance review baseline guide](/blog/2027/01/03/hrms-goals-preserve-the-review-baseline/) addresses a related issue: what expectation applied when evidence was collected. A skills assessment should also make its criteria understandable to the person being assessed.

## What changes in the support-platform example?

The organisation defines introductory participation separately from independent escalation handling. The employee's attendance remains visible and accurate. It is not removed merely because it does not prove the later capability.

The training owner identifies an appropriate practical assessment and supervised work route. Once evidence is reviewed by the authorised assessor, the capability record reflects the supported scope and any remaining limits. Staffing users can then distinguish someone ready for routine work from someone authorised for the more complex task.

There is no claim that the process guarantees better service or a particular productivity gain. Its immediate value is a staffing decision based on what the evidence actually establishes.

A contrasting case involves experienced staff whose knowledge is absent from the system. Counting only course completions would understate their capability. Provide a reviewable route for assessing prior evidence, with the same clarity about standards and assessor authority.

## What exceptions should the process anticipate?

An assessment can be disputed, evidence can expire, and a course can change its content. Preserve enough version context to know what a completion or result represented at the time. Do not overwrite the old course description and imply that earlier participants received the new material.

Consider employee transfers and name changes when importing training records. Stable identities matter more than matching display names. Also restrict access to supporting documents that contain unnecessary personal information.

When a reviewer lacks sufficient evidence, “not yet assessed” is often more accurate than “not competent”. Those labels have different implications for development and staffing. The system should not convert absence of evidence into a negative assessment automatically.

## How should the capability record be accepted?

Use fictitious people with course completion only, assessed routine capability, restricted authorisation and an expired or superseded credential. Ask a staffing user to explain which person can be considered for a defined task and why.

Inspect the evidence relationship, assessor identity, criteria and relevant dates. Confirm that an ordinary user cannot elevate their own authorisation through a profile edit. The result should support an explainable decision and the appropriate follow-up, rather than a colourful skills matrix with ambiguous meanings.

*Odoo scope reviewed on 13 December 2026. Examples are illustrative; professional, safety and regulated-work requirements need the appropriate specialist review.*
