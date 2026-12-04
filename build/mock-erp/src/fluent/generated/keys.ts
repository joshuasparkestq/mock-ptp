import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: 'b8637e5e56244a83871c505fa100c60d'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7e19c6d1fc50486a981512092ff3215d'
                    }
                }
            }
        }
    }
}
