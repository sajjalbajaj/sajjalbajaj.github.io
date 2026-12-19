---
layout: post
title: "Helpdesk Intake: Record Several Affected Items Clearly"
date: 2027-02-15 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Products, Data Quality, Customer Support, Studio, Operations, Quality, Support]
hub: services
description: "Design support intake for several products without losing item identity or quantities. Separate request-wide information from each item's evidence."
faqs:
  - q: "Should several affected products always become separate tickets?"
    a: "No. One request can contain several items when ownership and communication remain coherent. Separate work when outcomes, audiences or responsible teams need independent handling."
  - q: "Can one attachment prove the condition of every item?"
    a: "Only when its scope genuinely covers them. Associate evidence with the relevant item or explicitly state that the image covers the group; do not assume it establishes each condition."
  - q: "Does a Studio lines field automatically appear on a public support form?"
    a: "No. A documented internal data structure does not establish public form rendering, validation, permissions or downstream handling. Those require implementation-specific review."
---

**Short answer:** Record common request information once, then keep a distinct reference, quantity, reported condition and evidence association for each affected item. Decide separately whether those items can remain one support case. A free-text list or a single product selector can conceal differences that matter to investigation and fulfilment.

## Why does a clear request become ambiguous downstream?

A customer reports two damaged cartons of one product and a missing unit of another. The support form permits one product and one quantity. They select the first product and describe the rest in a note.

The warehouse receives a task showing “quantity three” against the first item. The note may still be present, but the structured record now suggests a different claim. A later report treats all three as damaged units.

The earlier [service-form design guide](/blog/2026/12/31/helpdesk-describe-services-before-building-request-forms/) defines a request's purpose. This article resolves the data boundary inside a multi-item request, including why a total alone can be misleading.

## What belongs to the request and what belongs to an item?

Common information can include the permitted contact, delivery reference, overall description and communication owner. Item information includes the exact product or service identity, affected quantity and unit, reported condition and supporting evidence.

Avoid duplicating shared information into every line unless needed. Repeated delivery references can drift when one copy changes. Equally, do not put a line-specific conclusion into the request heading and imply it applies to everything.

A product identity is not always confirmed at intake. Preserve a customer-reported description and an explicit matching status when the selected catalogue item remains uncertain.

## Which inline item schedule preserves the distinctions?

The following fictional schedule deliberately separates quantities and evidence.

| Line | Reported item | Quantity and unit | Condition reported | Evidence association | Unresolved question |
| --- | --- | --- | --- | --- | --- |
| I1 | Filter pack F20 | 2 cartons | Outer packaging damaged | Image P1 covers both cartons | Contents not yet assessed |
| I2 | Valve V8 | 1 unit | Missing from delivery | Delivery reference only | Fulfilment check required |
| I3 | Description supplied; product uncertain | Quantity not confirmed | Different item received | Image P2 | Catalogue identity needs review |
| Your line | Item identity and certainty | Number with unit | Reported condition | Relevant reference or missing evidence | Next distinguishing question |

Do not add the quantities as “three damaged products”. The units and conditions differ, and the third line remains incomplete. A useful summary might state that the request contains three reported item lines, with their respective handling still to be determined.

## What does the documented application example establish?

Odoo 20 Studio's [fields reference](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes a Lines field as a table of rows and columns and explains relational-field prerequisites. It provides an example of internal record structure.

It does not establish that a public Helpdesk form supports this proposed multi-item design automatically. Public validation, item access, attachment association and downstream actions must be specified and tested in the actual implementation.

Do not expose unrestricted product or customer searches simply to populate a repeating form. The intake design must respect the audience's permitted information.

## How does the fictional request proceed?

Support preserves I1 and I2 as different investigation questions. The warehouse can check fulfilment for I2 while a suitable owner reviews the damage evidence for I1. No replacement or financial outcome is implied by creating the lines.

I3 remains unmatched until the team obtains enough permitted information. Selecting the closest product merely to satisfy a required field would create a false foundation for the investigation.

If the work later needs separate owners or completion states, the team can use its supported relationship process. The original request should still explain what happened to each item without pretending every line has the same outcome. These are proposed handling decisions, not observed results.

## When is one ticket no longer a useful container?

Consider separate cases when unrelated audiences, service commitments or technical investigations would make one status misleading. A financial query may need a different permitted audience from an equipment fault, even when both began in one form.

A split needs traceability and a clear communication arrangement. Do not close the original issue merely because line records or child tasks were created. For that relationship boundary, read [related work without shared closure](/blog/2026/12/18/helpdesk-link-related-tickets-without-closing-them-together/).

## Which acceptance cases should be retained?

Rehearse two valid items with different conditions, different units, an unknown product, a partial quantity and an attachment applying to only one line. Check the receiving team's view and any summary export, not just the submitted form.

A reviewer should reconstruct each reported claim and its remaining question. Confirm that changing one line does not silently alter the others and that request-wide updates do not erase item-specific uncertainty.

The accepted design should preserve what was reported without converting it into an approved remedy. Correct structure makes investigation clearer; it does not determine eligibility or authorise fulfilment.

*The official Odoo 20 field reference was reviewed on 19 December 2026 from its earlier retrieved cache. All products, quantities and proposed form cases are fictional; no public form was implemented.*

For help defining usable support intake, see [consulting services](/services/).
