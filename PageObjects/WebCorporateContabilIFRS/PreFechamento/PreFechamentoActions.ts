import { type Page } from '@playwright/test';
import { PreFechamentoObjects } from './PreFechamentoObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions';


export class PreFechamentoActions {
private dataLrePreFechamento  = '';

  constructor(private readonly page: Page) { }

  async escolherBackofficeAtivo() {
    await selectDropdown(this.page, PreFechamentoObjects.dropdownBackofficeAtivo, { label: PreFechamentoObjects.optionsBackofficeAtivo[0] });
  }
  async escolherDropdownFechamento() {
    await this.page.getByRole('link', { name: PreFechamentoObjects.textDropdownFechamento, exact: true }).hover();
  }
  async clicarDropdownPreFechamentoContabli() {
    await click(this.page, PreFechamentoObjects.elDropdownPreFechamentoContabil);
  }
  async obterUltimaDataPreFechamento() {
    this.dataPreFechamento = await getLocator(this.page, PreFechamentoObjects.elDataUltimoPreFechamento)
      .innerText()
    this.dataPreFechamento = this.dataPreFechamento.trim() - 1 day;
    requireConfigured(this.dataPreFechamento, 'Valor Pago Calculado');
    return this.dataPreFechamento;
  }
  async preecherDataPreFechamento() {
    await fill(this.page, PreFechamentoObjects.inputDataPreFechametno, dataPreFechamento)
  }
  async exportarLogBtnPreFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnExportarLog);
  }
  async confimarBtnPreFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnPreFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }

}

