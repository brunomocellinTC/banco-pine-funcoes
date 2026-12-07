// Seletores da home identificados no projeto.
export const CargaBacenObjects = {
  // Page - Web Bacen IFRS
  dropdownTextProcessamento: 'Processamento',
  dropdownTextCargaBacen: 'Carga do Bacen ',
  dropdownTextProcessar: 'Processar',
  elProcessarCargaBacen: 'a[href="/Processamento/CargaBacen"]',

  // Page - Carga Bacen
  inputDataReferencia: '#DataRef',
  checkOpcaoCargaMensal: '#rbMensal',
  btnConfirmar: '#btnConfirmar',
  btnVoltar: '#btnVoltar',
  btnCancelar: '#btnCancelar',
  elStatusProcessamento: '<PREENCHER_SELETOR_STATUS_CARGA_BACEN>',
  elConfirmacaoRequisicao: '<PREENCHER_SELETOR_MODAL_REQUISICAO_CARGA_BACEN>',
  btnOkRequisicao: '<PREENCHER_SELETOR_OK_REQUISICAO_CARGA_BACEN>',
  checkSistemasSelecionados: 'input[type="checkbox"][name="SistemasSelecionados"]',
  
} as const;
