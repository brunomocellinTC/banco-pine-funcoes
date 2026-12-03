// Seletores da home identificados no projeto.
export const CadastroPropostaObjects = {
  // Page - Proposta
  liSelector: 'li',
  dropdownProposta: 'a.dropdown-toggle[data-toggle="dropdown"][data-submenu]',
  dropdownTextProposta: 'Proposta',
  dropdownElCadastrarProposta: '#WFP2009ATI_MPCDPROP',

  // Page - Cadastro de proposta
  dropdownProduto: '#ctl00_Cph_jnlPrincipal_jnl1_CBPROD_CAMPO',
  produtoCapitalGiro: '50 - CAPITAL GIRO',
  valueProdutoCapitalGiro: '50',

  // Page - Dados Basicos da proposta
  codigoCliente: '#ctl00_Cph_jnlPrincipal_jnl1_ucCliente_ucCodDescrCliente_txtCodigo_L_BB',
  pesquisaClienteFrame: '#ctl00_Cph_jnlPrincipal_jnl1_ucCliente_ucCodDescrCliente_popPesquisar_frameAjuda',
  codigoCliente51: '#ctl00_Cph_GR_Resolt_ctl04_lnkCodigo',
  valorDaOperacao: '#ctl00_Cph_jnlPrincipal_jnl1_TBVlr1_CAMPO',
  textValorDaOperacao : '1000000',

  // Page - Condicoes da Operacao
  dropdownPorteDaEmpresa: '#ctl00_Cph_jnlPrincipal_DadosEmpresa_UcDadosEmpresa_cbbPorteEmpresa_CAMPO',
  optionMedia: 'Média',
  dropdownTipoDeCalculo: '#ctl00_Cph_jnlPrincipal_jnl1_CBTipoCalculo_CAMPO',
  optionTipoDeCalculo: '51 - Principais iguais jrs s/parcela',
  valueTipoDeCalculo: '51',
  qtdParcelas: '#ctl00_Cph_jnlPrincipal_jnl1_TBQtdParc_CAMPO',
  textQtdParcelas: '12',
  prazo1Vencimento: '#ctl00_Cph_jnlPrincipal_jnl1_TBPrz1Vcto_CAMPO',
  textPrazo1Vencimento: '33',
  dropdownIndexMoeda: '#ctl00_Cph_jnlPrincipal_jnl2_ucCondOperInd_cbIndexador_CAMPO',
  optionIndexMoeda: '01 - PREF',
  taxaAaPercent: '#ctl00_Cph_jnlPrincipal_jnl3_TBTxJrClAA_CAMPO',
  textTaxaAaPercent: '13',
  btnFluxoDeParcelas: '#ctl00_Cph_jnlPrincipal_jnl4_BTFluxoParcelas',
  textAlertAtualizarFluxoParcelas: 'Atualize o fluxo de parcelas.',
  // Page - Fluxo de Parcelas
  btnValidarFluxoDeParcelas: '#ctl00_Cph_jnlPrincipal_jnl1_btnValidarFluxo',
  // Page - Número da Operação
  getTextNumeroProposta: '#ctl00_ctl00_Cph_CabecPropAti_lblCodProp',
  numeroDaOperação: '#ctl00_ctl00_Cph_cpE_jnlPrincipal_jnl1_txtNumOper_CAMPO',
  // Page - Forma de Recebimento das Parcelas
  // Page - Cadastro de Eventos
  // Page - Liberação de Crédito
  dropdownCodBancoAgenciaConta: '#ctl00_Cph_jnlPrincipal_jnl1_CBAgenciaConta_CAMPO',
  optionCodBancoAgenciaConta: '643 - 00019 - 0009000137',
  btnIncluirConta: '#ctl00_Cph_jnlPrincipal_jnl1_btnIncluir',
  tabelaLiberacao: '#ctl00_Cph_jnlPrincipal_jnl1_gdLiberacao',
  elNomeBanco: '#ctl00_Cph_jnlPrincipal_jnl1_TBDescBanco_CAMPO',
  // Page - Análise de Crédito
  textAlertDataFutura: '3 - Proposta com data base futura.',
  // /Consulta Proposta - Page - Aprovacao/Consutla de Proposta
  dropdownTextEsteira: 'Esteira ',
  dropdownElAprovacaoConsultaProposta: '#WFP2009ATI_MPCNPROP',
  // Page - Aprovacao / Consulta de Proposta
  btnLocalizar: '#ctl00_Cph_jnlPrincipal_jnl1_bbLoc',
  btnAtualizarConsultaProposta: '#ctl00_Cph_jnlPrincipal_jnl1_ucAtuaVolt_btnMultiUsoOk',
  btnVoltarConsultaProposta: '#ctl00_Cph_jnlPrincipal_jnl1_ucAtuaVolt_btnVoltar',
  // Page - Localizar
  checkNumeroProspota: '#ctl00_Cph_jnlPrincipal_jnl1_rblTipoPesq_0',
  inputProcurarPor: '#ctl00_Cph_jnlPrincipal_jnl1_txtPesq_CAMPO',
  textNumeroProposta: '78',
  btnPesquisar: '#ctl00_Cph_jnlPrincipal_jnl1_bbPesq',
  idNumeroProspota: '#ctl00_Cph_jnlPrincipal_jnl1_grResultado_ctl02_ctl00',
  btnVoltarLocalizarProposta: '#ctl00_Cph_jnlPrincipal_jnl1_bbVoltar',
  // Page - Aprovacao / Consulta de Proposta
  elSituacaoProposta: '#ctl00_Cph_jnlPrincipal_jnl1_grConsulta_ctl02_ctl00',
  situacaProposta: [
    'Liberado',
    'Andamento',
    'Integrado',
  ]
} as const;
