---
source: Fireflies (simulated)
meeting: PTP invoice exceptions, design workshop 1
date: 2026-12-01
client: Mockco (fictional)
participants: Facilitator (TQ IMA), AP lead (Mockco), Procurement manager (Mockco), Finance controller (Mockco), Platform owner (Mockco)
note: Fictional transcript for demonstration. No real client data.
---

# PTP invoice exceptions, design workshop 1

[00:00:40] Facilitator: The goal today is a requirements baseline for invoice exceptions. Today they live in a shared mailbox and a spreadsheet.

[00:02:05] AP lead: The ERP flags an exception when an invoice fails matching. We copy it into the spreadsheet and chase people by email.

[00:03:12] AP lead: Every exception should become a case in ServiceNow automatically. No retyping.

[00:04:30] Platform owner: The ERP can send an event when matching fails. We would rather not poll it.

[00:05:48] Facilitator: So an inbound integration from the ERP creates the case. Agreed?

[00:05:55] AP lead: Agreed.

[00:07:20] Procurement manager: The exception types we see are price mismatch, quantity mismatch, missing goods receipt, missing purchase order and suspected duplicate.

[00:09:02] AP lead: Price and quantity mismatches go to the buyer on the purchase order. Missing goods receipt goes to the requester. Missing purchase order goes to procurement. Suspected duplicates come to AP.

[00:11:15] Finance controller: Any variance over five thousand pounds needs my approval before the invoice is released.

[00:12:40] AP lead: Our target is to resolve each exception within three working days. We need to see what is ageing.

[00:14:05] Finance controller: A suspected duplicate must be put on hold in the ERP straight away. Payment must never run on a suspected duplicate.

[00:15:30] Platform owner: Holding the invoice means ServiceNow calls back into the ERP. That is a second integration.

[00:16:10] Facilitator: So the decision is two integrations: inbound exception events, and outbound hold and release.

[00:16:18] Finance controller: Agreed.

[00:18:45] Procurement manager: Buyers live in email. They need to resolve an exception from a notification or a simple portal page, not a full workspace.

[00:20:30] AP lead: AP needs one workspace view of all open exceptions, filtered by type and supplier.

[00:22:10] Platform owner: Before anyone builds custom tables, check what the instance already gives us.

[00:23:40] Finance controller: I want a monthly report of exceptions by root cause and by supplier.

[00:25:00] Facilitator: Supplier portal access is out of scope for phase one. Agreed?

[00:25:08] Procurement manager: Agreed. Phase two.

[00:26:30] Facilitator: Two actions. Platform owner to confirm the ERP event format by 8 December. AP lead to share the current spreadsheet columns by 5 December.
