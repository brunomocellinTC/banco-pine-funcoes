// Seletores do menu identificados no Web Corporate Contabil IFRS.
export const AberturaContabilObjects = {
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
  elDropdownAberturaContabil: '#WFCNTCORP_MTABCONT_I',
  pathAberturaContabil: '/Fechamento/AberturaContabil',

  // Page - Abertura Contabil: rótulo descrito no BDD-WCC-IFRS-003.
  labelDataAberturaContabil: /^Abertura do dia\s*:?\s*$/i,
  textBtnVoltar: 'Voltar',
  textBtnConfirmar: 'Confirmar',
} as const;
