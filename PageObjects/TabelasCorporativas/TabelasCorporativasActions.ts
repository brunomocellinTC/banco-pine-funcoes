import { type Page } from '@playwright/test';
import { TabelasCorporativasObjects } from './TabelasCorporativasObjects';
import { type EnvironmentData } from '../../Scripts/environment';
import { execArgv } from 'process';
import { click, selectDropdown } from '../../Scripts/actions';

export class TabelasCorporativasActions {
  constructor(private readonly page: Page) { }

  async escolherAtivoDropdown() {
    await selectDropdown(this.page, TabelasCorporativasObjects.dropdownBackoffice, { label: TabelasCorporativasObjects.textBackofficeAtivo });
  }

  async clicarOperacionalDropdown() {
    await this.page
      .getByRole('button', { name: TabelasCorporativasObjects.dropdownTextOpecational, exact: true })
      .hover();
  }

  async clicarCotaçõesInDropdown() {
    await this.page
      .getByRole('button', { name: TabelasCorporativasObjects.dropdownTextCotacoes, exact: true })
      .hover();
  }

  async clicarIncluirInInDropdown() {
    await click(this.page, TabelasCorporativasObjects.btnIncluirCotacoes);
  }
}
