// Implements US-002 (SD-002): the invoice exception case table, extending Task.
// Fields, choices and labels are exactly those named in SD-002.
import { Table, StringColumn, ChoiceColumn, BooleanColumn, GenericColumn, Form, default_view } from '@servicenow/sdk/core'

export const x_imap_mockco_ptp_exception = Table({
    name: 'x_imap_mockco_ptp_exception',
    label: 'Invoice exception',
    extends: 'task',
    allowWebServiceAccess: true,
    // Number prefix is still to confirm (SD-002). IEX is provisional so cases get a number (US-002 AC5).
    autoNumber: {
        prefix: 'IEX',
        number: 1000,
        numberOfDigits: 7,
    },
    schema: {
        invoice_number: StringColumn({ label: 'Invoice number', maxLength: 40 }),
        po_number: StringColumn({ label: 'PO number', maxLength: 40 }),
        supplier: StringColumn({ label: 'Supplier', maxLength: 100 }),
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
        // Currency in GBP (SD-002). The currency code itself is set by the platform's currency settings.
        variance_amount: GenericColumn({ columnType: 'currency', label: 'Variance amount (GBP)' }),
        services_po: BooleanColumn({ label: 'Services PO', default: false }),
        erp_hold_state: ChoiceColumn({
            label: 'ERP hold state',
            dropdown: 'dropdown_without_none',
            default: 'none',
            choices: {
                none: { label: 'None', sequence: 10 },
                hold_requested: { label: 'Hold requested', sequence: 20 },
                held: { label: 'Held', sequence: 30 },
                hold_failed: { label: 'Hold failed', sequence: 40 },
                release_requested: { label: 'Release requested', sequence: 50 },
                released: { label: 'Released', sequence: 60 },
            },
        }),
        // Root cause values are not yet agreed (REQ-011, SD-002). The field exists with no choices.
        root_cause: ChoiceColumn({ label: 'Root cause', dropdown: 'dropdown_with_none', choices: {} }),
        erp_event_id: StringColumn({ label: 'ERP event ID', maxLength: 100 }),
    },
})

Form({
    table: 'x_imap_mockco_ptp_exception',
    view: default_view,
    sections: [
        {
            caption: 'Invoice exception',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'invoice_number', type: 'table_field' },
                        { field: 'po_number', type: 'table_field' },
                        { field: 'supplier', type: 'table_field' },
                        { field: 'exception_type', type: 'table_field' },
                        { field: 'variance_amount', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'services_po', type: 'table_field' },
                        { field: 'erp_hold_state', type: 'table_field' },
                        { field: 'root_cause', type: 'table_field' },
                        { field: 'erp_event_id', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})
