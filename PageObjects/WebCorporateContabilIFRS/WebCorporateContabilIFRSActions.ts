import { type Page } from '@playwright/test';
import { WebCorporateContabilIFRSObjects } from './WebCorporateContabilIFRSObjects';
import { type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown } from '../../Scripts/actions';

export class WebCorporateContabilIFRSActions {
  constructor(private readonly page: Page) { }

  // Page - Web Corporate Contabil IFRS
  async selecionarAtivo() {
    await selectDropdown(this.page, WebCorporateContabilIFRSObjects.dropdownBackoffice, WebCorporateContabilIFRSObjects.optionsAtivo[0]);
  }
  async checarDtInicializacaoSistema() {
    await this.page
      .locator(WebCorporateContabilIFRSObjects.textDtSistema)
      .filter({ has: this.page.getByText('DT SIST:', { exact: true }) });
  }

}