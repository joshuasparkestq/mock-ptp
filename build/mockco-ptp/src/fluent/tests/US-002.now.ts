// ATF for US-002 (SD-002). Steps are named after the acceptance criteria they prove.
// The app has no roles yet (SD-010 is US-012), so the table is admin-only and the test user holds admin.
// Admin role sys_id read from IMA2 sys_user_role name=admin, 2026-12-04.
import { Test } from '@servicenow/sdk/core'


export const us002Test = Test(
    {
        $id: Now.ID['atf-us-002'],
        name: 'US-002 Exception case holds its ERP data',
        description: 'Checks the invoice exception table fields, choice values and task behaviour (US-002, SD-002).',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-us-002-user'],
            firstName: 'ATF',
            lastName: 'US-002',
            roles: ['2831a114c611228501d4ea6c309d626d'],
        })

        const inserted = atf.server.recordInsert({
            $id: Now.ID['atf-us-002-insert'],
            table: 'x_imap_mockco_ptp_exception',
            fieldValues: {
                short_description: 'ATF US-002 exception',
                invoice_number: 'ATF-INV-0001',
                po_number: 'ATF-PO-0001',
                supplier: 'ATF Supplier',
                exception_type: 'price_mismatch',
                variance_amount: '250',
                services_po: true,
            },
        })

        // AC1, AC4, AC5: the case holds the event data, the flag, and task fields; number and hold state default.
        atf.server.recordValidation({
            $id: Now.ID['atf-us-002-ac1-ac4-ac5'],
            table: 'x_imap_mockco_ptp_exception',
            recordId: inserted.record_id,
            fieldValues:
                'invoice_number=ATF-INV-0001^po_number=ATF-PO-0001^supplier=ATF Supplier^exception_type=price_mismatch^services_po=true^erp_hold_state=none^numberSTARTSWITHIEX',
        })

        // AC2 and AC3: the choice lists are exactly the values named in SD-002. AC4: root_cause exists.
        atf.server.runServerSideScript({
            $id: Now.ID['atf-us-002-ac2-ac3'],
            script: `
(function (outputs, steps, params, stepResult, assertEqual) {
    function values(element) {
        var out = [];
        var gr = new GlideRecord('sys_choice');
        gr.addQuery('name', 'x_imap_mockco_ptp_exception');
        gr.addQuery('element', element);
        gr.addQuery('inactive', false);
        gr.orderBy('sequence');
        gr.query();
        while (gr.next()) out.push(gr.getValue('value'));
        return out.join(',');
    }
    assertEqual({ name: 'AC2 exception types', shouldbe: 'price_mismatch,quantity_mismatch,missing_goods_receipt,missing_purchase_order,suspected_duplicate,tax_code_mismatch,blocked_supplier', value: values('exception_type') });
    assertEqual({ name: 'AC3 ERP hold states', shouldbe: 'none,hold_requested,held,hold_failed,release_requested,released', value: values('erp_hold_state') });
    var d = new GlideRecord('sys_dictionary');
    d.addQuery('name', 'x_imap_mockco_ptp_exception');
    d.addQuery('element', 'root_cause');
    d.query();
    assertEqual({ name: 'AC4 root cause field exists', shouldbe: true, value: d.hasNext() });
    return true;
})(outputs, steps, params, stepResult, assertEqual);
`,
        })
    }
)
