// Implements US-003 (SD-003): validates an ERP exception event and creates one case from it.
// The ERP's code for each exception type is not yet known (SD-003 open questions).
// Until Mockco confirms it, the event must carry the app's own choice value.
var ExceptionEventService = Class.create();
ExceptionEventService.prototype = {
    initialize: function () {},

    FIELDS: ['invoice_number', 'po_number', 'supplier', 'exception_type', 'variance_amount'],

    // ERP code to exception_type choice value. Identity for now (mock ERP uses the same values).
    TYPE_MAP: {
        price_mismatch: 'price_mismatch',
        quantity_mismatch: 'quantity_mismatch',
        missing_goods_receipt: 'missing_goods_receipt',
        missing_purchase_order: 'missing_purchase_order',
        suspected_duplicate: 'suspected_duplicate',
        tax_code_mismatch: 'tax_code_mismatch',
        // ERP code for blocked supplier not yet known (SD-003 open questions).
        blocked_supplier: 'blocked_supplier',
    },

    // Returns { ok: true, number, sys_id } or { ok: false, error }.
    createFromEvent: function (event) {
        if (!event || typeof event !== 'object') return { ok: false, error: 'Body must be a JSON object' };
        var missing = [];
        for (var i = 0; i < this.FIELDS.length; i++) {
            var v = event[this.FIELDS[i]];
            if (v === undefined || v === null || String(v) === '') missing.push(this.FIELDS[i]);
        }
        if (missing.length) return { ok: false, error: 'Missing fields: ' + missing.join(', ') };

        var type = this.TYPE_MAP[String(event.exception_type)];
        if (!type) return { ok: false, error: 'Unknown exception type: ' + event.exception_type };
        if (isNaN(parseFloat(event.variance_amount))) return { ok: false, error: 'variance_amount must be a number' };

        var gr = new GlideRecord('x_imap_mockco_ptp_exception');
        gr.initialize();
        gr.setValue('invoice_number', String(event.invoice_number));
        gr.setValue('po_number', String(event.po_number));
        gr.setValue('supplier', String(event.supplier));
        gr.setValue('exception_type', type);
        gr.setValue('variance_amount', String(parseFloat(event.variance_amount)));
        var id = gr.insert();
        if (!id) return { ok: false, error: 'Case could not be created' };
        return { ok: true, number: gr.getValue('number'), sys_id: id };
    },

    type: 'ExceptionEventService',
};
