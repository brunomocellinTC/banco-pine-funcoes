import { type Page } from '@playwright/test';
import { ConsultaBaixaAutomaticaObjects } from './ConsultaBaixaAutomaticaObjects';
import { ButtonsObjects } from '../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, getScope, readText } from '../../Scripts/actions';
import { normalizarData } from '../../Scripts/dates';


export class ConsultaBaixaAutomaticaActions {

  constructor(private readonly page: Page) { }

  // Page - Duplo Controle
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
    await selectDropdown(this.page, ConsultaBaixaAutomaticaObjects.dropdownCategoria, { label: ConsultaBaixaAutomaticaObjects.optionCategoria });
  }
  async escolherRoteiro() {
    await selectDropdown(this.page, ConsultaBaixaAutomaticaObjects.dropdownRoteiro, { label: ConsultaBaixaAutomaticaObjects.optionRoteiro });
  }
  async clicarBtnFiltro() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.btnFiltro)
  }

  // Page - Opcoes de Consulta
  async marcarTodosChecksPropostas() {
    await click(this.page, ConsultaBaixaAutomaticaObjects.checkAndamento)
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
}
