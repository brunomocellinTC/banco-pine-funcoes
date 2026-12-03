// Seletores da home identificados no projeto.
export const ConsultaPropostaObjects = {
  // Page - Proposta
  liSelector: 'li',
  dropdownProposta: 'a.dropdown-toggle[data-toggle="dropdown"][data-submenu]',
  dropdownTextProposta: 'Proposta',
  dropdownElCadastrarProposta: '#WFP2009ATI_MPCDPROP',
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
