import { type Page } from '@playwright/test';
import { TabelasCorporativasObjects } from './TabelasCorporativasObjects';
import { type EnvironmentData } from '../../Scripts/environment';
import { execArgv } from 'process';
import { selectDropdown } from '../../Scripts/actions';

export class TabelasCorporativasActions {
  constructor(private readonly page: Page) { }

  async escolherAtivoDropdown() {
    await selectDropdown(this.page, TabelasCorporativasObjects.dropdownBackoffice, { label: TabelasCorporativasObjects.textBackofficeAtivo });
  }

  async clicarOperacionalDropdown() {
    await this.page
      .getByText(TabelasCorporativasObjects.dropdownTextOpecational, { exact: true })
      .click();
  }

  async clicarCotaçõesInDropdown() {
    await this.page
      .locator(TabelasCorporativasObjects.liSelector)
      .filter({ hasText: TabelasCorporativasObjects.dropdownTextOpecational })
      .getByText(TabelasCorporativasObjects.dropdownTextCotacoes, { exact: true })
      .click();
  }

  async clicarIncluirInInDropdown() {
    await this.page
      .locator(TabelasCorporativasObjects.liSelector)
      .filter({ hasText: TabelasCorporativasObjects.dropdownTextOpecational })
      .locator(TabelasCorporativasObjects.liSelector)
      .filter({ hasText: TabelasCorporativasObjects.dropdownTextCotacoes })
      .getByText(TabelasCorporativasObjects.dropdownTextIncluir, { exact: true })
      .click();
  }
}
