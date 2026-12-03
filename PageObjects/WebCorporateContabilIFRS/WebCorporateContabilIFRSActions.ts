import { type Page } from '@playwright/test';
import { WebCorporateContabilIFRSObjects } from './WebCorporateContabilIFRSObjects';
import { type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown } from '../../Scripts/actions';

export class WebCorporateContabilIFRSActions {
  constructor(private readonly page: Page) { }

  // Page - Web Corporate Contabil IFRS
  async selecionarAtivo(ativo: string = WebCorporateContabilIFRSObjects.optionsAtivo[0]) {
    await selectDropdown(this.page, WebCorporateContabilIFRSObjects.dropdownBackoffice, { label: ativo });
  }
  async checarDtInicializacaoSistema() {
    const texto = await this.page
      .locator(WebCorporateContabilIFRSObjects.textDtSistema)
      .filter({ has: this.page.getByText('DT SIST:', { exact: true }) }).innerText();
    const data = texto.match(/\d{2}\/\d{2}\/\d{4}/)?.[0];
    if (!data) throw new Error('Data de inicialização não encontrada em DT SIST.');
    return data;
  }

}
