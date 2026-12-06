// ATF for US-003 (SD-003). Runs as a dedicated user holding x_imap_mockco_ptp.integration only.
// The test calls the same service the REST route calls. The HTTP call itself is checked end to end by US-015.
import { Test } from '@servicenow/sdk/core'
import { integrationRole } from '../inbound-exception-api.now'

export const us003Test = Test(
    {
        $id: Now.ID['atf-us-003'],
        name: 'US-003 Create a case from each ERP exception event',
        description:
            'As an integration-role user, sends one event per exception type to ExceptionEventService and checks each creates one case with the event values and returns its number (AC1 to AC3). Also checks an event with a missing field is refused and the API route exists.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-us-003-user'],
            firstName: 'ATF',
            lastName: 'US-003',
            roles: [integrationRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf-us-003-ac1-ac2-ac3'],
            script: `
(function (outputs, steps, params, stepResult, assertEqual) {
    var svc = new x_imap_mockco_ptp.ExceptionEventService();
    var types = ['price_mismatch', 'quantity_mismatch', 'missing_goods_receipt', 'missing_purchase_order', 'suspected_duplicate', 'tax_code_mismatch', 'blocked_supplier'];
    for (var i = 0; i < types.length; i++) {
        var inv = 'ATF-INV-003-' + i;
        var r = svc.createFromEvent({ invoice_number: inv, po_number: 'ATF-PO-003', supplier: 'ATF Supplier', exception_type: types[i], variance_amount: '12.50' });
        assertEqual({ name: 'AC2 case number returned for ' + types[i], shouldbe: true, value: r.ok === true && /^IEX/.test(r.number) });
        var gr = new GlideRecord('x_imap_mockco_ptp_exception');
        gr.addQuery('invoice_number', inv);
        gr.query();
        assertEqual({ name: 'AC1 one case for ' + types[i], shouldbe: 1, value: gr.getRowCount() });
        gr.next();
        assertEqual({ name: 'AC1 values for ' + types[i], shouldbe: 'ATF-PO-003|ATF Supplier|12.5', value: gr.getValue('po_number') + '|' + gr.getValue('supplier') + '|' + parseFloat(gr.getValue('variance_amount')) });
        assertEqual({ name: 'AC3 exception type ' + types[i], shouldbe: types[i], value: gr.getValue('exception_type') });
        assertEqual({ name: 'AC2 number matches case', shouldbe: gr.getValue('number'), value: r.number });
    }
    var bad = svc.createFromEvent({ invoice_number: 'ATF-INV-003-X', po_number: 'ATF-PO-003', supplier: 'ATF Supplier', exception_type: 'price_mismatch' });
    assertEqual({ name: 'Missing variance amount is refused', shouldbe: false, value: bad.ok });
    var none = new GlideRecord('x_imap_mockco_ptp_exception');
    none.addQuery('invoice_number', 'ATF-INV-003-X');
    none.query();
    assertEqual({ name: 'No case for a refused event', shouldbe: 0, value: none.getRowCount() });
    var unknown = svc.createFromEvent({ invoice_number: 'ATF-INV-003-Y', po_number: 'ATF-PO-003', supplier: 'ATF Supplier', exception_type: 'not_a_type', variance_amount: '1' });
    assertEqual({ name: 'Unknown exception type is refused', shouldbe: false, value: unknown.ok });
    var op = new GlideRecord('sys_ws_operation');
    op.addQuery('operation_uri', 'STARTSWITH', '/api/x_imap_mockco_ptp/exception');
    op.addQuery('http_method', 'POST');
    op.query();
    assertEqual({ name: 'POST /api/x_imap_mockco_ptp/exception exists', shouldbe: true, value: op.hasNext() });
    return true;
})(outputs, steps, params, stepResult, assertEqual);
`,
        })
    }
)
