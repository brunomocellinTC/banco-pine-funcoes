// Seletores da home identificados no projeto.
export const BaixaAutomaticaObjects = {
  // Page - Proposta
  dropdowBackoffice: '#ValorSelecionado',
  optionBackoffice: 'Corporate Ativo',
  textDropdownLancamento: 'Lançamentos ',
  optionBaixaAutomatica: '#WFMTATIDC_MBBXPARCAU',

  // Page - Baixa de Parcelas Automática
  inputDataInicial: '#ctl00_Cph_jnlPrincipal_jnlBaixaDeParcelas_txtDataInicial_CAMPO',
  textDataInicial: '',
  inputDataFinal: '#ctl00_Cph_jnlPrincipal_jnlBaixaDeParcelas_txtDataFinal_CAMPO',
  textDataFinal: '',
  inputDataLancamento: '#ctl00_Cph_jnlPrincipal_jnlBaixaDeParcelas_txtDataDeLancamento_CAMPO',
  textDataLancamento: '',
  dropdownTipoDeOrigem: '#ctl00_Cph_jnlPrincipal_jnlBaixaDeParcelas_cbTipoDeOrigem_CAMPO',
  optionText1Agenda: '1 - Agencia',
  elAgencia: '#ctl00_Cph_jnlPrincipal_jnlBaixaDeParcelas_txtCodigoDaOrigem_L_BB',

  // Modal - Pesquisa Agencia
  checkCodigo: '#ctl00_cph_RB_tppesq_0',
  inputCodigo: '#ctl00_cph_E_TXTPESC_CAMPO',
  textCodigoOrigem: '000019',
  idCodigoOrigem000019: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  btnBuscarParcelas: '#btnBuscarParcelas_txt',
  checkParcelaABaixar: '#ctl00_Cph_jnlPrincipal_jnlParcelas_grdParcelas_ctl02_chbItem',
  elHistoricoFinanceiroCodigo: '#ctl00_Cph_jnlPrincipal_jnlPagamento_txtCodigoDoHistoricoFinanceiro_L_BB',

  // Modal - Pesquisa
  textCodigoHistoricoFinanceiro: '316',
  idCodigoHistoricoFinanceiro: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  elCodigoLocalRecebimento: '#ctl00_Cph_jnlPrincipal_jnlPagamento_txtCodigoDoLocalDeRecebimento_CAMPO',

  // Modal - Pesquisa
  textCodigoLocalRecebimento: '00001',
  idCodigoLocalRecebimento: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',

  alertTextConfirmarBaixaAutomaticaParcelas: 'Agendamento de baixa concluído com sucesso.',

} as const;
