// The app's ATF suite (US-001 AC3): every story test is added here and the suite runs after each install.
import { TestSuite } from '@servicenow/sdk/core'
import { us001Test } from './US-001.now'
import { us002Test } from './US-002.now'
import { us003Test } from './US-003.now'

export const mockcoPtpSuite = TestSuite({
    $id: Now.ID['atf-suite-mockco-ptp'],
    name: 'Mockco PTP invoice exceptions',
    description: 'All story tests for x_imap_mockco_ptp. Runs after each install.',
    tests: [us001Test, us002Test, us003Test],
})
