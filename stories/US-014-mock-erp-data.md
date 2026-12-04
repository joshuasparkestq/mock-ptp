---
id: US-014
title: Hold mock ERP suppliers, purchase orders, invoices and match exceptions
epic: EP-006
status: agreed
requirements: [REQ-013]
design: [SD-012]
spm_number: STRY0010034
---

## Story

As a tester, I want mock ERP data for suppliers, purchase orders, invoices and match exceptions so that I can create realistic exceptions without Mockco's ERP.

## Acceptance criteria

1. Given the mock ERP app is installed, when I open it, then I see four tables: supplier, purchase order, invoice and match exception, all in scope `x_imap_mock_erp`.
2. Given a purchase order, when I open it, then I see its number, supplier, buyer, requester and PO type, and PO type is goods or services.
3. Given an invoice, when I open it, then I see its number, purchase order, supplier, amount in GBP and status, and status is open, on hold, released or paid.
4. Given I create a match exception, when I pick its exception type, then the values are the same six types as the exceptions app.
5. Given the app is installed, when I look at the data, then seed suppliers, goods and services purchase orders and invoices are present.

## Notes

Tables per SD-012. Role `x_imap_mock_erp.admin` maintains data. Every field is a mock assumption (DEC-004).

## Open questions

- Seed data volumes and values.
- Whether Mockco should see the mock.
