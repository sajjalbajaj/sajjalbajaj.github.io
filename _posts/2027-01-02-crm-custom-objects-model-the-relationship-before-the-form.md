---
layout: post
title: "CRM Custom Objects: Model the Relationship Before the Form"
date: 2027-01-02 11:00:00 +0530
editorial_track: crm
tags: ["CRM", "Odoo", "Odoo 20", "Studio", "Customization", "Data Quality", "Customer Management", "Best Practices"]
hub: sales
description: "Model CRM custom objects around real business relationships. Choose record ownership and cardinality before adding fields, forms or another custom app."
faqs:
  - q: "When should a CRM requirement become a custom object?"
    a: "Consider a separate object when it has its own identity, lifecycle or relationships that cannot be represented clearly by suitable existing records and fields. A long form alone is not sufficient justification."
  - q: "Can a text field replace a relationship between records?"
    a: "A text label can describe something, but does not by itself establish identity, referential behaviour or the ability to reconcile related records. Choose the model according to the required business decisions."
  - q: "Does creating a custom object establish security and integration?"
    a: "No. Access, ownership, deletion behaviour, imports and integrations require their own design and verification. Studio building blocks do not establish those business controls automatically."
---

**Short answer:** Design a custom CRM object only after identifying the business thing it represents, its lifecycle and its relationships to existing records. Decide how many related records are allowed and who maintains them before drawing the form. Otherwise an attractive screen can store contradictory copies of the same customer, site or contract.

## What is the object supposed to represent?

A consultancy wants to add “customer installations” to CRM. The initial request is a tab with an installation name, address, equipment, contact and service date. That description leaves several important questions unanswered. Can one company have several installations? Can an installation change operator? Can several opportunities relate to the same installation? Is the installation distinct from the delivery address?

Write these rules before selecting fields. A business object needs a stable meaning. If the label sometimes means a building, sometimes a machine and sometimes an implementation project, the resulting reports cannot reliably answer any of those questions.

## What can the product building blocks do?

Odoo's [Studio models guidance](https://www.odoo.com/documentation/20.0/applications/studio/models_modules_apps.html) describes models as linked structures representing business concepts and documents suggested model features. Its [field documentation](https://www.odoo.com/documentation/20.0/applications/studio/fields.html) describes available field types and relational fields.

These are tools for expressing a design, not a substitute for deciding it. They do not establish that a particular custom app has correct access, duplicate handling, deletion rules or external synchronisation. Confirm the available edition, Studio access and deployment constraints before implementation.

First check whether the requirement already belongs to an existing object. An opportunity-specific qualification answer may need a field on the opportunity. A repeatable installation with its own service history may justify a separate record. Avoid creating a new “customer” object merely because the standard customer form has too much information.

## How many relationships are allowed?

Draw a small example with real business meanings:

| Relationship | Illustrative rule to decide |
| --- | --- |
| Company to installation | One company can operate several installations |
| Installation to opportunity | Several successive opportunities can concern one installation |
| Contact to installation | Several people can have different roles for the same installation |
| Installation to operator history | Ownership can change without destroying service history |

These are example rules, not universal recommendations. A different business may need shared operators or equipment moving between sites. The model must make the allowed cases explicit rather than relying on staff to type them consistently.

A single contact field cannot represent several authorised contacts with different responsibilities. A comma-separated list can look convenient until the business needs to identify the current decision maker or reconcile an import.

## What happens when a relationship changes?

Consider an illustrative installation sold to a new operator. If the operator's name and email were copied into every opportunity, changing the installation does not necessarily update those copies. Updating all history, however, could falsely suggest that the new operator made an old purchasing decision.

Separate current relationships from historical facts. The installation can retain its identity while the current operator changes. Past commercial records should preserve the parties relevant to those transactions, according to the business record policy. A related field and a copied value have different purposes; choose intentionally.

Also specify what archiving a record means. Hiding an inactive installation from new selection should not silently remove its history from reporting. Deleting a duplicate requires reconciliation of references, not merely cleaning up the visible list.

## Who owns the data and identifiers?

Assign responsibility for creating and maintaining each object. If sales, service and an external platform can all create installations, agree the identifier and duplicate resolution process. A matching display name is not a reliable key across systems.

Plan the minimum useful fields. Each required field creates work and can force invented values when the information is unavailable. Allow an explicit unknown state where appropriate, with a responsible next step rather than a meaningless default.

Review access separately from form visibility. A field absent from one screen does not establish that it is protected through reports, exports or other interfaces. Do not call the design secure until those paths have been assessed.

## What proves the model is workable?

Before building the full interface, walk through two installations for one company, two opportunities for one installation, a contact-role change and an archived installation. Ask the intended users to explain the resulting records and report totals.

Then define acceptance for import, update and reference preservation. A useful model should retain meaning when relationships change, not only when a new record is created. That is the decision this design exercise supports; it does not prescribe a ready-made custom module or guarantee upgrade compatibility.

*Source review: 13 December 2026. Product references identify the documented building blocks; the scenarios and acceptance methods are illustrative recommendations, not client results or live tests.*

For help turning these decisions into a workable process, see [Odoo consulting](/services/odoo-consulting/).
