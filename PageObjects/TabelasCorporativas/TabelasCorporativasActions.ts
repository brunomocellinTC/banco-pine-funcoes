import { type Page } from '@playwright/test';
import { TabelasCorporativasObjects } from './TabelasCorporativasObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { execArgv } from 'process';

export class TabelasCorporativasActions {
  constructor(private readonly page: Page) { }

  async escolherAtivoDropdown() {
    await this.page
      .locator(requireConfigured(TabelasCorporativasObjects.dropdownBackoffice, 'TabelasCorporativasObjects.backOfficeDropdown'))
      .selectOption(TabelasCorporativasObjects.textBackofficeAtivo);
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
