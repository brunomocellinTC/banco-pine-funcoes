// Seletores da home identificados no projeto.
export const ConsultaBaixaDeParcelaObjects = {
  // Page - Proposta
  dropdowBackoffice: '#ValorSelecionado',
  optionBackoffice: 'Corporate Ativo',
  textDropdownLancamento: 'Lançamentos ',
  optionBaixaDeProposta: '#WFMTATIDC_MBBXAPREME',

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  dropdownTipoDeBaixa: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_CBTpBaixa_CAMPO',
  optionsTipoDeBaixaArray: [
    'Baixa Normal',
    'Baixa com Desconto SEM Diferença',
    'Baixa com Desconto COM Diferença',
    'Baixa Antecipada com Desconto de Rap',
  ],
  elCodigoFinanceiro: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_tbCodFinanc_L_BB',

  // Modal - Pesquisar Codigo Financeiro
  codFinanceiro001: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  elNumeroOperacao: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_tbNrOper_L_BB',

  // Modal - Pesquisar Numero da Operacao
  checkNumeroProposta: '#ctl00_cph_RB_tppesq_3',
  inputNumeroPoposta: '#ctl00_cph_E_TXTPESC_CAMPO',
  clicarNumeroProposta: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',

  // Page - Baixa de Parcelas - Backoffice: Corporate Ative
  inputParcela: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_tbParc_CAMPO',
  textInputParcela: [
    '001',
    '002',
    '003',
    '004',
  ],
  inputDataLiquidacao: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_tbDtLiquid_CAMPO',
  elRecebimento: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_tbLocReceb_L_BB',

  // Modal - Pesquisar Recebimento
  inputRecebimentoNumero: '#ctl00_cph_E_TXTPESC_CAMPO',
  recebimentoNumero: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',
  textRecebimentoNumero: '00001',
  recebimentoNumero00001: '#ctl00_cph_GR_Resolt_ctl02_lnkCodigo',

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  inputValorPago: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_tbVlrPago_CAMPO',
  textValorPago: '40000',
  alertTextCalcularBaixaParcela: 'O conteúdo do campo Vlr.Pago: é de preenchimento obrigatório.',
  elValorPagoComparar: '#ctl00_Cph_jnlPrincipal_jnlPanel_UcBxaParc_lbPrincPago',
  alertTextBaixaParcelaSucesso: 'Agendamento de Baixa concluído com Sucesso!',

  // Page - Consulta de Baixa de Parcelas
  textDropdownConsultas: 'Consultas',
  textDropdownConsultaDeCobrancas: 'Consulta de Cobrança',
  dropdownTipoPesquisa: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_cbTipoConsulta_CAMPO',
  optionTextTipoNumeroOperacao: 'Número de Operação',
  inputConteudo: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_txtConteudo_CAMPO',
  dropdownModulo: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_UcBackoffice1_CBBackOff_CAMPO',
  optionsModulo: [
    'Todos',
    '009 - Corporate Ativo',
    '015 - Repasse BNDES Ativo',
    '016 - Repasse BNDES Passivo',
    '017 - Repasse ME Ativo',
    '018 - Repasse ME Passivo',
    '038 - Funcafé Ativo',
  ],
  dropdownPesquisaDeContratos: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_cbConsultaLiquida_CAMPO',
  optionsPesquisaDeContratos: [
    'Abertos',
    'Liquidados',
    'Todos',
  ],
  btnPesquisar: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_btnBuscar_dvImg',
  tabelaOperacoes: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_CPHConteudo_jnlPrincipal_jnlPesquisa_dgOperacoes',
  idPesquisaConsultaCobranca: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_CPHConteudo_jnlPrincipal_jnlPesquisa_dgOperacoes_ctl03_lnkbtnNrOper',
  elParcelasSideBar: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_UcMenu1_menuTreeViewn3',
  // Page - Consulta de Cobrança - Parcelas
  tabelaParcelas: '#ctl00_ctl00_Cph_jnlPrincipal_jnlConsulta_CPHConteudo_jnlPrinc_jnl2_UcParcelas_gvParcelas',
  colunaParcela: 'td:nth-child(1)',
  colunaControle: 'td:nth-child(2)',
  colunaTipo: 'td:nth-child(3)',
  colunaMovimento: 'td:nth-child(8)',
  textControleParcela: '01',
  // Desative após capturar os estados reais de Tipo e Movimento de cada baixa.
  bypassarValidacaoTipoMovimento: true,
  textTipoParcela: '<PREENCHER_TIPO_PARCELA>',
  textTipoParcelaPorBaixa: [
    '<PREENCHER_TRECHO_TIPO_BAIXA_NORMAL>',
    '<PREENCHER_TRECHO_TIPO_DESCONTO_SEM_DIFERENCA>',
    '<PREENCHER_TRECHO_TIPO_DESCONTO_COM_DIFERENCA>',
    '<PREENCHER_TRECHO_TIPO_DESCONTO_RAP>',
  ],
  textMovimentoParcela: '<PREENCHER_MOVIMENTO_PARCELA>',
} as const;
