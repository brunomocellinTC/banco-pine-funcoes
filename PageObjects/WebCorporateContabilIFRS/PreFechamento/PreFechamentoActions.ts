import { type Page } from '@playwright/test';
import { PreFechamentoObjects } from './PreFechamentoObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, readText } from '../../../Scripts/actions';


export class PreFechamentoActions {
private dataPreFechamento  = '';

  constructor(private readonly page: Page) { }

  async escolherBackofficeAtivo(ativo: string = PreFechamentoObjects.optionsBackofficeAtivo[0]) {
    await selectDropdown(this.page, PreFechamentoObjects.dropdownBackofficeAtivo, { label: ativo });
  }
  async escolherDropdownFechamento() {
    await this.page.getByRole('button', { name: PreFechamentoObjects.textDropdownFechamento, exact: true }).hover();
  }
  async clicarDropdownPreFechamentoContabli() {
    await click(this.page, PreFechamentoObjects.elDropdownPreFechamentoContabil);
  }
  async obterUltimaDataPreFechamento() {
    this.dataPreFechamento = await readText(this.page, PreFechamentoObjects.elDataUltimoPreFechamento)
    this.dataPreFechamento = this.dataPreFechamento.trim();
    requireConfigured(this.dataPreFechamento, 'Valor Pago Calculado');
    return this.dataPreFechamento;
  }
  async preecherDataPreFechamento(data: string = this.dataPreFechamento) {
    await fillDate(this.page, PreFechamentoObjects.inputDataPreFechametno, data)
  }
  async obterDataPreFechamento() {
    return readText(this.page, PreFechamentoObjects.inputDataPreFechametno);
  }
  async exportarLogBtnPreFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnExportarLog);
  }
  async confimarBtnPreFechamentoContabil() {
    await click(this.page, PreFechamentoObjects.btnConfirmar);
  }
  async voltarBtnPreFechamentoContabil() {
    await click(this.page, PreFechamentoObjects.btnVoltar);
  }

}

