// The mock ERP's ATF suite. Every mock ERP story test is added here and the suite runs after each install.
import { TestSuite } from '@servicenow/sdk/core'
import { us014Test } from './US-014.now'
import { us015Test } from './US-015.now'

export const mockErpSuite = TestSuite({
    $id: Now.ID['atf-suite-mock-erp'],
    name: 'Mock ERP',
    description: 'All story tests for x_imap_mock_erp. Runs after each install.',
    tests: [us014Test, us015Test],
})
