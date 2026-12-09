// Seletores da home identificados no projeto.
export const ConsultaBaixaAutomaticaObjects = {
  // Page - Duplo Contrle
  inputData: '#ctl00_Cph_jn0_jn1_txtDtInicia_CAMPO',
  pathConsulta: '/MenuWeb/Esteira/AprovacaoConsulta/UI.CN.Prop.aspx',
  pathFiltro: '/MenuWeb/Esteira/AprovacaoConsulta/UI.CN.Opcoes.aspx',

  // Page
  textDropdownEsteira: 'Esteira',
  dropdownApovacao: '#WFDUPL_DCCNPROP',

  // Page - Aprovacao / Consulta
  dropdownCategoria: '#ctl00_Cph_jnlPrincipal_jnlAprCons_UcSelRoteiro1_ddlCategoria_CAMPO',
  optionCategoria: 'Lançamento',
  valueCategoria: '102',
  dropdownRoteiro: '#ctl00_Cph_jnlPrincipal_jnlAprCons_UcSelRoteiro1_ddlRoteiro_CAMPO',
  optionRoteiro: 'Baixa de Parcelas DC',
  valueRoteiro: '13_1',
  dropdownFiltro: '#ctl00_Cph_jnlPrincipal_jnlAprCons_cboFiltro_CAMPO',

  btnFiltro: '#bbFiltro_txt',
  btnLocalizar: '#bbLoc_txt',
  btnExportar: '#bbExportar_txt',
  btnAtualizar: '#bbAtual_txt',
  btnVoltar: '#bbVoltar_txt',
  resultados: '#ctl00_Cph_jnlPrincipal_jnlAprCons_divGrid',

  // Page - Opcoes de Consulta
  checkAndamento: '#ctl00_Cph_ckAndamento',
  checksPropostas: ['#ctl00_Cph_ckAndamento', '#ctl00_Cph_ckAprovado', '#ctl00_Cph_ckLiberado',
    '#ctl00_Cph_ckPendente', '#ctl00_Cph_ckIntegrado', '#ctl00_Cph_ckReprovado', '#ctl00_Cph_ckCancelado'],
  inputDataInicial: '#ctl00_Cph_DTINICIAL_CAMPO',
  textDataInicial: '',
  inputDataFinal: '#ctl00_Cph_DTFINAL_CAMPO',
  textDataFinal: '',
  dropdownFases: '#ctl00_Cph_dlFases_LsOrigem',
  fasesSelecionadas: '#ctl00_Cph_dlFases_lsDestino',
  optionFases: 'Fase 1',
  btnAdicionarFase: '#ctl00_Cph_dlFases_btnMoverParaDestino',

  btnConfirmar: '#bbConfirm_txt',
  btGravarFiltro: '#bbGravarFiltro_txt',


} as const;
