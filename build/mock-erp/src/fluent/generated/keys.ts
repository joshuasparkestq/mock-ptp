import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'atf-suite-mock-erp': {
                        table: 'sys_atf_test_suite'
                        id: 'afd070cb91e4481996f158590451de26'
                    }
                    'atf-us-014': {
                        table: 'sys_atf_test'
                        id: '4792cdc2eab34fb1bcbe5fb97a3ce28b'
                    }
                    'atf-us-014-ac1-ac4-ac5': {
                        table: 'sys_atf_step'
                        id: '4038f97697ef43079f817de14780e2c1'
                    }
                    'atf-us-014-ac2': {
                        table: 'sys_atf_step'
                        id: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                    }
                    'atf-us-014-ac2-insert': {
                        table: 'sys_atf_step'
                        id: '93af79878f8e46bb9b43cbcb92d7561b'
                    }
                    'atf-us-014-ac3': {
                        table: 'sys_atf_step'
                        id: '2a3aa7cd0f174b8a9dd40267df6f9678'
                    }
                    'atf-us-014-ac3-insert': {
                        table: 'sys_atf_step'
                        id: '9416b2bc9aa049139dfccbad2b1c973f'
                    }
                    'atf-us-014-user': {
                        table: 'sys_atf_step'
                        id: '11c418c738e14796a373676417e09c73'
                    }
                    'atf-us-015': {
                        table: 'sys_atf_test'
                        id: '590159dbe203422daf219371b1518ff0'
                    }
                    'atf-us-015-ac1-ac4': {
                        table: 'sys_atf_step'
                        id: '5853c5c939aa46cd84f9d4a3dff2fdae'
                    }
                    'atf-us-015-invoice': {
                        table: 'sys_atf_step'
                        id: '87fd58bf110f4b2781c207fba87ae6b6'
                    }
                    'atf-us-015-match-exception': {
                        table: 'sys_atf_step'
                        id: '77852c87e6964da9a218e963b0a30edb'
                    }
                    'atf-us-015-user': {
                        table: 'sys_atf_step'
                        id: '070a38c454f94984b710116d653fce1e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'b8637e5e56244a83871c505fa100c60d'
                    }
                    'br-send-exception-event': {
                        table: 'sys_script'
                        id: '3802778c60d24beeb8828b19d17c6197'
                    }
                    'mock-inv-1001': {
                        table: 'x_imap_mock_erp_invoice'
                        id: 'aad65fc23f294eeaab53ad12d0f7b90c'
                    }
                    'mock-inv-1002': {
                        table: 'x_imap_mock_erp_invoice'
                        id: '647ded142f9d49ae8edf0300b7df45da'
                    }
                    'mock-inv-1003': {
                        table: 'x_imap_mock_erp_invoice'
                        id: '8de81093efaf4e0b81fe57efcce6de4c'
                    }
                    'mock-inv-1004': {
                        table: 'x_imap_mock_erp_invoice'
                        id: '9b14d21b55e541eab30f1fedecee9fc0'
                    }
                    'mock-po-2001': {
                        table: 'x_imap_mock_erp_purchase_order'
                        id: '33bff98034ff4a878b3a7b524b0053a2'
                    }
                    'mock-po-2002': {
                        table: 'x_imap_mock_erp_purchase_order'
                        id: '45c9209e24984b769de715edc435a067'
                    }
                    'mock-po-2003': {
                        table: 'x_imap_mock_erp_purchase_order'
                        id: 'c6d2cc2e4f5a489b839e3fc27080dab1'
                    }
                    'mock-po-2004': {
                        table: 'x_imap_mock_erp_purchase_order'
                        id: 'c7562719722b490dbb80a9532a481197'
                    }
                    'mock-supplier-a': {
                        table: 'x_imap_mock_erp_supplier'
                        id: '244043f779374a1b841f04e0bda28315'
                    }
                    'mock-supplier-b': {
                        table: 'x_imap_mock_erp_supplier'
                        id: '5783ab02e72c4d0ba81f5efdcd0ca254'
                    }
                    'mock-supplier-c': {
                        table: 'x_imap_mock_erp_supplier'
                        id: 'bad17ebd7bb14a99b4737ad1e82b61b5'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '7e19c6d1fc50486a981512092ff3215d'
                    }
                    'prop-event-auth-profile': {
                        table: 'sys_properties'
                        id: '8221265946bc40989d1a2a84131468b5'
                    }
                    'rm-exception-event': {
                        table: 'sys_rest_message'
                        id: '715a6bee71724f338e8ab1b2afefd4f6'
                    }
                    'rm-exception-event-accept': {
                        table: 'sys_rest_message_headers'
                        id: 'e79e7c8143d642fdb80d0421e96d7bdf'
                    }
                    'rm-exception-event-ct': {
                        table: 'sys_rest_message_headers'
                        id: 'd9443f669c3f447a8d33bb53b172c899'
                    }
                    'rm-exception-event-var-payload': {
                        table: 'sys_rest_message_fn_parameters'
                        id: 'b029764b5c1b4a78b36fa5f6b0f6b080'
                    }
                    'si-mock-erp-event-sender': {
                        table: 'sys_script_include'
                        id: '343aa8b344bc43828aa1f072bf2f3fa2'
                    }
                    src_server_MockErpEventSender_server_js: {
                        table: 'sys_module'
                        id: '9e81696eb4654075b5a3db93aa2912d5'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '003b057908c3412f92c36d59c6fe1b8f'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'purchase_order'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0121888a50b44345a0b33b6b7eae8f39'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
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
                        id: '02f49e16eb284056ac5b3682c27f76df'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'po_type'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '030857cc941c4521b18487f1c59a26f5'
                        key: {
                            document_key: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '03a99b90df9241e1b89e508811dad4ac'
                        key: {
                            id: '2a3aa7cd0f174b8a9dd40267df6f9678'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '04c29c929997491f853797d205a60ade'
                        key: {
                            document_key: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '04e0657e81a5478fb68887346249fbc8'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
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
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '058c743c97894e6c88dcb6bbf6be101c'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '0819ad9f8d734549ab745731f5c306f2'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '090cc70d344a4f09bae66607c433fa65'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0d146903f5d34fac8881b24212b8c9ef'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'quantity_mismatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0d7dc7e0f500412794327d6032e8a5c6'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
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
                        table: 'sys_choice'
                        id: '0e3da0a95ef54be4b0c0a89168abc0ab'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                            value: 'paid'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '12d4234fe1cc43a29bb0b9cd0719ba7a'
                        key: {
                            document_key: '87fd58bf110f4b2781c207fba87ae6b6'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '157f328554ca4d37b54b8d2878e760ca'
                        key: {
                            document_key: '4038f97697ef43079f817de14780e2c1'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '16fc701542f5447a9e987d4861f0de22'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1c9b56663f694f8a9f24ec9ed9258d9c'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'supplier'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1d8f2d4015f94ba1ae2503ff01d0813e'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1fe228b878a44d39a01842355e90f35b'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '22ceb668a9d642cc9edba31fe72ab27a'
                        key: {
                            sys_ui_form: {
                                id: '4406bb777eda4345b799063becfaee19'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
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
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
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
                        table: 'sys_choice'
                        id: '23a4fc46e1ac488a86fae2bde1b2ce50'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'suspected_duplicate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '240c03fa12474d66b2e03de40229c4f3'
                        key: {
                            document_key: '93af79878f8e46bb9b43cbcb92d7561b'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '261d938027bb4366b24cff714a9fc20c'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'requester'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '26d392cca2334ddd8421df1780e5215c'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'variance_amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            caption: 'Purchase order'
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
                        table: 'sys_choice_set'
                        id: '2d11b2aac84645849b1ad39b1871ee1b'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'po_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2f27e711c2084a6ebda092e94617fe6c'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32e2a97ba09d473f9b4d649958a4a3b7'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '341ec9a01cbf4030abe3b820b5a1b674'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3672f8805d9a49569ad36b60eaf67dad'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'po_type'
                            value: 'services'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '37ddd2a61d7543a5ac3c4eaa96e6c7c7'
                        key: {
                            document_key: '9416b2bc9aa049139dfccbad2b1c973f'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '392b117e14804a8dbde1cc3983af5835'
                        key: {
                            document_key: '93af79878f8e46bb9b43cbcb92d7561b'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '3be8d6b9decb46d9b5ab4aeacaac3565'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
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
                        table: 'sys_choice'
                        id: '3c4f5572ce6d4ef997afe689825e00aa'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'price_mismatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4000809d20d94316b308d0af1573e88c'
                        key: {
                            sys_ui_form: {
                                id: '52fb61b613ba46cfa88707d225fb5c94'
                                key: {
                                    name: 'x_imap_mock_erp_supplier'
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
                                id: '72f28e70317c4473b69e87a36eda8631'
                                key: {
                                    name: 'x_imap_mock_erp_supplier'
                                    caption: 'Supplier'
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
                        table: 'sys_ui_element'
                        id: '43d319f1f24e4459972ec6f6a53377a6'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'purchase_order'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '4406bb777eda4345b799063becfaee19'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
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
                        id: '47050abb273b497e8de012ac6522602f'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'case_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '4bb99452da86415b9f8adbbe61e42f44'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4ed48c7680bf4d35a4eb01a72bf6ce1b'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'supplier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '518a0cabd8b3424280640f6ece36d025'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51d221fcc4434d1786b0869f3280ae6f'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '52fb61b613ba46cfa88707d225fb5c94'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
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
                        id: '53832dbe34894a9ea0a116d57ae959b4'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            element: 'supplier_code'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '57e209c351ec442294d72bc064f493fb'
                        key: {
                            document_key: '77852c87e6964da9a218e963b0a30edb'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '594cc120f72e4278b8e39d5924ef1e07'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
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
                        table: 'sys_variable_value'
                        id: '59536d5abced4049bb4b08bc482168de'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: 'b27b2b29ff6033008d3f5d9ad53bf164'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5aa58b284ad0468dbf62c3ce7d3348e9'
                        key: {
                            document_key: '5853c5c939aa46cd84f9d4a3dff2fdae'
                            variable: '989d9e235324220002c6435723dc3484'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5b218e1e5f6f4188a1f8a2dba6caf52d'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5b56d196e941450aadb7d734f991a72e'
                        key: {
                            document_key: '87fd58bf110f4b2781c207fba87ae6b6'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c0360315c164013aef3c5763206c03a'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5c4a6e2c2b834877b4785f3f336546b5'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'event_status'
                            value: 'sent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5cb0e1ca0afd481c97c13b43a7bb459c'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5d0a9e5420694b5ba4e8fe941ea668ca'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'invoice'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5e662e26460d4d97af81a7f0e1b6aaff'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'requester'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '5e6a1192e8a3483bbecd16b73175c8e9'
                        key: {
                            document_key: '2a3aa7cd0f174b8a9dd40267df6f9678'
                            variable: '6aad5a575360220002c6435723dc34b0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5f55b9efff6246ebba612c2be67b633a'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'supplier'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '60a20939919843d28352d5038408a512'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            caption: 'Invoice'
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
                        table: 'sys_choice'
                        id: '6228f885d3b64d449bd11207cf6325ed'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                            value: 'released'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '632770c5a93743069b82c9dd758e6c48'
                        key: {
                            id: '4038f97697ef43079f817de14780e2c1'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '648e79273c8444129dcca1f7edf9293b'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '67e40a0a370d4434a80979aa4bc14aa0'
                        key: {
                            document_key: '93af79878f8e46bb9b43cbcb92d7561b'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '68e8e0cf7d624665b1fc418695bf156c'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: '8c07aba5ff6033008d3f5d9ad53bf13b'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: '69d2490c992848ce94ef73c6dc49b452'
                        key: {
                            test_suite: 'afd070cb91e4481996f158590451de26'
                            test: '4792cdc2eab34fb1bcbe5fb97a3ce28b'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '72d0f17013d14e668bde6040b9419e20'
                        key: {
                            sys_ui_form: {
                                id: '3be8d6b9decb46d9b5ab4aeacaac3565'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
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
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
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
                        table: 'sys_ui_section'
                        id: '72f28e70317c4473b69e87a36eda8631'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            caption: 'Supplier'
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
                        table: 'sys_ui_element'
                        id: '74206269ff91478f8c23163678a7a192'
                        key: {
                            sys_ui_section: {
                                id: '72f28e70317c4473b69e87a36eda8631'
                                key: {
                                    name: 'x_imap_mock_erp_supplier'
                                    caption: 'Supplier'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'supplier_code'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '75b4fd6400954586a518fd39fbd818fc'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '75d649c309184725b05a44dc83675559'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'missing_goods_receipt'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '769e62c423354312af4a6f5b1b5a5427'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: '1985e0ceff2433008d3f5d9ad53bf1ba'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '780c65bea0244fb6a566f74819b2ad8b'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7867e740f3f940fba0819961811461f9'
                        key: {
                            document_key: '2a3aa7cd0f174b8a9dd40267df6f9678'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79dda7222f2543728937b676ecd124cd'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'event_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7a20b762299748948387b705a421d90e'
                        key: {
                            document_key: '2a3aa7cd0f174b8a9dd40267df6f9678'
                            variable: 'ff6e125353a0220002c6435723dc3442'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a9dfefd6f2449e5bdb9535787177b1b'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'buyer'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7cbee248c27645a080fa675c31fe6dab'
                        key: {
                            document_key: '2a3aa7cd0f174b8a9dd40267df6f9678'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '7f6acf024e5244c48cd3dad69681709c'
                        key: {
                            document_key: '9416b2bc9aa049139dfccbad2b1c973f'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7fd9308bfc384469b7e3ad224622e868'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'amount'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '80accb609c6247cdb2ccb3b27a086a92'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'event_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '80ee4fcc209546cdb0d6a2845a30bf3b'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                            value: 'on_hold'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '84dc9c8ee6f24088a179ebb131addc28'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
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
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: '855215963b4648ac8414ed6959f23207'
                        key: {
                            id: '77852c87e6964da9a218e963b0a30edb'
                            table: 'var__m_atf_input_variable_14872288df60220062fe6c7a4df26319'
                            field: 'field_values'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '8885aaef44474688a9fc6c17d11639e7'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'event_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8a905de74a2a4397aa7591be3b4531e5'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'variance_amount'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8e22a209154e4dc095ea353ecb0cafa8'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '906236f32e4b4079bbf36488d101d9c9'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91bfd75fb58b4105813188582c569f2e'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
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
                        table: 'sys_ui_form'
                        id: '92c95522810640e590d81827b99d3733'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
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
                        id: '963c3e351d104a5fba8b098009a61a0d'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '999d0bccddf4469c9dbfea5d121e2f61'
                        key: {
                            document_key: '77852c87e6964da9a218e963b0a30edb'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a010e2898f54508b7d256a10fb3ec4f'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: '9a25626bd1274a1fa70a99896b2d384a'
                        key: {
                            document_key: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a4a06cae67c469abc6878cff9eb276a'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'amount'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9a94036451234569b5d3b3cac66fdb63'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9a9ceae712df4440ab75ac4c7eadfaa9'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'blocked_supplier'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9bbd3d4c6bd347b98dac6bf5d0a2f24a'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'po_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '9fef89500b3f4f8ca5aabfed531237eb'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a020a8b712c34aa69b3df61f68155d44'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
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
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a1e98d16eacc40f192e12bf6bd9bc642'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a4196026146849f18147707bb5d1bdbc'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a72ec2a2ffb54234850205ed0607407d'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'a79da981c9f84aaa93b6ce6a65c24ec7'
                        key: {
                            document_key: '5853c5c939aa46cd84f9d4a3dff2fdae'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a838378f07144339bfaf03c3bcb855b3'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'event_status'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'aa7dd4d1099b4bb283063f39aeb9487b'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'adc933172754442c822e7e50a0fa2312'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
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
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'b0be123441154e79ae795c8697197016'
                        key: {
                            name: 'x_imap_mock_erp.admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b1ab8b36c3584a1b936462aa2213a153'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'purchase_order'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'b3994fe6791140f6bb4db5b882a3f170'
                        key: {
                            id: '5853c5c939aa46cd84f9d4a3dff2fdae'
                            table: 'var__m_atf_input_variable_41de4a935332120028bc29cac2dc349a'
                            field: 'script'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4702f2bb5494d34988ea8b9c78e20c0'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'b594b5cc65bc473a848324b93382f30e'
                        key: {
                            document_key: '9416b2bc9aa049139dfccbad2b1c973f'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b757e636aa4b42038b203a0ea351dc8f'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'buyer'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b93154645358413c982e0d0298da51ed'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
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
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ba72da5b9ab84dd2ad98180c3086d1e0'
                        key: {
                            document_key: '77852c87e6964da9a218e963b0a30edb'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bae5ccdc78e84edf8cda8be8d34f98d6'
                        key: {
                            document_key: '77852c87e6964da9a218e963b0a30edb'
                            variable: 'dd54cf535320220002c6435723dc34fd'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'baf86df841a54d7d955d1f41eff6ec64'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                            element: 'supplier_code'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bb77764efa464ea5bc5ad0533566a14c'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'event_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'bcab3484234448de8398e8e38d0605c9'
                        key: {
                            sys_ui_section: {
                                id: '60a20939919843d28352d5038408a512'
                                key: {
                                    name: 'x_imap_mock_erp_invoice'
                                    caption: 'Invoice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bd94e59dec814cf9be201f75c26c084d'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'case_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bddc1d26f91040d6a3e072e7a005b589'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'po_type'
                            value: 'goods'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'bf44679465d6434784afb98112798293'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c232dc8aea574de1b44f6dd6db8fc962'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'requester'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c2dc442c6ba34c71a9dd9f3033708254'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'tax_code_mismatch'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c34aefa072a74465bc2dfb4512fe99a1'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'invoice'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'c63d2dfd590441c4abe1d9291ee147f8'
                        key: {
                            document_key: '4038f97697ef43079f817de14780e2c1'
                            variable: '42f2564b73031300440211d8faf6a777'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7a3b37ec60a4231ae72d80e6bf78fd9'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'cb99f4e60d254dc4b3e5b75889131fee'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'cd9e4c7aaa5c42c499d37b2e4674c49c'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: 'ff06ab840f20101091d0f00c97767e6d'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd06a1aa1b20a46d0837bbb42b47cfccf'
                        key: {
                            sys_ui_section: {
                                id: '72f28e70317c4473b69e87a36eda8631'
                                key: {
                                    name: 'x_imap_mock_erp_supplier'
                                    caption: 'Supplier'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd23333b89a464cd098d5b4049e71642a'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd4c93d43868d43be8e059bf6d89b13cc'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'invoice'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd4de10d69aa749c19b78bce6c2d1e036'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            value: 'missing_purchase_order'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'd537fbe97ba9445a99df2a404197153f'
                        key: {
                            document_key: '87fd58bf110f4b2781c207fba87ae6b6'
                            variable: '90144b535320220002c6435723dc3488'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd776c03bce9246bca76014561f8718bd'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'event_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd95bfa146e374e139125970a6c8bba30'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'da0ae3368c5440f2b0060f13483f4ee5'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: '98c44875ffa033008d3f5d9ad53bf1fa'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'dab15778407e4fb284bfef43b725ae76'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dc0f1b8ad2534545b4cd841c2757e4ea'
                        key: {
                            document_key: '93af79878f8e46bb9b43cbcb92d7561b'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'dd8e1d4f309f420e8796eceb94f44cdb'
                        key: {
                            document_key: '87fd58bf110f4b2781c207fba87ae6b6'
                            variable: '9024a37f671003007ba405225685efe5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e377b7734ecb4eb78f2dba862b487227'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'case_number'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'e64c4e7fa81c48be860a760d376477a1'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6c5ebe6631a4d56a5484873dc20dc4d'
                        key: {
                            sys_ui_section: {
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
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
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'e752df175728456fbffc2d3ae0298a0c'
                        key: {
                            document_key: '11c418c738e14796a373676417e09c73'
                            variable: '1778a7480f20101091d0f00c97767e03'
                        }
                    },
                    {
                        table: 'sys_atf_test_suite_test'
                        id: 'ea8e596364024986a12fd0c79508eb71'
                        key: {
                            test_suite: 'afd070cb91e4481996f158590451de26'
                            test: '590159dbe203422daf219371b1518ff0'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ebe8f1cffc454a0aa9e7ddd3864f3c23'
                        key: {
                            document_key: '2a3aa7cd0f174b8a9dd40267df6f9678'
                            variable: 'cbddfa135320220002c6435723dc3415'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec0b4da510b14528ad2a432938e0bf58'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'supplier'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec567b1a5339434c997b4dd066355637'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'buyer'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'ed16b812202d418cb2761c360b6167a0'
                        key: {
                            document_key: '070a38c454f94984b710116d653fce1e'
                            variable: '6f69fc4aff6433008d3f5d9ad53bf18c'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ed64502211a244dba66d407043e86797'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            caption: 'Match exception'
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
                        table: 'sys_ui_element'
                        id: 'edd851d392684b68825b9c575a5925f6'
                        key: {
                            sys_ui_section: {
                                id: 'ed64502211a244dba66d407043e86797'
                                key: {
                                    name: 'x_imap_mock_erp_match_exception'
                                    caption: 'Match exception'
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
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edecf142335a45d29fe8fa74c84a12ff'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'ee48cead67114f7ba3a84e844e5b4b4e'
                        key: {
                            rest_message: '715a6bee71724f338e8ab1b2afefd4f6'
                            function_name: 'post'
                        }
                    },
                    {
                        table: 'sys_element_mapping'
                        id: 'f06b6f8b021949c491bef59660426bdd'
                        key: {
                            id: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                            table: 'var__m_atf_input_variable_1f39a288df60220062fe6c7a4df2639d'
                            field: 'record_id'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f28cd9feb7d34643843cb01b1cf707af'
                        key: {
                            name: 'x_imap_mock_erp_invoice'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'f4df73442b9c44d894198072cb94a24f'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'f6c4581422b64e71914b72e7c5dc4f61'
                        key: {
                            document_key: '9416b2bc9aa049139dfccbad2b1c973f'
                            variable: 'e6e3c7535320220002c6435723dc3496'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f6e69663504f4a318b3e80e5489f9d78'
                        key: {
                            name: 'x_imap_mock_erp_supplier'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'f722f140460b4ee99e26ce06098764c8'
                        key: {
                            sys_ui_form: {
                                id: '92c95522810640e590d81827b99d3733'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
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
                                id: '275d1f9fc8a64bfa94e01d5c05b382b0'
                                key: {
                                    name: 'x_imap_mock_erp_purchase_order'
                                    caption: 'Purchase order'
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
                        table: 'sys_variable_value'
                        id: 'f77a560069af4cf399b070ee5aeb510e'
                        key: {
                            document_key: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                            variable: '52ed1e5b5360220002c6435723dc3421'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f8721d2bd9f24d01937c188b3ee531d1'
                        key: {
                            name: 'x_imap_mock_erp_match_exception'
                            element: 'exception_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fce08f4a739c4efa864defa4d2c46a14'
                        key: {
                            name: 'x_imap_mock_erp_purchase_order'
                            element: 'po_type'
                        }
                    },
                    {
                        table: 'sys_variable_value'
                        id: 'fe7f4a6a13d445608e5a0ed228d78697'
                        key: {
                            document_key: 'b557cff1f88e4f338cc2e0f0ee707ab9'
                            variable: '67400008676003007ba405225685efa4'
                        }
                    },
                ]
            }
        }
    }
}
