---
id: SD-012
title: Mock ERP scoped app with four tables
area: data-model
fit: customise
status: changed
requirements: [REQ-013]
stories: [US-014]
---

## Design decision

A separate scoped app, `x_imap_mock_erp` (Mock ERP), holds four tables: supplier, purchase order, invoice and match exception. It carries only what the exceptions app needs. Every field is a mock assumption, not a fact about Mockco's ERP (DEC-004).

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| `x_imap_mock_erp` | app scope | Separate from `x_imap_mockco_ptp`. Removed when the real ERP is connected. |
| x_imap_mock_erp_supplier | table | name, supplier_code |
| x_imap_mock_erp_purchase_order | table | number, supplier (ref), buyer (ref sys_user), requester (ref sys_user), po_type (choice: goods, services) |
| x_imap_mock_erp_invoice | table | number, purchase_order (ref), supplier (ref), amount (currency GBP), status (choice: open, on hold, released, paid) |
| x_imap_mock_erp_match_exception | table | invoice (ref), exception_type (choice: price mismatch, quantity mismatch, missing goods receipt, missing purchase order, suspected duplicate, tax code mismatch, blocked supplier), variance_amount (currency GBP), event_status (choice: pending, sent, failed), case_number |
| Seed data | app records | A small set of suppliers, goods and services POs, and invoices for ATF and demos. Values to agree. |
| x_imap_mock_erp.admin | role | Maintain mock data |

## Platform fit

IMA2 already has Source-to-Pay tables for purchase orders, invoices and suppliers: `sn_shop_purchase_order`, `sn_shop_invoice`, `sn_fin_supplier` (instance: IMA2 sys_db_object nameLIKEpurchase_order^ORnameLIKE_invoice, read 2026-12-04). They are not used. The mock must be removable without trace and must not touch shared demo data, so it gets its own tables in its own scope. The scope name is free (instance: IMA2 sys_scope scope=x_imap_mock_erp, read 2026-12-04).

Fit is customise because all four tables are new. The tables do not extend Task: they stand for ERP data, not work.

## Upgrade impact

Low. Throwaway app in its own scope. Remove before any production use.

## Open questions

- Seed data: how many suppliers, POs and invoices, and their values (REQ-013).
- Exception type codes: the mock uses the seven labels as codes. Mockco's real codes are still open (REQ-002).
- Whether Mockco should see the mock (REQ-013).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-04 | Created | /design |
| 2026-12-04 | Stories linked: US-014 | /stories |
| 2026-12-10 | Match exception types changed: old six, new seven (blocked supplier added), to stay in line with SD-002 | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:01:30 |
