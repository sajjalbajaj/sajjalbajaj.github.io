---
layout: post
title: "Helpdesk: Retire Old Answers Without Breaking Support"
date: 2026-12-29 08:00:00 +0530
editorial_track: helpdesk
tags: [Helpdesk, Knowledge, Website, Customer Support, Quality, Documents, Odoo 20, Best Practices]
hub: services
description: "Retire outdated help articles without abandoning readers who saved old links. Review replacements, supported versions and access before changing guidance."
faqs:
  - q: "Should every outdated help article be deleted?"
    a: "No. Some instructions still apply to supported older versions. Decide whether the article needs a clearer scope, an update, a replacement notice or removal, then test the resulting customer journey."
  - q: "Does publishing a parent Odoo Knowledge article publish every child article?"
    a: "The Odoo Help Center documentation says customer-facing nested articles must be published individually. Check each intended destination rather than assuming the parent controls every page."
  - q: "Can an old article link be assumed to redirect after retirement?"
    a: "No. Verify the actual platform behaviour. If redirects or replacement notices are needed, implement and test the supported approach rather than assuming deletion provides one."
---

**Short answer:** Retire a public support answer through a controlled replacement decision. Identify who still needs the old instructions, where the link is used and what an existing visitor should see next. Update saved replies and navigation, then test the old address with the intended customer access. Removing an obsolete page is incomplete if support continues sending people to it.

## Why can an accurate new article leave customers stuck?

A business publishes instructions for a redesigned returns screen. The new page works, but last month's support replies still point to the previous article. Some customers follow the old steps and fail; others receive an unavailable-page message with no usable next action.

Creating the replacement did not resolve the old route into support. The retirement task includes the article's dependencies and the people using them, not only its visible text.

This guide concerns the life cycle of published guidance. Choosing which recurring issues deserve a knowledge article is a separate decision covered in [turning recurring issues into useful knowledge](/blog/2026/12/13/helpdesk-recurring-issues-knowledge/).

## How should the retirement decision be classified?

Use the reason for change to choose the treatment.

| Situation | Decision to assess |
| --- | --- |
| Wrong instruction for every supported customer | Correct or withdraw it promptly and provide a safe next step |
| Old screen remains supported | Retain clearly scoped guidance for that version |
| New process replaces the old process | Provide an appropriate replacement route |
| Duplicate articles disagree | Choose an owner and reconcile the authoritative answer |
| Information should never have been public | Restrict exposure and follow the incident process |

Do not keep misleading instructions available merely to preserve a familiar link. Equally, do not remove valid older-version guidance simply because a newer product has launched.

The owner needs a statement of what remains supported. Without that decision, the author cannot reliably distinguish obsolete information from instructions that still serve part of the customer base.

## What does the Odoo Help Center example establish?

Odoo's [Help Center documentation](https://www.odoo.com/documentation/20.0/applications/services/helpdesk/overview/help_center.html) describes publishing Knowledge articles for customers and searching knowledge from a ticket. It explicitly notes that nested customer-facing articles require individual publication.

Those facilities support distributing guidance. They do not establish a universal redirect or retirement workflow. Verify the installed site's publishing, access and address behaviour before choosing how to move visitors to a replacement.

Odoo's [Knowledge article management guidance](https://www.odoo.com/documentation/20.0/applications/productivity/knowledge.html) includes article management and version history. Keeping an internal history is useful evidence of a change, but it does not demonstrate that customers reaching an old public link receive the correct guidance.

## What should the retirement register contain?

Record the old address, affected product or service, applicable versions, reason for change, decision owner and intended visitor outcome. Include the replacement where one exists, together with any exceptions.

List known sources of traffic into the old answer: saved replies, onboarding messages, product screens, printed material, partner instructions and other help articles. A short maintained list is more useful than assuming every inbound reference will update automatically.

Record access requirements for the replacement as well. A correct article behind the wrong sign-in boundary can be an unusable replacement for a previously public answer. Do not solve that by making restricted operational content public.

## How does an illustrative version change work?

Consider a fictional equipment supplier supporting two controller models. The newer model uses an online registration process; the older supported model still needs a different service request.

The shared “register your controller” article currently explains only the old process. Redirecting everyone to the new instructions would mislead older-model customers. Leaving the article unchanged would mislead new-model customers.

The proposed resolution is a clear model selection entry point, with separate scoped instructions. The team updates its saved reply to request or use the model reference rather than sending every customer directly into one procedure.

The acceptance walkthrough starts from a previously sent old link. Reviewers check the path for both supported models and a customer who cannot identify the model. Each path should offer an accurate action or an owned support route. No redirect implementation or customer test is claimed in this example.

## How can the team detect broken replacements?

Inspect a sample of recently used support links rather than checking only the new navigation. Try the old address directly, the link embedded in a saved response and any customer-facing app entry that the business controls.

Use the relevant signed-out and customer-account states. An employee administrator seeing the replacement is insufficient evidence that a customer can read it.

Check linked downloads, screenshots and translations within the replacement. A revised introduction can still send the reader into an obsolete attachment. If a translation is not updated, identify its scope and temporary support route rather than presenting it as an equivalent current answer.

## What should remain after publication changes?

Keep a record of the retirement decision, affected references, tested destinations and any known links that cannot be changed. Assign follow-up where a partner or printed document requires a different communication route.

Review contacts reporting missing instructions, contradictory steps or inaccessible replacements. A falling view count on the old page does not establish that readers reached a successful next step.

Close the task when the intended customer journeys work and remaining exceptions have owners. The objective is current, reachable guidance for the right audience, not a larger archive of articles.

*Official Odoo 20 references reviewed on 13 December 2026. The controller scenario and retirement register are illustrative; no public page or access setting was changed.*

For help maintaining customer support content across process changes, see [consulting services](/services/).
