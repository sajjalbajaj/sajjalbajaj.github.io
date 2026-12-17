---
layout: post
title: "Helpdesk Visits: Resolve Conflicting Site Instructions"
date: 2027-02-04 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Field Service, Planning, Customer Support, Operations, Quality, Team Communication, Best Practices]
hub: services
description: "Resolve conflicting site instructions before a support visit. Compare who supplied each change, their authority and which confirmed plan reaches the team."
faqs:
  - q: "Does the newest message automatically override the visit plan?"
    a: "No. Verify the sender's role and the scope of the requested change. A more recent instruction may come from someone unable to authorise that particular decision."
  - q: "Does a valid site address prove the technician may enter or perform the work?"
    a: "No. Location, access permission and work authority are separate questions. Use the responsible site's agreed process and resolve conflicts before acting."
  - q: "Is the conflict register a standard Odoo field-service feature?"
    a: "No. It is an inline operating worksheet. Verify how the accepted instruction and evidence are represented in the actual scheduling implementation."
---

**Short answer:** When visit instructions conflict, compare the change, its source and that source's authority for the specific decision. Ask the responsible parties to resolve the contradiction, then send one accepted, versioned plan to the field team and customer. Do not choose the latest message merely to clear a scheduling warning. A valid address and booked slot cannot establish which disputed instruction is safe or authorised to follow.

## Why does a ready-looking visit still have an unresolved decision?

The central booking contact says the technician can attend during the morning. The site's local supervisor says entry is only possible after an afternoon delivery, while an account manager requests a different piece of equipment be inspected at the same visit.

All three contacts are legitimate participants, but they are not necessarily authorised for the same decisions. Combining their messages into a long note leaves the technician to resolve the conflict on arrival.

This task goes beyond the ordinary [dispatch-readiness checklist](/blog/2027/01/04/helpdesk-send-the-right-work-to-the-field-team/). It addresses contradictory instructions that remain after the necessary fields have been filled.

## Which decisions need separate authority?

Distinguish location, attendance window, site access, equipment scope and commercial approval. A person allowed to arrange a time may not be able to expand billable work or authorise a restricted area.

Use the organisation's agreed site and customer processes. This article does not define legal authority, workplace safety rules or a universal permit hierarchy.

The support coordinator should identify the disputed decision and its responsible owner rather than asking the technician to infer authority from job titles or urgency.

## What does the scheduling reference establish?

Odoo's [Planning field-service reference](https://www.odoo.com/documentation/20.0/applications/services/planning/field_service.html) describes intervention shifts, customer context and addresses used for itinerary planning. Those records can carry an accepted visit arrangement.

They do not independently establish whose conflicting instruction controls the site or requested scope. An updated field is a recorded value, not proof that an authorised agreement was reached.

The conflict register below is a proposed operating artifact. Do not describe it as a native approval or site-permit mechanism without verifying the installed implementation.

## Which conflict register can be used?

The entries are fictional. Use safe references in a maintained case or planning location rather than copying restricted conversations into a broad queue.

| Decision | Instruction A | Instruction B | Authority to confirm | Accepted result and evidence |
| --- | --- | --- | --- | --- |
| Attendance window | Booking contact: morning | Site supervisor: afternoon access only | Agreed site scheduling owner | Pending confirmation; do not treat either as final |
| Equipment scope | Original fault on unit U1 | Account contact adds unit U2 | Work-scope owner and applicable approval route | Keep U2 separate until decided |
| Entry contact | Reception listed in old note | Customer names a new site contact | Maintained site-access process | Verify current contact before issuing final plan |
| Your conflict | Source and safe reference | Contradictory source and reference | Specific responsible role | Confirmed choice, time and remaining limit |

The last column should contain the actual decision when made. “Customer confirmed” is insufficient if the business cannot identify which decision was confirmed and through which approved source.

## How does the fictional time-window conflict proceed?

A coordinator identifies that the disagreement concerns when the site can admit the technician, not the technician's technical availability. The local access owner confirms the supported entry period through the agreed process.

The scheduling owner then checks resource availability for that period and updates the accepted plan. If the resource cannot attend then, the visit is re-agreed rather than leaving two incompatible time commitments in circulation.

The technician receives the final instruction with a clear indication of which earlier arrangement is superseded. The customer receives the relevant confirmation without the unrelated internal debate.

No visit or site contact was checked in this fictional example. It describes the evidence needed to resolve the contradiction.

## How should a requested scope expansion be handled?

Do not quietly append a new equipment item or repair task to a confirmed visit. Determine whether the assigned resource, available time, materials and authority support the additional work.

Record what remains outside the accepted scope. The original diagnostic visit may proceed while the added work waits for a separate decision, provided the responsible process supports that arrangement.

Avoid allowing a general phrase such as “look at everything while you are there” to become an unconditional instruction with hidden cost or competence implications.

## What should happen if the conflict remains unresolved?

Keep the decision owned and represent the visit's state truthfully. A provisional schedule should not be communicated as a confirmed arrangement if an essential access condition is still disputed.

Use the appropriate escalation and customer-update route. The required result may be a revised plan, a bounded visit or a decision not to attend yet.

Do not instruct the technician to try the site and resolve the authority question informally unless the responsible process explicitly accepts that approach and its limits.

## Which acceptance exercise should the team run?

Use one time conflict, one scope conflict and one change arriving after the technician has received the plan. Check whether the system and process present a single current instruction with an understandable history.

Verify who acknowledges the final plan and how stale messages are recognised. Removing an earlier note is not a substitute for ensuring the field team understands the actual change.

The task is complete when the contradiction is resolved or bounded by an accepted decision, not when every scheduling field contains a value.

*Saved official Odoo 20 scheduling guidance reviewed on 15 December 2026. All contacts, units and instructions are fictional; no visit was scheduled.*

For help making support-to-field handovers reviewable, see [consulting services](/services/).
