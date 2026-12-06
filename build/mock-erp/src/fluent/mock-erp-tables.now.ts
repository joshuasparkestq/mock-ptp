// Implements US-014 (SD-012): the mock ERP role and four tables.
// Every field is a mock assumption, not a fact about Mockco's ERP (DEC-004).
import { Table, Role, StringColumn, ChoiceColumn, ReferenceColumn, GenericColumn, Form, default_view } from '@servicenow/sdk/core'

export const mockErpAdmin = Role({
    name: 'x_imap_mock_erp.admin',
    description: 'Maintain mock ERP data (SD-012)',
})

export const x_imap_mock_erp_supplier = Table({
    name: 'x_imap_mock_erp_supplier',
    label: 'Mock supplier',
    display: 'name',
    allowWebServiceAccess: true,
    createAccessControls: true,
    userRole: mockErpAdmin,
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),
        supplier_code: StringColumn({ label: 'Supplier code', maxLength: 40 }),
    },
})

export const x_imap_mock_erp_purchase_order = Table({
    name: 'x_imap_mock_erp_purchase_order',
    label: 'Mock purchase order',
    display: 'number',
    allowWebServiceAccess: true,
    createAccessControls: true,
    userRole: mockErpAdmin,
    schema: {
        number: StringColumn({ label: 'Number', maxLength: 40, mandatory: true }),
        supplier: ReferenceColumn({ label: 'Supplier', referenceTable: 'x_imap_mock_erp_supplier' }),
        buyer: ReferenceColumn({ label: 'Buyer', referenceTable: 'sys_user' }),
        requester: ReferenceColumn({ label: 'Requester', referenceTable: 'sys_user' }),
        po_type: ChoiceColumn({
            label: 'PO type',
            dropdown: 'dropdown_without_none',
            default: 'goods',
            choices: {
                goods: { label: 'Goods', sequence: 10 },
                services: { label: 'Services', sequence: 20 },
            },
        }),
    },
})

export const x_imap_mock_erp_invoice = Table({
    name: 'x_imap_mock_erp_invoice',
    label: 'Mock invoice',
    display: 'number',
    allowWebServiceAccess: true,
    createAccessControls: true,
    userRole: mockErpAdmin,
    schema: {
        number: StringColumn({ label: 'Number', maxLength: 40, mandatory: true }),
        purchase_order: ReferenceColumn({ label: 'Purchase order', referenceTable: 'x_imap_mock_erp_purchase_order' }),
        supplier: ReferenceColumn({ label: 'Supplier', referenceTable: 'x_imap_mock_erp_supplier' }),
        amount: GenericColumn({ columnType: 'currency', label: 'Amount (GBP)' }),
        status: ChoiceColumn({
            label: 'Status',
            dropdown: 'dropdown_without_none',
            default: 'open',
            choices: {
                open: { label: 'Open', sequence: 10 },
                on_hold: { label: 'On hold', sequence: 20 },
                released: { label: 'Released', sequence: 30 },
                paid: { label: 'Paid', sequence: 40 },
            },
        }),
    },
})

export const x_imap_mock_erp_match_exception = Table({
    name: 'x_imap_mock_erp_match_exception',
    label: 'Mock match exception',
    display: 'invoice',
    allowWebServiceAccess: true,
    createAccessControls: true,
    userRole: mockErpAdmin,
    schema: {
        invoice: ReferenceColumn({ label: 'Invoice', referenceTable: 'x_imap_mock_erp_invoice', mandatory: true }),
        exception_type: ChoiceColumn({
            label: 'Exception type',
            dropdown: 'dropdown_with_none',
            choices: {
                price_mismatch: { label: 'Price mismatch', sequence: 10 },
                quantity_mismatch: { label: 'Quantity mismatch', sequence: 20 },
                missing_goods_receipt: { label: 'Missing goods receipt', sequence: 30 },
                missing_purchase_order: { label: 'Missing purchase order', sequence: 40 },
                suspected_duplicate: { label: 'Suspected duplicate', sequence: 50 },
                tax_code_mismatch: { label: 'Tax code mismatch', sequence: 60 },
                // Added from follow-up 2 (REQ-002 changed, SD-002/SD-012 changed).
                blocked_supplier: { label: 'Blocked supplier', sequence: 70 },
            },
        }),
        variance_amount: GenericColumn({ columnType: 'currency', label: 'Variance amount (GBP)' }),
        event_status: ChoiceColumn({
            label: 'Event status',
            dropdown: 'dropdown_without_none',
            default: 'pending',
            choices: {
                pending: { label: 'Pending', sequence: 10 },
                sent: { label: 'Sent', sequence: 20 },
                failed: { label: 'Failed', sequence: 30 },
            },
        }),
        case_number: StringColumn({ label: 'Case number', maxLength: 40, readOnly: true }),
    },
})

Form({
    table: 'x_imap_mock_erp_supplier',
    view: default_view,
    sections: [
        {
            caption: 'Supplier',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'supplier_code', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

Form({
    table: 'x_imap_mock_erp_purchase_order',
    view: default_view,
    sections: [
        {
            caption: 'Purchase order',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'supplier', type: 'table_field' },
                        { field: 'po_type', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'buyer', type: 'table_field' },
                        { field: 'requester', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

Form({
    table: 'x_imap_mock_erp_invoice',
    view: default_view,
    sections: [
        {
            caption: 'Invoice',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'purchase_order', type: 'table_field' },
                        { field: 'supplier', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'amount', type: 'table_field' },
                        { field: 'status', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

Form({
    table: 'x_imap_mock_erp_match_exception',
    view: default_view,
    sections: [
        {
            caption: 'Match exception',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'invoice', type: 'table_field' },
                        { field: 'exception_type', type: 'table_field' },
                        { field: 'variance_amount', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'event_status', type: 'table_field' },
                        { field: 'case_number', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
