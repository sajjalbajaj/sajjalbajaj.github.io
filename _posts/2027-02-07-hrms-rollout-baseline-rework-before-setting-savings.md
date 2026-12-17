---
layout: post
title: "HRMS Rollout: Baseline Rework Before Setting Savings"
date: 2027-02-07 13:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, ERP Implementation, Reporting, Data Analytics, Employees, Data Quality, Best Practices]
hub: hr
description: "Baseline HRMS rework before promising rollout savings. Use a touch log to separate repair, legitimate amendment and waiting across comparable requests."
faqs:
  - q: "Does a second touch on an employee request always mean avoidable rework?"
    a: "No. A legitimate amendment, required review or new fact can justify another action. Define the categories before counting repeat touches as waste."
  - q: "Can this worksheet establish the savings a new HRMS will achieve?"
    a: "No. It creates a baseline and a comparison method. Any later improvement needs actual comparable evidence, with changes in scope and measurement explained."
  - q: "Should elapsed waiting time be added directly to staff effort?"
    a: "No. Waiting duration and active handling effort describe different things. Measure them separately unless a justified analysis explicitly relates them."
---

**Short answer:** Establish an administrative rework baseline from comparable requests before setting a rollout savings claim. Record what caused each repeat touch and separate repair from legitimate amendment, required review and waiting. Preserve the sampling scope and definitions so a later comparison can show what changed without attributing every difference automatically to the new HRMS.

## Why does “fewer manual steps” fail as a benefit baseline?

A fictional project proposal says the new employee portal will reduce administration. The current process has several handovers, but nobody knows which involve useful review and which repair missing or inconsistent information.

Counting all handovers as waste would overstate the opportunity. Counting only completed requests could also omit difficult work that was abandoned or remains unresolved.

Here, benefit means proposed implementation value, not an employee compensation entitlement. The article supplies a baseline method and no promised saving or customer result.

## Which population should be observed?

Choose a clearly defined request type and period. Include the relevant channels, employee groups and unresolved cases appropriate to the question. A sample of easy completed requests should not be described as the whole HR workload.

State known exclusions. Seasonal work, a new policy or a temporary staffing change can affect comparison. The baseline should reveal those conditions rather than hide them behind an average.

Keep request count separate from touch count. One request can need several meaningful actions, and one bulk action can affect several requests. Define the unit before recording numbers.

## What should count as rework?

Agree categories with the people doing the work. A useful classification could distinguish:

| Category | Example meaning |
| --- | --- |
| Repair | Correcting an avoidable entry or routing problem |
| Clarification | Obtaining information needed to understand the original request |
| Legitimate amendment | Employee or authorised owner changes the request |
| Required review | A necessary decision under the approved process |
| Waiting | No active handling while a dependency remains open |
| Uncertain | Cause cannot yet be established from available evidence |

These are proposed analytical categories, not a native status model. Do not label employee clarification as fault without understanding why the original route failed to obtain the necessary information.

## Which inline touch log can be used?

Record proportionate evidence without collecting unnecessary personal content. A request reference and category can be sufficient for analysis while detailed context remains in the authorised source.

| Field | Observation entry |
| --- | --- |
| Request type and specimen/reference | ______ |
| Population and observation period | ______ |
| Touch or event | ______ |
| Active handling effort, if measured appropriately | ______ |
| Waiting interval, recorded separately | ______ |
| Category and supporting reason | ______ |
| Could the proposed change affect this cause? | ______ |
| Uncertainty and review owner | ______ |

The last question prevents a general automation claim from absorbing unrelated improvements. A new form may address missing information but not a policy decision whose owner is unavailable.

## What does an illustrative case review show?

Take three fictional requests. The first returns because a required worksite reference was unavailable to the employee. The second is amended after a genuine change of plans. The third waits for an authorised decision without active handling.

The first might reveal a form or process-design problem, but the cause needs review. The second is not automatically avoidable rework. The third has a cycle-time consequence that should not be counted as continuous staff effort.

No numerical saving follows from these examples. Their purpose is to establish categories before the project turns all repeated activity into one inflated benefit total.

## What product evidence is relevant?

The [Odoo 20 Activities documentation](https://www.odoo.com/documentation/20.0/applications/essentials/activities.html) describes planned follow-up work in the application. The [export and import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) provides a route for extracting appropriate records where supported.

Neither establishes a complete effort-measurement system or proves that every recorded activity corresponds to one active handling touch. Review the actual evidence available and supplement it through an appropriate observation method where needed.

This baseline is an operational measurement proposal, not a claim about a native HRMS benefit-calculation feature.

## How should the later comparison be designed now?

Preserve the definitions, population and collection method before launch. Decide which post-launch period can reasonably be compared and what contextual changes must be reported.

A different request mix or policy can change the result independently of the software. If the new system records events more completely, an apparent increase in touches may reflect better observation rather than worse work.

The [KPI-change guide](/blog/2027/01/22/hrms-kpi-changes-preserve-historical-comparisons/) addresses definition changes. Keep the original baseline and explain any restated comparison rather than silently improving its apparent comparability.

## How should findings influence rollout priorities?

Connect observed causes to proposed changes and acceptance evidence. A frequently missing field might justify a better collection route; repeated unowned decisions might need clearer responsibility before any configuration.

Retain causes the project cannot yet address. A benefit plan should not assume that every administrative problem disappears at launch or that the team has already agreed a remedy.

## What makes the baseline ready to use?

Have process participants classify representative fictional or appropriately reviewed observations, then resolve material disagreements about categories. Check that active effort, elapsed waiting and request volume remain distinct.

The baseline is ready when another reviewer can understand what was measured and why. It supports a later evidence-based comparison; it is not itself proof that the rollout will save a particular amount of time or money.

*Official activity and extraction text reviewed on 15 December 2026 from retained December sources. Examples are fictional; no staff observation, measured saving or rollout result was produced.*
