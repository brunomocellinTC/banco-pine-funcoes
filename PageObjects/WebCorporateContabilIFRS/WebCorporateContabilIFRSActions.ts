import { type Page } from '@playwright/test';
import { WebCorporateContabilIFRSObjects } from './WebCorporateContabilIFRSObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';

export class HomeActions {
  constructor(private readonly page: Page) { }

  // Page - Web Corporate Contabil IFRS
  async selecionarAtivo() {
    await this.page
      .locator(requireConfigured(WebCorporateContabilIFRSObjects.dropdownBackoffice, 'WebCorporateContabilIFRSObjects.dropdownBackoffice'))
      .selectOption(WebCorporateContabilIFRSObjects.optionsAtivo[0]);
  }
  async checarDtInicializacaoSistema() {
    await this.page
      .locator(WebCorporateContabilIFRSObjects.textDtSistema)
      .filter({ has: this.page.getByText('DT SIST:', { exact: true }) });
  }

}