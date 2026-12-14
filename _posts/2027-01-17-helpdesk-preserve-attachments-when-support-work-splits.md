---
layout: post
title: "Helpdesk: Keep Evidence Usable When Support Work Splits"
date: 2027-01-17 09:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Documents, Privacy, Customer Support, Data Quality, Quality, Team Communication, Best Practices]
hub: services
description: "Keep evidence accessible to the right owner when work splits. Track source files, copies and audience limits instead of assuming attachments follow."
faqs:
  - q: "Does creating a linked ticket guarantee its owner can open the original attachment?"
    a: "No. A record link and a file's access boundary may differ. Verify retrieval with the intended role and customer context."
  - q: "Should every attachment be copied into every new support task?"
    a: "No. Share the evidence needed for the new task, subject to its audience and approved handling route. Unnecessary copies increase exposure and maintenance work."
  - q: "Does this establish a native Odoo ticket-splitting feature?"
    a: "No. The guidance defines evidence requirements for a split workflow. Verify the chosen relationship and file-handling implementation separately."
---

**Short answer:** When support work splits, identify which evidence each new owner needs and how they can retrieve the correct version under the right permissions. Keep a reference to the source, distinguish links from copies and record any restricted material that should remain elsewhere. Creating a related ticket is incomplete if its owner receives a reference they cannot open or a file intended for another audience.

## Why does a sensible split create another information request?

A customer reports a delivery discrepancy and an invoice concern in one message. Support separates the work for logistics and finance, but only the original ticket holds the photographs and transaction reference.

One receiving team cannot open the source record; the other receives the whole attachment bundle, including information it does not need. Both outcomes weaken the handover in different ways.

The decision to split can still be correct. The missing work is planning how evidence follows each distinct task.

## What should an evidence manifest describe?

List the relevant items and their purpose rather than copying everything by default. A small manifest can be an operational note or supported structured record; it does not require another application.

| Manifest item | What the receiving owner needs to know |
| --- | --- |
| Source reference | Where the original evidence is maintained |
| Relevant item | Which attachment, message or record supports this task |
| Version or date | Which observation the team is relying on |
| Retrieval route | How the authorised role accesses it |
| Audience limit | Who should not receive the material |
| Copy status | Whether a separate copy needs maintenance or later handling |

Keep sensitive values out of the manifest where a safe reference is sufficient. Its role is to locate evidence, not reproduce all of it.

## What does the Odoo file example establish?

Odoo's [chatter documentation](https://www.odoo.com/documentation/20.0/applications/productivity/discuss/chatter.html) describes attaching files to records and retrieving them through the thread. The thread's audience is therefore relevant when deciding where evidence belongs.

That does not establish that an arbitrary split workflow copies every attachment or preserves identical access. Verify the actual record and file behaviour in the installed implementation.

Do not call a new reference field or copied attachment a native ticket-splitting capability without establishing the rest of the workflow and its limits.

## How does an illustrative split preserve the right evidence?

Consider a fictional equipment supplier receiving a photograph of damaged packaging and a screenshot containing both an invoice query and unrelated account details.

The logistics task needs the packaging image and delivery reference. The finance task needs the relevant invoice context through its approved route. Neither requires every detail in the original screenshot.

The proposed handover preserves the original evidence in its appropriate location and gives each accepted owner the permitted relevant material or summary. A reviewer tests retrieval as each role rather than using an administrator account that can see everything.

These are illustrative requirements. No customer file was copied, edited or shared.

## When is a link preferable to a copy?

A supported link can preserve a maintained source and reduce unnecessary duplication. It is useful only if the intended owner can access it and the link does not broaden the audience beyond what is approved.

A copy may be necessary in some workflows, but it becomes a separate item to govern. Record its source and consider what happens when the original is corrected, restricted or redacted.

Do not assume that changing the original changes every copy. Equally, do not assume that a link is safe merely because it looks like an internal address. The implementation's actual access behaviour matters.

## What if evidence changes after the handover?

Record the new observation and identify which tasks rely on the earlier version. The receiving owner needs to know whether the change affects their decision.

Avoid silently replacing a file while retaining a description that implies the earlier evidence was reviewed. Preserve relevant history through the approved process.

Where a correction concerns sensitive material, involve the responsible handling owner. A copied file can remain exposed even after the original location has been corrected.

## How should external parties receive evidence?

Define the minimum information a repair partner, carrier or other external participant needs. An internal ticket link may be unusable for them, while forwarding the entire customer thread may reveal unnecessary material.

Use the approved sharing route and check the resulting audience. The fact that another team accepted the task does not automatically authorise external distribution.

Record what was shared and the relevant reference without repeating restricted content in an open handover note.

## Which acceptance cases reveal hidden problems?

Walk through a linked file, a copied file, a restricted attachment and a later correction. Include a receiving agent who can open the new task but has limited access to the original case.

Check that each owner can make the intended decision and understands any missing evidence. A task should not appear ready for action while its only required attachment remains inaccessible.

Review the customer route too. The split should not cause separate teams to ask for the same file again without first checking the approved evidence location.

## What should the team monitor?

Track repeat evidence requests, inaccessible references and unnecessary file copies. They reveal whether the handover is carrying useful context rather than merely creating more records.

The goal is appropriate evidence for each owned outcome. A count of copied attachments does not demonstrate a complete or private support handover.

For deciding the work boundary before the file handover, see [splitting work without losing customer context](/blog/2026/12/17/helpdesk-split-work-without-losing-customer-context/).

*Odoo 20 file guidance reviewed on 13 December 2026. The attachment manifest and cases are illustrative; no customer evidence was moved.*

For help designing support evidence handovers, see [consulting services](/services/).
