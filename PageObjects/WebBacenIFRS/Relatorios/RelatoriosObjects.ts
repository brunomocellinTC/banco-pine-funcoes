// Seletores da home identificados no projeto.
export const RelatoriosObjects = {
  // Page - Web Bacen IFRS
  dropdownTextIntegracoes: 'Integrações',
  dropdownTextGerarInformacao: 'Gerar Informação',

  // Relatorio 3040
  dropdownText3040: 'Geração de Informações de Risco - 3040 ',
  inputDataReferencia: '#DataReferencia',
  inputCodigoProduto: '#CodigoProduto',
  inputCodigoEmpresa: '#CodigoEmpresa',
  elGerarInformacao: {
    '3040': 'a[href="/Integracao/GeracaoDoc3040/GeracaoDoc"]',
    '3044': 'a[href="/Integracao/GeracaoDoc3044/GeracaoDoc"]',
    '3050': 'a[href="/Integracao/GeracaoDoc3050/GeracaoDoc"]',
  },
  textCodigoProduto: '000',
  elPesquisarEmpresa: '#CodigoEmpresa_lnkPop',

  // Relatorio 3044
  dropdownText3044: 'Geração do Documento 3044 ',
  inputDataFinal: '#DataFinal',
  inputDataInicial: '#DataInicial',
  textDataFinal: '',

  // Relatorio 3050
  dropdownText3050: 'Geração do Documento 3050 - Estatísticas Agregadas de Crédito e Arrendamento ',
  inputInicioReferencia: '#DtInicioReferencia',
  inputFimReferencia: '#DtFimReferencia',



  // Modal - Pesquisar Empresa
  btnPesquisar: '#btnPesquisar',
  framePesquisa: '#framePopUp:visible',
  tabelaPesquisa: 'table.jtable:visible',
  textIdEmpresa: '001',
  btnCancelar: '#btnCancelar',
  btnFechar: '#btnFechar',

  // Relatorio 3040
  elPesquisaProduto: '#CodigoProduto_lnkPop',

  // Modal - Pesquisar Produto
  textIdProduto: '009',

  // Relatorio 3040
  btnExportarLog: '#btnExportarLog',
  btnConfirmar: '#btnConfirmar',
  elStatusProcessamento: '<PREENCHER_SELETOR_STATUS_RELATORIOS>',
  btnVoltar: '#btnVoltar',



} as const;
