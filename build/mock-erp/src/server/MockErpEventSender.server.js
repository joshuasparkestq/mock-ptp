// Implements US-015 (SD-013): builds the five-field exception event and posts it to the exceptions app.
// Credentials are not in code. A person sets x_imap_mock_erp.event_auth_profile to a basic auth
// profile for the integration user (x_imap_mockco_ptp.integration). No retry on failure (SD-013).
var MockErpEventSender = Class.create();
MockErpEventSender.prototype = {
    initialize: function () {},

    // AC4: exactly five fields.
    buildPayload: function (matchException) {
        var inv = matchException.invoice.getRefRecord();
        var po = inv.purchase_order.getRefRecord();
        var sup = inv.supplier.getRefRecord();
        return {
            invoice_number: inv.getValue('number') || '',
            po_number: po.isValidRecord() ? po.getValue('number') : '',
            supplier: sup.isValidRecord() ? sup.getValue('name') : '',
            exception_type: matchException.getValue('exception_type') || '',
            variance_amount: matchException.getValue('variance_amount') || '',
        };
    },

    // AC1 to AC3: post, then record sent plus the case number, or failed.
    // endpoint is optional; the ATF test uses it to point at a path that refuses the event (AC3).
    send: function (matchException, endpoint) {
        var status = 'failed';
        var caseNumber = '';
        try {
            var rm = new sn_ws.RESTMessageV2('Mockco PTP exception event', 'post');
            var profile = gs.getProperty('x_imap_mock_erp.event_auth_profile', '');
            if (profile) rm.setAuthenticationProfile('basic', profile);
            if (endpoint) rm.setEndpoint(endpoint);
            rm.setStringParameterNoEscape('payload', JSON.stringify(this.buildPayload(matchException)));
            rm.setHttpTimeout(30000);
            var res = rm.execute();
            var code = res.getStatusCode();
            if (code >= 200 && code < 300) {
                var body = JSON.parse(res.getBody());
                var result = body.result || body;
                if (result.case_number) {
                    status = 'sent';
                    caseNumber = result.case_number;
                }
            }
            if (status === 'failed') gs.warn('Mock ERP event failed: HTTP ' + code + ' ' + res.getBody());
        } catch (e) {
            gs.warn('Mock ERP event failed: ' + e);
        }
        matchException.setValue('event_status', status);
        matchException.setValue('case_number', caseNumber);
        matchException.setWorkflow(false);
        matchException.update();
        return { status: status, case_number: caseNumber };
    },

    type: 'MockErpEventSender',
};
