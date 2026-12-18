import { type Page } from '@playwright/test';
import { AberturaContabilObjects } from './AberturaContabilObjects';
import { selectDropdown, click, readText } from '../../../Scripts/actions';
import { normalizarData } from '../../../Scripts/dates';


export class AberturaContabilActions {
  constructor(private readonly page: Page) { }

  // Page - Web Corporate Contabil IFRS
  async escolherBackofficeAtivo(ativo: string = AberturaContabilObjects.optionsBackofficeAtivo[0]) {
    await selectDropdown(this.page, AberturaContabilObjects.dropdownBackofficeAtivo, { label: ativo });
  }
  async escolherDropdownFechamento() {
    await this.page.getByRole('button', { name: AberturaContabilObjects.textDropdownFechamento, exact: true }).hover();
  }
  async clicarDropdownAberturaContabil() {
    await click(this.page, AberturaContabilObjects.elDropdownAberturaContabil);
  }

  // Page - Abertura Contabil
  async obterDataAberturaContabil() {
    const campo = this.page.getByLabel(AberturaContabilObjects.labelDataAberturaContabil);
    return normalizarData(await readText(this.page, campo));
  }
  async voltarBtnAberturaContabil() {
    await this.page.getByRole('button', { name: AberturaContabilObjects.textBtnVoltar, exact: true }).click();
  }
  async confirmarBtnAberturaContabil() {
    await this.page.getByRole('button', { name: AberturaContabilObjects.textBtnConfirmar, exact: true }).click();
  }
}
