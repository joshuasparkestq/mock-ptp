// ATF for US-014 (SD-012). Runs as a dedicated user holding x_imap_mock_erp.admin.
import { Test } from '@servicenow/sdk/core'
import { mockErpAdmin } from '../mock-erp-tables.now'

export const us014Test = Test(
    {
        $id: Now.ID['atf-us-014'],
        name: 'US-014 Mock ERP tables and seed data',
        description: 'Checks the four mock ERP tables, their choice values and the seed data (US-014, SD-012).',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-us-014-user'],
            firstName: 'ATF',
            lastName: 'US-014',
            roles: [mockErpAdmin],
        })

        // AC2 and AC3: a mock admin can create a PO and an invoice with the named fields.
        const po = atf.server.recordInsert({
            $id: Now.ID['atf-us-014-ac2-insert'],
            table: 'x_imap_mock_erp_purchase_order',
            fieldValues: { number: 'ATF-MPO-0001', po_type: 'services' },
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-us-014-ac2'],
            table: 'x_imap_mock_erp_purchase_order',
            recordId: po.record_id,
            fieldValues: 'number=ATF-MPO-0001^po_type=services',
        })
        const inv = atf.server.recordInsert({
            $id: Now.ID['atf-us-014-ac3-insert'],
            table: 'x_imap_mock_erp_invoice',
            fieldValues: { number: 'ATF-MINV-0001', amount: '500' },
        })
        atf.server.recordValidation({
            $id: Now.ID['atf-us-014-ac3'],
            table: 'x_imap_mock_erp_invoice',
            recordId: inv.record_id,
            fieldValues: 'number=ATF-MINV-0001^status=open',
        })

        // AC1, AC2 (choice values), AC3 (choice values), AC4 and AC5 checked on the server.
        atf.server.runServerSideScript({
            $id: Now.ID['atf-us-014-ac1-ac4-ac5'],
            script: `
(function (outputs, steps, params, stepResult, assertEqual) {
    function values(table, element) {
        var out = [];
        var gr = new GlideRecord('sys_choice');
        gr.addQuery('name', table);
        gr.addQuery('element', element);
        gr.addQuery('inactive', false);
        gr.orderBy('sequence');
        gr.query();
        while (gr.next()) out.push(gr.getValue('value'));
        return out.join(',');
    }
    function count(table) {
        var ga = new GlideAggregate(table);
        ga.addAggregate('COUNT');
        ga.query();
        return ga.next() ? parseInt(ga.getAggregate('COUNT'), 10) : 0;
    }
    var scope = new GlideRecord('sys_scope');
    scope.get('scope', 'x_imap_mock_erp');
    var inScope = 0;
    ['x_imap_mock_erp_supplier', 'x_imap_mock_erp_purchase_order', 'x_imap_mock_erp_invoice', 'x_imap_mock_erp_match_exception'].forEach(function (n) {
        var t = new GlideRecord('sys_db_object');
        if (t.get('name', n) && t.getValue('sys_scope') == scope.getUniqueValue()) inScope++;
    });
    assertEqual({ name: 'AC1 four tables in scope x_imap_mock_erp', shouldbe: 4, value: inScope });
    assertEqual({ name: 'AC2 PO type values', shouldbe: 'goods,services', value: values('x_imap_mock_erp_purchase_order', 'po_type') });
    assertEqual({ name: 'AC3 invoice status values', shouldbe: 'open,on_hold,released,paid', value: values('x_imap_mock_erp_invoice', 'status') });
    assertEqual({ name: 'AC4 exception types match the exceptions app', shouldbe: values('x_imap_mockco_ptp_exception', 'exception_type'), value: values('x_imap_mock_erp_match_exception', 'exception_type') });
    var services = new GlideRecord('x_imap_mock_erp_purchase_order');
    services.addQuery('po_type', 'services');
    services.addQuery('number', 'STARTSWITH', 'MPO-');
    services.query();
    assertEqual({ name: 'AC5 seed suppliers present', shouldbe: true, value: count('x_imap_mock_erp_supplier') >= 3 });
    assertEqual({ name: 'AC5 seed services POs present', shouldbe: true, value: services.getRowCount() >= 1 });
    assertEqual({ name: 'AC5 seed invoices present', shouldbe: true, value: count('x_imap_mock_erp_invoice') >= 4 });
    return true;
})(outputs, steps, params, stepResult, assertEqual);
`,
        })
    }
)
