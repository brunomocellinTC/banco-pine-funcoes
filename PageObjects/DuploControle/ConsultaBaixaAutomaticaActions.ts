import { type Page } from '@playwright/test';
import { ConsultaBaixaAutomaticaObjects } from './ConsultaBaixaAutomaticaObjects';
import { ButtonsObjects } from '../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, getScope, readText } from '../../Scripts/actions';
import { normalizarData } from '../../Scripts/dates';


export class ConsultaBaixaAutomaticaActions {

  constructor(private readonly page: Page) { }

  // Page - Duplo Controle
  async prepararInicializacaoDiaria(data: string) {
    const campo = this.page.locator(ConsultaBaixaAutomaticaObjects.inputData);
    // A sessão pode abrir diretamente no menu quando já foi inicializada.
    await campo.or(this.page.getByRole('button', { name: ConsultaBaixaAutomaticaObjects.textDropdownEsteira, exact: true })).first().waitFor();
    if (await campo.isVisible()) {
      await fillDate(this.page, campo, data);
      await this.confirmarBtnInicializacaoDiaria();
    }
  }
  async confirmarBtnInicializacaoDiaria() {
    await click(this.page, ButtonsObjects.btnConfirmar)
  }

  // Page
  async escolherDropdownEsteira() {
    await this.page.getByRole('button', { name: ConsultaBaixaAutomaticaObjects.textDropdownEsteira.trim(), exact: true }).hover();
  }
  async clicarAprovacaoConsulta() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.dropdownApovacao)
  }

  // Page - Aprovacao / Consulta
  async escolherCatgeoria() {
    await selectDropdown(this.page, ConsultaBaixaAutomaticaObjects.dropdownCategoria, { value: ConsultaBaixaAutomaticaObjects.valueCategoria });
  }
  async escolherRoteiro(roteiro: string = ConsultaBaixaAutomaticaObjects.valueRoteiro) {
    await selectDropdown(this.page, ConsultaBaixaAutomaticaObjects.dropdownRoteiro, { value: roteiro });
  }
  async clicarBtnFiltro() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.btnFiltro)
  }

  // Page - Opcoes de Consulta
  async marcarTodosChecksPropostas() {
    for (const seletor of ConsultaBaixaAutomaticaObjects.checksPropostas) {
      await this.page.locator(seletor).check();
    }
  }
  async preencherDataInicial(data: string = ConsultaBaixaAutomaticaObjects.textDataInicial) {
    await fillDate(this.page, ConsultaBaixaAutomaticaObjects.inputDataInicial, data)
  }
  async preencherDataFinal(data: string = ConsultaBaixaAutomaticaObjects.textDataFinal) {
    await fillDate(this.page, ConsultaBaixaAutomaticaObjects.inputDataFinal, data)
  }
  async escolherFases() {
    await selectDropdown(this.page, ConsultaBaixaAutomaticaObjects.dropdownFases, { label: ConsultaBaixaAutomaticaObjects.optionFases });
  }
  async clicarBtnAdicionarFase() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.btnAdicionarFase)
  }
  async garantirFaseSelecionada() {
    const fase = this.page.locator(ConsultaBaixaAutomaticaObjects.fasesSelecionadas).locator('option')
      .filter({ hasText: new RegExp('^' + ConsultaBaixaAutomaticaObjects.optionFases + '$') });
    if (await fase.count() === 0) {
      await this.escolherFases();
      await this.clicarBtnAdicionarFase();
    }
  }
  async confirmarFiltro() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.btnConfirmar);
  }
  async atualizarConsulta() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.btnAtualizar);
  }
  async obterPeriodoConsulta() {
    return {
      dataInicial: normalizarData(await readText(this.page, ConsultaBaixaAutomaticaObjects.inputDataInicial)),
      dataFinal: normalizarData(await readText(this.page, ConsultaBaixaAutomaticaObjects.inputDataFinal)),
    };
  }
  async obterResultadoConsulta() {
    return readText(this.page, ConsultaBaixaAutomaticaObjects.resultados);
  }
}
