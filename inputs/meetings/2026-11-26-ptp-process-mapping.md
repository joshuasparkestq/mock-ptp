---
source: Fireflies (simulated)
meeting: PTP invoice exceptions, process mapping workshop
date: 2026-11-26
client: Mockco (fictional)
participants: Facilitator (TQ IMA), AP lead (Mockco), AP clerk (Mockco), Procurement manager (Mockco), Finance controller (Mockco), Platform owner (Mockco)
note: Fictional transcript for demonstration, added after the fact to show the process mapping stage. No real client data.
---

# PTP invoice exceptions, process mapping workshop

[00:00:30] Facilitator: Today we map how invoice exceptions are handled now, step by step, then sketch how it should work. Requirements come next week in the design workshop.

[00:01:45] AP clerk: It starts in the ERP. When an invoice fails matching against the purchase order and the goods receipt, the ERP sends an exception email to the AP shared mailbox.

[00:03:10] AP clerk: Every morning I go through the mailbox and copy each exception into the spreadsheet. Invoice number, PO number, supplier, type and the variance.

[00:04:20] AP lead: Then the clerk works out who owns it. That depends on the type, and it lives in people's heads. Price and quantity problems are the buyer's. A missing receipt is the requester's. A missing PO is procurement's. Duplicates stay with us.

[00:05:40] AP clerk: To find the buyer or requester I look up the purchase order in the ERP. Then I email them with the details.

[00:06:55] Procurement manager: Buyers get those emails among everything else. They reply when they can. Some never reply.

[00:08:05] AP clerk: So I chase. I keep a column in the spreadsheet for the date I last chased. After a few days I chase again, then escalate to their manager.

[00:09:30] AP lead: When the owner fixes it, a corrected price or a goods receipt, they email back and the clerk updates the spreadsheet.

[00:10:40] Finance controller: Big variances come to me by email for approval. I approve by replying. There is no record outside my inbox.

[00:12:00] AP clerk: Suspected duplicates are the worst. I have to ask the ERP team to block the invoice for payment. If they are slow, the payment run can go out first.

[00:13:15] Finance controller: That has happened. A duplicate was paid and we had to recover it from the supplier.

[00:14:20] AP clerk: Once it is resolved and approved, I release the invoice in the ERP by hand and mark the row closed.

[00:15:30] Finance controller: At month end someone builds the exception report from the spreadsheet by hand. It takes most of a day and nobody trusts the numbers.

[00:16:45] AP lead: And I can never see what is ageing without opening the spreadsheet and sorting it.

[00:18:00] Facilitator: Let's sketch the to-be. Where should an exception first appear?

[00:18:40] Platform owner: The ERP raises it already. It could send it straight to ServiceNow instead of the mailbox.

[00:19:50] AP lead: Then it should become a case and go to the right owner by type, without the clerk deciding.

[00:21:05] Procurement manager: Buyers will not log in to a new tool. They need to act from the email or a simple page.

[00:22:15] Finance controller: Duplicates should be held in the ERP automatically, the moment they appear. And approvals should be recorded, not in my inbox.

[00:23:30] AP lead: When it is resolved, ServiceNow should release the invoice in the ERP, so nobody does it by hand.

[00:24:40] AP lead: And we need ageing in front of us, plus the monthly report without a day of spreadsheet work.

[00:26:00] Facilitator: Good. I'll put the as-is and to-be maps on the Miro board. Next week's design workshop sets the requirements against the to-be.
