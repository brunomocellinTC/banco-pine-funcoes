import { type Page } from '@playwright/test';
import { ConsultaPropostaObjects } from './ConsultaPropostaObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects.js';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment.js';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions.js';

export class CadastroPropostaActions {
  private numeroDaOperacao = '';
  constructor(private readonly page: Page) { }


  // Page - Proposta
  async clicarEsteiraDropdown() {
    await this.page.locator(ConsultaPropostaObjects.dropdownProposta).filter({ hasText: ConsultaPropostaObjects.dropdownTextEsteira.trim() }).hover();
  }
  async clicarAprovacaoConsultaProposta() {
    await click(this.page, ConsultaPropostaObjects.dropdownElAprovacaoConsultaProposta);
  }
  // Page - Aprovacao / Consulta de Proposta
  async clicarBtnLocalizar() {
    await click(this.page, ConsultaPropostaObjects.btnLocalizar);
  }
  async clicarBtnAtualizar() {
    await click(this.page, ConsultaPropostaObjects.btnAtualizarConsultaProposta);
  }
  async clicarBtnVoltar() {
    await click(this.page, ConsultaPropostaObjects.btnVoltarConsultaProposta);
  }
  // Page - Localizar
  async clicarCheckNumeroProposta() {
    await click(this.page, ConsultaPropostaObjects.checkNumeroProspota);
  }
  async preencherNumeroDaProposta(numeroDaProposta: string = ConsultaPropostaObjects.textNumeroProposta) {
    await fill(this.page, ConsultaPropostaObjects.inputProcurarPor, numeroDaProposta)
  }
  async clicarBtnPesquisar() {
    await click(this.page, ConsultaPropostaObjects.btnPesquisar);
  }
  async clicarIdNumeroProposta() {
    await click(this.page, ConsultaPropostaObjects.idNumeroProspota);
  }
  async voltarBtnLocalizarProposta() {
    await click(this.page, ConsultaPropostaObjects.btnVoltarLocalizarProposta);
  }
  // Page - Aprovacao / Consulta de Proposta
  async consultaSituacaoProposta() {
    let situacaoProposta = await getLocator(this.page, ConsultaPropostaObjects.elSituacaoProposta)
      .innerText()
    situacaoProposta = situacaoProposta.trim();
    return situacaoProposta;
  }
}