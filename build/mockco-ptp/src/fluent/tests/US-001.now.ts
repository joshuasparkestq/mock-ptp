// ATF for US-001 (SD-001). AC3 (ATF suite runs after each deploy) is a delivery step in the /build skill, not a platform behaviour, so it has no test here.
import { Test } from '@servicenow/sdk/core'


export const us001Test = Test(
    {
        $id: Now.ID['atf-us-001'],
        name: 'US-001 App installed in its own scope',
        description: 'Checks the app exists with scope x_imap_mockco_ptp and that its tables and roles belong to that scope (US-001, SD-001).',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf-us-001-user'],
            firstName: 'ATF',
            lastName: 'US-001',
            roles: ['2831a114c611228501d4ea6c309d626d'],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf-us-001-ac1-ac2'],
            script: `
(function (outputs, steps, params, stepResult, assertEqual) {
    var app = new GlideRecord('sys_scope');
    app.addQuery('scope', 'x_imap_mockco_ptp');
    app.query();
    assertEqual({ name: 'AC1 one app with scope x_imap_mockco_ptp', shouldbe: 1, value: app.getRowCount() });
    app.next();
    var appId = app.getUniqueValue();
    var outside = 0;
    var t = new GlideRecord('sys_db_object');
    t.addQuery('name', 'STARTSWITH', 'x_imap_mockco_ptp_');
    t.query();
    while (t.next()) if (t.getValue('sys_scope') != appId) outside++;
    var r = new GlideRecord('sys_user_role');
    r.addQuery('name', 'STARTSWITH', 'x_imap_mockco_ptp.');
    r.query();
    while (r.next()) if (r.getValue('sys_scope') != appId) outside++;
    assertEqual({ name: 'AC2 tables and roles outside the app scope', shouldbe: 0, value: outside });
    return true;
})(outputs, steps, params, stepResult, assertEqual);
`,
        })
    }
)
