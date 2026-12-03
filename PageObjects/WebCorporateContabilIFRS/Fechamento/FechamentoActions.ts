import { type Page } from '@playwright/test';
import { FechamentoObjects } from './FechamentoObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions';


export class FechamentoActions {
private dataFechamento  = '';

  constructor(private readonly page: Page) { }

  async escolherBackofficeAtivo() {
    await selectDropdown(this.page, FechamentoObjects.dropdownBackofficeAtivo, { label: FechamentoObjects.optionsBackofficeAtivo[0] });
  }
  async escolherDropdownFechamento() {
    await this.page.getByRole('link', { name: FechamentoObjects.textDropdownFechamento, exact: true }).hover();
  }
  async clicarDropdownFechamentoContabli() {
    await click(this.page, FechamentoObjects.elDropdownFechamentoContabil);
  }
  async obterUltimaDataFechamento() {
    this.dataFechamento = await getLocator(this.page, FechamentoObjects.elDataUltimoFechamento)
      .innerText()
    this.dataFechamento = this.dataFechamento.trim() - 1 day;
    requireConfigured(this.dataFechamento, 'Valor Pago Calculado');
    return this.dataFechamento;
  }
  async echerDataFechamento() {
    await fill(this.page, FechamentoObjects.inputDataFechametno, dataFechamento)
  }
  async exportarLogBtnFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnExportarLog);
  }
  async confimarBtnFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }

}

