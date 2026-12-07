// Seletores da home identificados no projeto.
export const FechamentoObjects = {
  // Page - Web Corporate Contabil IFRS
  dropdownBackofficeAtivo: '#ValorSelecionado',
  optionsBackofficeAtivo: [
    'Corporate Ativo',
    'Funcafé Ativo',
    'Repasse ME Ativo',
    'Repasse ME Passivo',
    'Repasse BNDES Ativo',
    'Repasse BNDES Passivo',
  ],
  textDropdownFechamento: 'Fechamento',
  elDropdownFechamentoContabil: '#WFCNTCORP_MTFECONT_I',
  elDataUltimoFechamento: '#dtUltFechamento',
  inputDataFechametno: '#dtFechamento',
  btnConfirmar: '#btnConfirmar',
  btnVoltar: '#btnVoltar',
  elStatusProcessamento: '<PREENCHER_SELETOR_STATUS_FECHAMENTO>',
  textDataFechamneto: '' ,
  btnBaixarArquivo: '#btnBaixaArquivo',
} as const;
