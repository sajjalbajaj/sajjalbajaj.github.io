---
layout: post
title: "CMDB: Retire Old Links Without Erasing Change History"
date: 2027-01-30 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Asset Management, Data Quality, Integration, Operations, Reporting, Project Management, Best Practices]
hub: services
description: "Retire old CMDB relationships without rewriting incident and change history. Check effective dates, downstream views and discovery feeds after migration."
faqs:
  - q: "Should an obsolete CMDB relationship always be deleted?"
    a: "Choose a supported lifecycle and retention approach for the organisation's evidence needs. Removing a relationship from the current service view should not silently destroy history needed to explain earlier decisions."
  - q: "Does a discovery tool finding communication prove an active business dependency?"
    a: "No. The observation needs its environment, time and meaning established. An old endpoint, background probe or migration test can produce activity without the current service depending on it."
  - q: "Why can a retired relationship reappear?"
    a: "An import or discovery rule may still treat an older source as authoritative. Investigate the source identity and reconciliation rule rather than repeatedly deleting the visible link."
---

**Short answer:** Retire an obsolete CMDB relationship through a controlled lifecycle that separates the current service model from historical evidence. Verify the effective change, affected views and source feeds. A cleaner current diagram should not rewrite what earlier incident or change reviewers were shown, and an old discovery rule should not silently recreate the retired link.

## What is different from checking whether a relationship is trustworthy?

The earlier [configuration relationship guide](/blog/2027/01/03/helpdesk-use-configuration-relationships-with-evidence/) explains how to establish the meaning and evidence behind a service dependency. This article starts after a reviewer has supported the conclusion that a relationship no longer applies.

The next decision is how to represent its retirement. Deleting a row may simplify today's diagram while removing context needed to explain a previous change. Leaving it active may keep producing misleading impact assessments.

Treat those as different information needs rather than choosing between an inaccurate present and an erased past.

## How can a migration leave two misleading outcomes?

In an illustrative migration, an application moves from Database A to Database B. The old active relationship remains in the service map, so a maintenance review overstates the impact of stopping Database A.

An administrator deletes the old relationship to fix the map. A later reviewer examining an incident from before migration now sees no relationship to Database A and cannot reproduce the earlier impact assessment.

Both actions concern the same link, but the decisions relate to different periods. The model needs a supported way to distinguish when the relationship applied, when it ceased and what evidence established the transition.

## What guidance supports maintaining relationship context?

Atlassian's [CMDB overview](https://www.atlassian.com/itsm/it-asset-management/cmdb) describes configuration relationships and change history, and identifies accuracy and reconciliation as practical concerns. The lifecycle design below is an operational recommendation, not a claim that every CMDB product exposes identical history controls.

Verify the selected platform's actual versioning, export and retention behaviour before relying on it to reproduce a prior state. A modified timestamp alone may not establish the old relationship's contents or effective period.

## What should the retirement decision record?

Keep the relationship identity, its meaning and the evidence for ending its current use. Distinguish when the technical transition occurred from when the record was updated.

| Element | Reason it matters |
| --- | --- |
| Relationship identity | Distinguishes this link from similar items or environments |
| Effective period | Explains which service state the link represents |
| Retirement evidence | Connects the change to a supported migration or configuration result |
| Decision owner | Identifies who accepted the current model |
| Historical reference | Preserves context for earlier incidents and changes |
| Source handling | Prevents an obsolete feed from restoring the old active link |

The representation could use supported lifecycle states, versioned records or another reviewed design. Do not invent product instructions where the actual platform has not been checked.

## Which downstream views need review?

Inspect current impact diagrams, change templates, incident links, exports and automated routing that use the relationship. A retired link may remain active in a cached report or external copy even when the primary screen is correct.

Decide how a historical query should behave. A report about last month's incident needs that period's supported context, while tomorrow's maintenance decision needs the current model. Label snapshots and effective dates so readers can distinguish them.

Do not infer that historical information is wrong simply because it differs from today's configuration. The purpose is to preserve an explainable transition, not make every report display the latest state retrospectively.

## What if discovery recreates the relationship?

Investigate which observation or import produced the new link. It might be a stale source, a temporary migration connection or a genuinely reintroduced dependency. The response depends on that evidence.

Compare source priority, environment and identity matching. A rule that merges test and production items can repeatedly reintroduce the wrong relationship even when every individual import completes successfully.

Correct the supported reconciliation rule through the relevant change process. Repeated manual deletion treats the visible symptom while leaving the source behaviour unchanged. Preserve the investigation so another administrator does not recreate the same workaround later.

## What should the acceptance exercise demonstrate?

Use fictional configuration items and a migration between them. Verify the current impact view, a historical incident view and the next discovery or import cycle. Include an old source attempting to reintroduce the retired relationship.

The expected result is a current model that excludes the obsolete dependency, an appropriate historical account and a visible review path for conflicting new evidence. That lets the service team improve today's decisions without rewriting the basis of yesterday's ones.

*Official CMDB guidance reviewed on 13 December 2026. The migration and lifecycle checks are illustrative; no discovery rule, configuration item or production relationship was modified.*
