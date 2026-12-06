import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'acl-exception-api': {
                        table: 'sys_security_acl'
                        id: '5b157a8898d44b7b98d7a895f41a0bbe'
                    }
                    'api-exception': {
                        table: 'sys_ws_definition'
                        id: '94d9f733da5f43f7affa0f4e48c4a6b5'
                    }
                    'api-exception-post': {
                        table: 'sys_ws_operation'
                        id: 'dbe659750b3b41499380d31b427e52dd'
                    }
                    'atf-suite-mockco-ptp': {
                        table: 'sys_atf_test_suite'
                        id: '363ead583307417b8b2721a780e1c2a5'
                    }
                    'atf-us-001': {
                        table: 'sys_atf_test'
                        id: '0de5c53b055542769ffd5402df1a2db2'
                    }
                    'atf-us-001-ac1-ac2': {
                        table: 'sys_atf_step'
                        id: 'f3aeaf188e344f38a88c2ec8bbdf568f'
                    }
                    'atf-us-001-user': {
                        table: 'sys_atf_step'
                        id: 'ef80ca3404a94dde875c15b4f1b011f8'
                    }
                    'atf-us-002': {
                        table: 'sys_atf_test'
                        id: 'ed60f7d041fb4ff9926deba8d6823ec0'
                    }
                    'atf-us-002-ac1-ac4-ac5': {
                        table: 'sys_atf_step'
                        id: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                    }
                    'atf-us-002-ac2-ac3': {
                        table: 'sys_atf_step'
                        id: 'a919421c14f74a7ebb979141d9f8686b'
                    }
                    'atf-us-002-insert': {
                        table: 'sys_atf_step'
                        id: '2fda4dcc66cf43c1b4bb459fb1046b6d'
                    }
                    'atf-us-002-user': {
                        table: 'sys_atf_step'
                        id: '063b32eb25e740e9b48cde20181133b1'
                    }
                    'atf-us-003': {
                        table: 'sys_atf_test'
                        id: '9076514fd07e478c9a8401de8eb2f182'
                    }
                    'atf-us-003-ac1-ac2-ac3': {
                        table: 'sys_atf_step'
                        id: 'd6331e94f62c4279bcb3f7619c93686b'
                    }
                    'atf-us-003-user': {
                        table: 'sys_atf_step'
                        id: '256a6a36b3fd41d78194e6bf704e5390'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '5558c461a2e94056bd95308ec26d27c6'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '8aba3e4ceffa4933a4e46125d4602c41'
                    }
                    'si-exception-event-service': {
                        table: 'sys_script_include'
                        id: '5207772efb4b452fa0dd58b2618d63cf'
                    }
                    src_server_ExceptionEventService_server_js: {
                        table: 'sys_module'
                        id: 'c243e1d16420462cbb4c767f0d6a4c45'
                    }
                }
                composite: [
                    {
                        table: 'sys_variable_value'
                        id: '00ebd50162c34b69b07b4dd4b5fce5ef'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '041f2b85488549f68c59885c21495953'
                        key: {
                            document_key: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '07425bdb3b54432cb03aff47deabc7be'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '08b7eb8153c543e9bab47ee83c172d7c'
                        key: {
                            document_key: '2fda4dcc66cf43c1b4bb459fb1046b6d'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0e2f43925b10492aae44aafbd3a14656'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'blocked_supplier'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f6a3096843945a8b78844fcaa5304b9'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'po_number'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '151f5cb0e9644df7a4716ce2dd24c9e1'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '18cc13d84ac2407b8f53a167229aed1b'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1c839512a82c4e5c9a393f26af2b6e44'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'suspected_duplicate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1ed1abc2b0e94d0cb1ae3a75d97f5723'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_event_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '216977711bca471ea0f9cb8a1bca7e80'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'supplier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '21e1c4a1c2a64b22b1fae9cf87369968'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '22a5d5aaca814f92ad675420628cc9c8'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'supplier'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '240c57f734cb4cbdab0845f5d501ef49'
                        key: {
                            sys_ui_form: {
                                id: 'e190270850354cf2a974cc0a13461f75'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2577647ce1c943698a057c352476b898'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '28995d6c712844688fd74e9d9b7ee0e6'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '290f1e4315354f78b6c6df690642c8e1'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2a4850a854e4431d850f2a1ad9cf96a6'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'services_po'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '322b8390bbf642518500b6124c71d611'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            value: 'release_requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '33014f8c6bc44c19bf22efafca8fde5f'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'po_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '366579f312a9408da6978ab14dddd751'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '3753979711d6451382e787d0e2743f93'
                        key: {
                            category: 'x_imap_mockco_ptp_exception'
                            prefix: 'IEX'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '37c92661959e4005b6a4820edef0664f'
                        key: {
                            document_key: 'f3aeaf188e344f38a88c2ec8bbdf568f'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '383c65cc58654d15a3d0fb49a997b3cf'
                        key: {
                            name: 'x_imap_mockco_ptp.integration'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4207e9befd4148aba476f2659360b86b'
                        key: {
                            document_key: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '47f17a4f7cf948b5b6f78879420f7388'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'supplier'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '48d1d2e9315247038cdeb564fed34699'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '4b1f8eb5aca04ac79bd5f736e67d2963'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4d099e0f67744652bfac38c33d2ff154'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4e82b42473044318a468c99472d56637'
                        key: {
                            document_key: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5557d7c961e347b2bc6b708603f76044'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '559e224701b34dc3b47a5b7d58e92282'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '583df5e83e274f75af8b1bee3bc2a95b'
                        key: {
                            document_key: 'd6331e94f62c4279bcb3f7619c93686b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b034fd519954257a2bd3efa45d35c41'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'invoice_number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5c44404c3a294b889707220a1d3e51eb'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'root_cause'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5daba8f1f7614a7a83f7194b24599aba'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_event_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5df896132be240efbf113853d26592ce'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'services_po'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '62ecfa9fcfef417c807ddd1a8b7e7bbd'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'variance_amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '673bcc36e2b544be830fd6b0f903c043'
                        key: {
                            document_key: '2fda4dcc66cf43c1b4bb459fb1046b6d'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6aff5883631d4c598093f29080426eab'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '6dc30f603cc94d25841fef00273b2108'
                        key: {
                            document_key: 'd6331e94f62c4279bcb3f7619c93686b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6e29118281bf4a8496fc8ead0a78a404'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            value: 'released'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6e7f2a7c487f41348afaaea4a922cad5'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '72170f2a25d14f62a0fc31e05692389c'
                        key: {
                            id: 'f3aeaf188e344f38a88c2ec8bbdf568f'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '7338a23288db4426a5f356c29147d043'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '76c00f3204414bf684ca78e51e8b89b3'
                        key: {
                            test_suite: '363ead583307417b8b2721a780e1c2a5'
                            test: 'ed60f7d041fb4ff9926deba8d6823ec0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7726a1802bc645a4b985dbb342d462af'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'missing_goods_receipt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7cd1e0e03a0d4dcfbb41cda933fd935e'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            value: 'none'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '80a3eeb5736f422e8396686435fab421'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '877c15f4af894b179227730ac1a63fef'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '88214c32d30d4f3684b66986af09c4d2'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'variance_amount'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8f350884dfcd475382fa6af8af89277c'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'root_cause'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '911be969c260423e9975d31a62924434'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'variance_amount'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '93032312d8e94a67939c90a114682e35'
                        key: {
                            document_key: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '94f85e460be74119bde33a5d796a1a7d'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9570d7cd2e7342869cf332e048396b0a'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'exception_type'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9609c529081d40a4ba5a595f019bf43b'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'quantity_mismatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '971b6a9c0a0f4c5ea6387126fec2858f'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'invoice_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '97809286235c4cdc96f8d31b883040a7'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'services_po'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '97dbf6f3bbe3426fa0502dad5b597a50'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'missing_purchase_order'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9bf837e7302b4e0d8460f59e63bf2cb5'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9d33c59a8c8d4c6fbad4142fce9629f2'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            value: 'held'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a3071745a7f94195aa383a9cf7e54273'
                        key: {
                            document_key: 'f3aeaf188e344f38a88c2ec8bbdf568f'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a307a991abdb4222a9529ae0cfbb45e5'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            value: 'hold_requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a5721f2e32d44a4eb9bb5795cf79aebe'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'afb7f560ae354a6eba9ba22dd3b09306'
                        key: {
                            id: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b1233904c32a4c0796aac9ec87b41d18'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b289803bb0f54341b3bae08f9dd8f766'
                        key: {
                            sys_security_acl: '5b157a8898d44b7b98d7a895f41a0bbe'
                            sys_user_role: {
                                id: '383c65cc58654d15a3d0fb49a997b3cf'
                                key: {
                                    name: 'x_imap_mockco_ptp.integration'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b3f114c988e34a2c873d6d13b6b35d6d'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'erp_hold_state'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b53c7e3777f14780a707268f43be622a'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b57aeb0eb69f4fcea2530e6ffeb85588'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'b7fde6ff10634ec79024f7460d59fbc2'
                        key: {
                            test_suite: '363ead583307417b8b2721a780e1c2a5'
                            test: '9076514fd07e478c9a8401de8eb2f182'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c02fea1b179f45b6b91a974541f10e3c'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'price_mismatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ccb098e45e3142f88cf323d2882838f9'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                            value: 'tax_code_mismatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cf209d837ae4456e8c3e34bbbf0ddbb5'
                        key: {
                            document_key: '2fda4dcc66cf43c1b4bb459fb1046b6d'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd016c21811a744628b6070eddc419507'
                        key: {
                            document_key: 'a919421c14f74a7ebb979141d9f8686b'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd224419930614e25a1b902413f6b6949'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd4a900883f0d4dfeb2ea7346c0cbda91'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'root_cause'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd5648a4a049d47c09736f816d42e4102'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'invoice_number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'd58d23d18bf7436a8f2e71e3da448940'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            caption: 'Invoice exception'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd8ed97c8c98a43b89b7c08474eea2e8b'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd9cd9ec2f97b4af5b451ca31f4b1dee5'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'erp_hold_state'
                            value: 'hold_failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'dcce5025ea214093aa5989e12e9b37ca'
                        key: {
                            test_suite: '363ead583307417b8b2721a780e1c2a5'
                            test: '0de5c53b055542769ffd5402df1a2db2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dd14b0bf978c407bad54f319026a1bb5'
                        key: {
                            document_key: 'a919421c14f74a7ebb979141d9f8686b'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dfbe6fc693c44bc286255306bbb91255'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'po_number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e0bba0f5a43b4149ab8ff3a068f1defb'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e0bf33e60deb451b94a7949e76c66b8f'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'e190270850354cf2a974cc0a13461f75'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e298da41c6b44ed4a45a540c763c1cdf'
                        key: {
                            document_key: 'ef80ca3404a94dde875c15b4f1b011f8'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'e4516acaf01f4724af9fc5ea3f52bb91'
                        key: {
                            id: 'd6331e94f62c4279bcb3f7619c93686b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e566556e8f3f4101939b471372d172cd'
                        key: {
                            sys_ui_section: {
                                id: 'd58d23d18bf7436a8f2e71e3da448940'
                                key: {
                                    name: 'x_imap_mockco_ptp_exception'
                                    caption: 'Invoice exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'erp_event_id'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e9e3bc4fa06a4b06a07d09d6a5024d5a'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed9f1ee819864f7f806b6583bda7e6ee'
                        key: {
                            document_key: '9b2c4ab27d6d4fff8c5be02b07436ce2'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ee863bcad8234367b3c3ea1fa283f2c4'
                        key: {
                            document_key: '2fda4dcc66cf43c1b4bb459fb1046b6d'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ef0312c0d56644a08c2cba907572dd28'
                        key: {
                            name: 'x_imap_mockco_ptp_exception'
                            element: 'exception_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f32991de03a84b16adaf1d7a1a9a4863'
                        key: {
                            document_key: '256a6a36b3fd41d78194e6bf704e5390'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f7dd98df3022476a8931f29fbf5a2925'
                        key: {
                            id: 'a919421c14f74a7ebb979141d9f8686b'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ff64aa9ca2ef4e05b5f862324410d18f'
                        key: {
                            document_key: '063b32eb25e740e9b48cde20181133b1'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                ]
            }
        }
    }
}
