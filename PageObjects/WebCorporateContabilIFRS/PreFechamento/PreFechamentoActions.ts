import { type Page } from '@playwright/test';
import { PreFechamentoObjects } from './PreFechamentoObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions';


export class PreFehcmantoActions {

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
  async confimarBtnPreFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnPreFechamentoContabil() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }

}

