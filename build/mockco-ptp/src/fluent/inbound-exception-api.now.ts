// Implements US-003 (SD-003, SD-010): inbound Scripted REST API that creates exception cases.
// POST /api/x_imap_mockco_ptp/exception. Only the integration role may call it. No polling (DEC-001).
import { Acl, RestApi, Role, ScriptInclude } from '@servicenow/sdk/core'

// SD-010: create through SD-003 only. A person creates the integration user on the instance,
// with this role only and "Web service access only" set (US-003 AC4).
export const integrationRole = Role({
    name: 'x_imap_mockco_ptp.integration',
    description: 'ERP integration: create cases through the inbound exception API only (SD-010)',
})

ScriptInclude({
    $id: Now.ID['si-exception-event-service'],
    name: 'ExceptionEventService',
    apiName: 'x_imap_mockco_ptp.ExceptionEventService',
    description: 'Validates an ERP exception event and creates one case (US-003, SD-003)',
    script: Now.include('../server/ExceptionEventService.server.js'),
})

export const exceptionApiAcl = Acl({
    $id: Now.ID['acl-exception-api'],
    type: 'rest_endpoint',
    name: 'x_imap_mockco_ptp exception API',
    operation: 'execute',
    roles: [integrationRole],
    description: 'Only the integration role may post exception events (SD-010)',
})

RestApi({
    $id: Now.ID['api-exception'],
    name: 'Invoice exception events',
    serviceId: 'exception',
    consumes: 'application/json',
    produces: 'application/json',
    shortDescription: 'The ERP posts one event per failed match. Returns the case number (SD-003).',
    enforceAcl: [exceptionApiAcl],
    routes: [
        {
            $id: Now.ID['api-exception-post'],
            name: 'Create exception case',
            method: 'POST',
            path: '/',
            enforceAcl: [exceptionApiAcl],
            requestExample:
                '{"invoice_number":"MINV-1001","po_number":"MPO-2001","supplier":"Mock Supplier A","exception_type":"price_mismatch","variance_amount":"42.50"}',
            script: `
(function process(request, response) {
    var event;
    try {
        event = JSON.parse(request.body.dataString);
    } catch (e) {
        response.setStatus(400);
        response.setBody({ error: 'Body must be valid JSON' });
        return;
    }
    var result = new x_imap_mockco_ptp.ExceptionEventService().createFromEvent(event);
    if (result.ok) {
        response.setStatus(201);
        response.setBody({ case_number: result.number });
    } else {
        response.setStatus(400);
        response.setBody({ error: result.error });
    }
})(request, response);
`,
        },
    ],
})
