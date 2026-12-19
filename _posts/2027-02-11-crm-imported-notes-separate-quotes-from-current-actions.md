---
layout: post
title: "CRM Imported Notes: Separate Quotes From Current Actions"
date: 2027-02-11 10:00:00 +0530
editorial_track: crm
tags: ["CRM", "Migration", "Data Import", "Data Quality", "Reporting", "Sales Management", "Implementation", "Best Practices"]
hub: sales
description: "Preserve quoted text and current actions in imported CRM notes. Test authors, dates and formatting so historic requests do not become current instructions."
faqs:
  - q: "Does the newest imported note contain only a new instruction?"
    a: "No. It can include quoted or forwarded history. Preserve which text was newly authored and which was included as context."
  - q: "Should old quoted text be deleted to reduce noise?"
    a: "Not by default. Review its purpose and preserve relevant source context through an approved method rather than removing evidence simply to shorten the record."
  - q: "Can a migration summary replace the original author?"
    a: "It should identify itself as a summary with its own author and source. Do not present the migration operator as the person who made the historic customer statement."
---

**Short answer:** Preserve the boundary between newly authored notes and quoted history during CRM migration. Test whether a receiving user can identify the current action, speaker and relevant date. Flattening a thread into one plain-text block can turn an obsolete request into an apparently active instruction even when every word was transferred.

## What does a copied note actually contain?

A source note can include an introduction, forwarded email, quoted earlier reply and later correction. Its latest timestamp applies to the containing note, not necessarily to every statement inside it.

The general [history migration guide](/blog/2026/12/11/crm-migration-history-attachments/) addresses object preservation and links. This reading test examines whether the migrated content retains its internal meaning.

It is a human interpretation and transformation review, separate from testing whether an AI treats customer text as authority.

## What does the product import establish?

Odoo's [import documentation](https://www.odoo.com/documentation/20.0/applications/essentials/export_import_data.html) describes supported mappings and settings. It does not guarantee faithful reconstruction of arbitrary cross-vendor note formatting, email authorship or thread nesting.

Prove the required transformation through the actual method. A successful row import is weaker evidence than a receiving user's accurate interpretation of the current customer instruction.

Where full fidelity is unavailable, an explicitly labelled summary and controlled source reference may be more honest than an apparently complete but ambiguous note.

## Fictional note reading test

The source contains a current note stating that delivery on the tenth was confirmed. Beneath it is a quoted earlier message requesting the fifth, followed by an internal comment saying the earlier request could not be met.

| Text segment | Source meaning | Unsafe flattened interpretation |
| --- | --- | --- |
| New introduction | Current confirmation: tenth | Lost among older text |
| Quoted request | Historic preference: fifth | Treated as current instruction |
| Internal response | Earlier request not feasible | Mistaken for customer agreement |
| Container timestamp | Note saved today | Applied to every quoted statement |

The migration can preserve all four segments yet fail if their relationships are no longer clear. No actual customer message or migration result is represented here.

## Copyable transformation review

| Source segment | Author/context | Relevant date | Quote/new text | Destination representation | Expected interpretation | Observed result |
| --- | --- | --- | --- | --- | --- | --- |
| [Controlled reference] | [Known or unknown] | [Event, not merely upload] | [Classification] | [Formatting or labelled summary] | [Current versus historical meaning] | [Pass/gap] |

Use harmless fictional content. Keep the original source reference where appropriate so a reviewer can inspect the transformation without copying private correspondence into another broad document.

The expected interpretation must be specified before asking the tester to read the destination note.

## Which competing problems should be distinguished?

Missing content differs from lost formatting. Incorrect authorship differs from an unfamiliar display convention. A customer instruction attached to the wrong opportunity is another problem again.

Ask an ordinary receiving user to describe what should happen next without verbal coaching. If the migration analyst explains the story while demonstrating the screen, a failure of the representation can remain hidden.

Do not resolve ambiguity by inventing a new definitive customer statement. The evidence may support only an uncertain history requiring clarification.

## What should a summary preserve?

Identify the source, current supported position, unresolved points and relevant earlier change. Label the summary as a later interpretation rather than the original message.

Keep customer statements separate from supplier assumptions. A note saying the team intends to offer the tenth does not establish that the customer accepted it.

If the original must remain accessible for a particular decision, verify the reference and intended role. A summary cannot automatically replace required evidence merely because the destination cannot import it conveniently.

## How should noise be assessed?

Repeated headers and disclaimers can obstruct reading, but their removal needs a reviewed transformation rule. Removing apparently repetitive lines can also remove the only date or attribution that establishes which instruction came first.

Test changes on representative structures, including a short note, forwarded chain, correction and incomplete attribution. Avoid a blanket text-cleaning rule justified by one tidy example.

## What evidence accepts the result?

The receiving user should identify the latest supported action and distinguish quoted history and internal opinion. Record unresolved cases with a specific owner and fallback source.

This establishes usable meaning for the tested note structures. It does not guarantee universal thread reconstruction, establish legal evidential sufficiency or authorise deletion of historical content.

*Primary source scope reviewed on 17 December 2026. Worksheets and cases are fictional; no live CRM test, customer result or search-performance improvement is claimed.*
