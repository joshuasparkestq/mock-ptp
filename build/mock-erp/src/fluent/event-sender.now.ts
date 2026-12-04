// Implements US-015 (SD-013): the mock ERP posts an exception event when a match exception is created.
import { BusinessRule, Property, RestMessage, ScriptInclude } from '@servicenow/sdk/core'

// Basic auth profile (sys_auth_profile_basic) for the integration user. Set by a person on the
// instance, never in code. Loads on first install only, so a reinstall keeps the value.
Property({
    $id: Now.ID['prop-event-auth-profile'],
    name: 'x_imap_mock_erp.event_auth_profile',
    type: 'string',
    value: '',
    description:
        'sys_id of the basic auth profile for the user holding x_imap_mockco_ptp.integration. Used to post exception events (SD-013).',
    $meta: { installMethod: 'first install' },
})

// SD-013: POST to the exceptions app's inbound API (SD-003) on IMA2.
RestMessage({
    $id: Now.ID['rm-exception-event'],
    name: 'Mockco PTP exception event',
    endpoint: 'https://imapartnersdemo2.service-now.com/api/x_imap_mockco_ptp/exception',
    description: 'Posts one five-field exception event to the exceptions app (SD-013).',
    headers: [
        { $id: Now.ID['rm-exception-event-ct'], name: 'Content-Type', value: 'application/json' },
        { $id: Now.ID['rm-exception-event-accept'], name: 'Accept', value: 'application/json' },
    ],
    functions: [
        {
            name: 'post',
            httpMethod: 'POST',
            content: '${payload}',
            variables: [{ $id: Now.ID['rm-exception-event-var-payload'], name: 'payload' }],
        },
    ],
})

ScriptInclude({
    $id: Now.ID['si-mock-erp-event-sender'],
    name: 'MockErpEventSender',
    apiName: 'x_imap_mock_erp.MockErpEventSender',
    description: 'Builds and posts the exception event, then sets event status and case number (US-015, SD-013)',
    script: Now.include('../server/MockErpEventSender.server.js'),
})

BusinessRule({
    $id: Now.ID['br-send-exception-event'],
    name: 'Send exception event',
    table: 'x_imap_mock_erp_match_exception',
    when: 'async',
    action: ['insert'],
    description: 'On insert, posts the event to the exceptions app (US-015, SD-013).',
    script: `(function executeRule(current, previous) {
    new x_imap_mock_erp.MockErpEventSender().send(current);
})(current, previous);`,
})
