import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '5558c461a2e94056bd95308ec26d27c6'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8aba3e4ceffa4933a4e46125d4602c41'
                    }
                }
            }
        }
    }
}
