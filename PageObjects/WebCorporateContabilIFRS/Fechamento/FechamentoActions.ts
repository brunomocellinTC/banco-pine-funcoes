import { type Page } from '@playwright/test';
import { FechamentoObjects } from './FechamentoObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, readText } from '../../../Scripts/actions';


export class FechamentoActions {
private dataFechamento  = '';

  constructor(private readonly page: Page) { }

  async escolherBackofficeAtivo(ativo: string = FechamentoObjects.optionsBackofficeAtivo[0]) {
    await selectDropdown(this.page, FechamentoObjects.dropdownBackofficeAtivo, { label: ativo });
  }
  async escolherDropdownFechamento() {
    await this.page.getByRole('button', { name: FechamentoObjects.textDropdownFechamento, exact: true }).hover();
  }
  async clicarDropdownFechamentoContabli() {
    await click(this.page, FechamentoObjects.elDropdownFechamentoContabil);
  }
  async obterUltimaDataFechamento() {
    this.dataFechamento = await readText(this.page, FechamentoObjects.elDataUltimoFechamento)
    this.dataFechamento = this.dataFechamento.trim();
    requireConfigured(this.dataFechamento, 'Valor Pago Calculado');
    return this.dataFechamento;
  }
  async echerDataFechamento(data: string = this.dataFechamento) {
    await fillDate(this.page, FechamentoObjects.inputDataFechametno, data)
  }
  async obterDataFechamento() {
    return readText(this.page, FechamentoObjects.inputDataFechametno);
  }
  async exportarLogBtnFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnExportarLog);
  }
  async confimarBtnFechamentoContabil() {
    await click(this.page, FechamentoObjects.btnConfirmar);
  }
  async voltarBtnFechamentoContabil() {
    await click(this.page, FechamentoObjects.btnVoltar);
  }

}

