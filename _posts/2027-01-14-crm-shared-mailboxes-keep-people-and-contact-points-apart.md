---
layout: post
title: "CRM Shared Mailboxes: Keep People and Contact Points Apart"
date: 2027-01-14 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Contacts", "Customer Management", "Data Quality", "Email", "Privacy", "Sales Management", "Best Practices"]
hub: sales
description: "Separate people from shared contact points in CRM. Handle role mailboxes, changing staff and duplicate suggestions without merging customer identities."
faqs:
  - q: "Does the same email address prove that two CRM contacts are one person?"
    a: "No. Shared and role-based mailboxes can serve several people over time. Verify identity and the business relationship before merging records or transferring personal history."
  - q: "Should a shared mailbox be represented as an individual contact?"
    a: "Choose a representation that clearly describes its role as a contact point. Do not invent a person or imply personal authority simply because the CRM requires a display name."
  - q: "Can a shared address establish permission to view account history?"
    a: "Not by itself. Authentication and access authorisation need their own verified process. A reply from a general mailbox does not automatically identify a particular person."
---

**Short answer:** Keep a person, a company and a shared mailbox distinguishable in CRM. A common email address is a communication route, not proof that every message comes from the same individual. Review identity before merging contacts, changing ownership of personal history or using the address to establish access.

## What does this contact record represent?

Addresses such as purchasing, accounts or reception often describe a team function. Several employees may use them, and the people can change while the address remains constant. A record labelled with one former employee's name can therefore become misleading.

Choose a clear business meaning. A role contact point may sit alongside identified people with their own responsibilities. It should not silently inherit every personal attribute, language preference or approval role associated with someone who once used the mailbox.

Odoo's [Contacts guidance](https://www.odoo.com/documentation/20.0/applications/essentials/contacts.html) describes individuals, companies and related contacts. These are relevant building blocks; they do not establish that a matching email address proves personal identity or authorisation.

## How can an apparently sensible duplicate merge go wrong?

In an illustrative customer account, two buyers share purchasing@example.invalid. One handles spare parts and the other negotiates annual service agreements. A duplicate suggestion proposes merging them because the email matches.

The shared route is real, but their responsibilities and commercial histories differ. A merge could attach a service approval to the wrong person, combine preferences and make later conversations appear to involve one buyer.

Review what the records represent before deciding. The appropriate correction may be to retain two identified people and document the shared contact route, or use a clearly named team contact point where individual identity is not known. Do not merge merely to satisfy a uniqueness assumption imported from another system.

## Which information belongs to the route and which to the person?

Use a small ownership map:

| Information | Meaning to establish |
| --- | --- |
| Shared email address | Team or role contact route |
| Individual name | Person, if adequately identified |
| Purchasing responsibility | Person or team role within a defined scope |
| Message history | Actual interaction and identifiable participants |
| Language preference | Appropriate recipient or communication context |
| Portal access | Separately authorised identity and record scope |

The same address can be appropriate for an invoice notification without being suitable as proof of who approved an offer. Keep the decision-specific evidence separate.

## What happens when staff change?

A departing employee's named record should not simply be renamed to their replacement while retaining every personal interaction as if the new person had participated. Preserve historical identity and record the current role relationship appropriately.

If the shared mailbox remains the designated route, keep that fact current without erasing the change in people. A salesperson should be able to distinguish “this is the purchasing team's address” from “this is the same buyer we spoke with last year”.

Review active activities and commitments during the transition. A reminder addressed to a former employee can be ineffective even though the mailbox still accepts delivery.

## How should incoming messages be interpreted?

A message from the shared address may include a signature or other context identifying the sender. Use appropriate confirmation for material decisions rather than assigning every reply to the first contact with that email.

Do not expose private personal notes simply because someone can receive messages at a team address. Access to account information requires the organisation's approved authorisation process, particularly where portal or integration accounts use email as a matching input.

This article does not prescribe a particular authentication implementation. It identifies why a contact-point match is insufficient to resolve the identity question on its own.

## What should the review test?

Use two people sharing an address, a staff replacement, an unidentified team reply and a duplicate suggestion. Inspect contact names, activity ownership, message references and any system that relies on email uniqueness.

Confirm that ordinary communication remains convenient while personal and commercial history stays explainable. The outcome should be a reliable account of who is known, which route is shared and what remains unverified. It does not establish that a mailbox user has purchasing authority or that automatic deduplication can safely decide personal identity.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
