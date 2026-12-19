---
layout: post
title: "HRMS Report Sharing: Preserve Context When Charts Travel"
date: 2027-02-25 12:00:00 +0530
editorial_track: hrms
tags: [HR, Human Resources, Reporting, Analytics, Multi-Company, Data Quality, Documents, Best Practices]
hub: hr
description: "Keep HRMS chart meaning intact in slides and exported files. Use a context receipt for company scope, reporting dates, counting units and limitations."
faqs:
  - q: "Is a chart title enough to preserve the meaning of an HR report?"
    a: "Usually it needs additional context such as the population, unit, period and material exclusions. A copied chart can lose the filters that made its original meaning clear."
  - q: "Should an exported chart include every personnel record behind it?"
    a: "No. Provide enough context to interpret the permitted aggregate without unnecessarily exposing source records. Review the audience and sharing route separately."
  - q: "Does selecting several companies prove the chart is a valid consolidated workforce total?"
    a: "No. Confirm the counting unit, overlap treatment and included entities. Application selection alone does not establish a suitable consolidation definition."
---

**Short answer:** Attach the reporting context to an HRMS chart before it leaves its original screen. Preserve the included companies, reporting period, counting unit and material limitations in the shared artifact. A viewer should not need access to the author's session to discover what the total actually represents.

## What goes wrong when a chart becomes a slide?

A fictional analyst copies a headcount chart into a management presentation. In the application, selected companies and an as-at date were visible in surrounding controls. The slide contains only the chart and the title “Workforce”.

A reader interprets the value as the current total across the whole organisation. The analyst intended an earlier snapshot for two entities, counted by employment relationship. The exported picture is visually accurate but no longer carries enough information to support that interpretation.

The [headcount-definition guide](/blog/2026/12/31/hrms-dashboards-reconcile-the-headcount-story/) establishes the measure itself. This article preserves its meaning when an extract or chart travels beyond the original report.

## Which context must travel with the result?

Think about the questions a new reader cannot answer from the picture alone. A date printed in a file name may be the export date, while the chart concerns an earlier reporting period. A company logo may identify the presentation owner rather than the included entities.

| Context item | Ambiguity it resolves |
| --- | --- |
| Measure and counting unit | People, employment relationships or another defined unit? |
| Included population | Which companies and arrangements contribute? |
| Reporting reference | As-at date or interval, with relevant period basis? |
| Extraction reference | When and from which report version was it prepared? |
| Material exclusions | Which missing or filtered records affect interpretation? |
| Permitted use | What decision was the extract prepared to support? |

Do not copy every filter indiscriminately. Preserve what changes the meaning, and make restricted context available through an appropriate reference rather than exposing unnecessary personnel detail.

## Which inline context receipt can be attached?

Use the following alongside a chart, on a notes page or in an accompanying report section that remains available to its recipients:

| Context receipt field | Entry |
| --- | --- |
| Chart/report identifier and version | ______ |
| Measure and counting unit | ______ |
| Included entities and population | ______ |
| Reporting period or as-at date | ______ |
| Material exclusions and known gaps | ______ |
| Prepared/extracted reference | ______ |
| Authorised audience and intended use | ______ |
| Meaning or source questions owner | ______ |

The receipt should survive the intended distribution. If recipients routinely copy a single chart, place essential interpretation directly with it. A separate note that is never forwarded may not solve the problem.

## What does Odoo documentation establish?

The [Odoo 20 export reference](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes choosing records and fields for export. The [multi-company reference](https://www.odoo.com/documentation/20.0/applications/general/companies/multi_company.html) describes selecting company contexts and authorised multi-company operation.

Neither establishes that a screenshot, presentation or custom export retains every filter and definition. Verify the actual report and sharing method. The receipt is a proposed interpretation aid, not a claimed native chart watermark or certified consolidation feature.

## How is the fictional slide corrected?

The analyst checks the source definition and labels the included entities, reporting date and relationship-based unit. The presentation no longer presents the result as a universal current-person total.

If management needs a different measure, the team requests the appropriate report. Relabelling an earlier scoped extract as current group headcount would not answer the new question.

The analyst also records any known excluded class. A chart can be useful with a declared limitation; hiding that limitation invites a decision beyond what the result supports.

## What happens after the recipient combines charts?

A recipient may add several entity charts or compare a previous extract with a new one. Provide the definitions needed to identify whether their units and periods are compatible before combining them.

Where one person has multiple relationships, adding entity totals can have a different meaning from counting distinct people. The receipt should state the intended unit without pretending to resolve every possible downstream analysis.

The [snapshot-report guide](/blog/2027/01/13/hrms-snapshot-reports-stop-rewriting-past-headcount/) addresses preserving an issued historical view. Portable context serves a different purpose: explaining that view wherever it is legitimately shared.

## How should portability be tested?

Give a reviewer only the proposed shared artifact. Ask them to identify its scope, unit, time reference and main limitation. Then compare their answers with the source report definition.

Include a chart copied without the surrounding report page and an export opened outside the original application. If essential context disappears, change the artifact or the agreed distribution route.

A sound result allows an authorised reader to interpret the evidence without guessing which company filter or reporting date the author had selected. Rendering the same bar heights is only part of that requirement.

*Official export and company text re-read on 19 December 2026 from retained December sources. Charts and interpretations are fictional; no live workforce extract or external presentation was produced.*
