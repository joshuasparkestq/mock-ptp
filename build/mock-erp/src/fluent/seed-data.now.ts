// Implements US-014 AC5 (SD-012): seed suppliers, goods and services purchase orders, and invoices.
// Values are mock assumptions for build and test. Volumes and values are still to agree (SD-012 open questions).
// Buyer and requester are left empty: no users are created by the mock, and test users are made by ATF.
// These load as normal app records, not demo data, because ATF and routing tests depend on them.
import { Record } from '@servicenow/sdk/core'

export const supplierA = Record({
    $id: Now.ID['mock-supplier-a'],
    table: 'x_imap_mock_erp_supplier',
    data: { name: 'Mock Supplier A', supplier_code: 'MS-001' },
})

export const supplierB = Record({
    $id: Now.ID['mock-supplier-b'],
    table: 'x_imap_mock_erp_supplier',
    data: { name: 'Mock Supplier B', supplier_code: 'MS-002' },
})

export const supplierC = Record({
    $id: Now.ID['mock-supplier-c'],
    table: 'x_imap_mock_erp_supplier',
    data: { name: 'Mock Supplier C', supplier_code: 'MS-003' },
})

export const poGoods1 = Record({
    $id: Now.ID['mock-po-2001'],
    table: 'x_imap_mock_erp_purchase_order',
    data: { number: 'MPO-2001', supplier: supplierA, po_type: 'goods' },
})

export const poGoods2 = Record({
    $id: Now.ID['mock-po-2002'],
    table: 'x_imap_mock_erp_purchase_order',
    data: { number: 'MPO-2002', supplier: supplierB, po_type: 'goods' },
})

export const poServices1 = Record({
    $id: Now.ID['mock-po-2003'],
    table: 'x_imap_mock_erp_purchase_order',
    data: { number: 'MPO-2003', supplier: supplierB, po_type: 'services' },
})

export const poServices2 = Record({
    $id: Now.ID['mock-po-2004'],
    table: 'x_imap_mock_erp_purchase_order',
    data: { number: 'MPO-2004', supplier: supplierC, po_type: 'services' },
})

Record({
    $id: Now.ID['mock-inv-1001'],
    table: 'x_imap_mock_erp_invoice',
    data: { number: 'MINV-1001', purchase_order: poGoods1, supplier: supplierA, amount: '1250', status: 'open' },
})

Record({
    $id: Now.ID['mock-inv-1002'],
    table: 'x_imap_mock_erp_invoice',
    data: { number: 'MINV-1002', purchase_order: poGoods2, supplier: supplierB, amount: '12600', status: 'open' },
})

Record({
    $id: Now.ID['mock-inv-1003'],
    table: 'x_imap_mock_erp_invoice',
    data: { number: 'MINV-1003', purchase_order: poServices1, supplier: supplierB, amount: '3100', status: 'open' },
})

Record({
    $id: Now.ID['mock-inv-1004'],
    table: 'x_imap_mock_erp_invoice',
    data: { number: 'MINV-1004', purchase_order: poServices2, supplier: supplierC, amount: '8400', status: 'open' },
})
