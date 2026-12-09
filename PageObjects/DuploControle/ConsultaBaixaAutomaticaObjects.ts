// Seletores da home identificados no projeto.
export const ConsultaBaixaAutomaticaObjects = {
  // Page - Duplo Contrle
  inputData: '#ctl00_Cph_jn0_jn1_txtDtInicia_CAMPO',

  // Page
  textDropdownEsteira: 'Esteira',
  dropdownApovacao: '#WFDUPL_DCCNPROP',

  // Page - Aprovacao / Consulta
  dropdownCategoria: '#ctl00_Cph_jnlPrincipal_jnlAprCons_UcSelRoteiro1_ddlCategoria_CAMPO',
  optionCategoria: 'Lançamento',
  dropdownRoteiro: '#ctl00_Cph_jnlPrincipal_jnlAprCons_UcSelRoteiro1_ddlRoteiro_CAMPO',
  optionRoteiro: 'Baixa de Parcelas DC',
  dropdownFiltro: '#ctl00_Cph_jnlPrincipal_jnlAprCons_cboFiltro_CAMPO',

  btnFiltro: '#bbFiltro_txt',
  btnLocalizar: '#bbLoc_txt',
  btnExportar: '#bbExportar_txt',
  btnAtualizar: '#bbAtual_txt',
  btnVoltar: '#bbVoltar_txt',

  // Page - Opcoes de Consulta
  checkAndamento: '#ctl00_Cph_ckAndamento',
  inputDataInicial: '#ctl00_Cph_DTINICIAL_CAMPO',
  textDataInicial: '',
  inputDataFinal: '#ctl00_Cph_DTINICIAL_CAMPO',
  textDataFinal: '',
  dropdownFases: '#ctl00_Cph_dlFases_LsOrigem',
  optionFases: 'Fase 1',
  btnAdicionarFase: '#ctl00_Cph_dlFases_btnMoverParaDestino',

  btnConfirmar: '#bbConfirm_txt',
  btGravarFiltro: '#bbGravarFiltro_txt',


} as const;
