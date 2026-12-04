// ATF for US-015 (SD-013). Runs as a dedicated user holding x_imap_mock_erp.admin.
// AC1 and AC2 need the basic auth profile set in x_imap_mock_erp.event_auth_profile, and the
// mock ERP table ACLs (ACT-003). Until both exist this test fails on those steps.
import { Test } from '@servicenow/sdk/core'
import { mockErpAdmin } from '../mock-erp-tables.now'

export const us015Test = Test(
    {
        $id: Now.ID['atf-us-015'],
        name: 'US-015 Mock ERP sends an exception event',
        description:
            'As a mock ERP admin, creates an invoice and a match exception, checks the event carries only the five fields (AC4), posts it and checks event status sent, the returned case number and the case values (AC1, AC2), then posts to a refusing path and checks event status failed (AC3).',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-us-015-user'],
            firstName: 'ATF',
            lastName: 'US-015',
            roles: [mockErpAdmin],
        })

        const inv = atf.server.recordInsert({
            $id: Now.ID['atf-us-015-invoice'],
            table: 'x_imap_mock_erp_invoice',
            fieldValues: { number: 'ATF-MINV-0015', amount: '900' },
        })

        atf.server.recordInsert({
            $id: Now.ID['atf-us-015-match-exception'],
            table: 'x_imap_mock_erp_match_exception',
            fieldValues: { invoice: inv.record_id, exception_type: 'quantity_mismatch', variance_amount: '75' },
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf-us-015-ac1-ac4'],
            script: `
(function (outputs, steps, params, stepResult, assertEqual) {
    var me = new GlideRecord('x_imap_mock_erp_match_exception');
    me.addQuery('invoice.number', 'ATF-MINV-0015');
    me.query();
    if (!me.next()) {
        assertEqual({ name: 'Match exception found', shouldbe: true, value: false });
        return false;
    }
    var sender = new x_imap_mock_erp.MockErpEventSender();
    var payload = sender.buildPayload(me);
    var keys = [];
    for (var k in payload) keys.push(k);
    assertEqual({ name: 'AC4 only the five fields', shouldbe: 'exception_type,invoice_number,po_number,supplier,variance_amount', value: keys.sort().join(',') });
    assertEqual({ name: 'AC1 payload values', shouldbe: 'ATF-MINV-0015|quantity_mismatch|75', value: payload.invoice_number + '|' + payload.exception_type + '|' + parseFloat(payload.variance_amount) });

    var r = sender.send(me);
    me.get(me.getUniqueValue());
    assertEqual({ name: 'AC2 event status sent', shouldbe: 'sent', value: me.getValue('event_status') });
    assertEqual({ name: 'AC2 case number returned', shouldbe: true, value: /^IEX/.test(me.getValue('case_number')) });
    var c = new GlideRecord('x_imap_mockco_ptp_exception');
    assertEqual({ name: 'AC1 case created with event values', shouldbe: true, value: c.get('number', r.case_number) && c.getValue('invoice_number') == 'ATF-MINV-0015' && c.getValue('exception_type') == 'quantity_mismatch' });

    var bad = sender.send(me, 'https://imapartnersdemo2.service-now.com/api/x_imap_mockco_ptp/no_such_api');
    me.get(me.getUniqueValue());
    assertEqual({ name: 'AC3 event status failed when refused', shouldbe: 'failed', value: me.getValue('event_status') });
    return true;
})(outputs, steps, params, stepResult, assertEqual);
`,
        })
    }
)
