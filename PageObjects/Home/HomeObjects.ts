// Seletores da home identificados no projeto.
export const HomeObjects = {
  usuario: '#ctl00_L_Usuario',
  linkProposta: '#ctl00_ContentPlaceHolder1_DataListMenu_ctl00_LinkButton2',
  linkTabelasCorporativas: '#ctl00_ContentPlaceHolder1_DataListMenu_ctl04_LinkButton2',
  linkWebCorporateContabilIFRS: '#ctl00_ContentPlaceHolder1_DataListMenu_ctl09_LinkButton2',
  linkBackoffice: '#ctl00_ContentPlaceHolder1_DataListMenu_ctl03_LinkButton2',
  linkWebBacenIFRS: '#ctl00_ContentPlaceHolder1_DataListMenu_ctl10_LinkButton2',
  linkDuploControle: '#ctl00_ContentPlaceHolder1_DataListMenu_ctl06_LinkButton2',
  // Identifica cada módulo; select#ValorSelecionado sozinho também existe em outras telas.
  modulosProntos: {
    tabelas: 'select#ValorSelecionado:has(option:text-is("Tabelas WEB"))',
    backoffice: 'a[role="button"]:text-is("Lançamentos")',
    contabil: 'a[role="button"]:text-is("Fechamento")',
    bacen: 'a[role="button"]:text-is("Processamento")',
    duploControle: '#ctl00_Cph_jn0_jn1_txtDtInicia_CAMPO, li:has(#WFDUPL_DCCNPROP) > a[role="button"]:text-is("Esteira")',
    proposta: 'a[role="button"]:text-is("Proposta")',
  },
} as const;
