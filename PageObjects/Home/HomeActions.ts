import { type Page } from '@playwright/test';
import { HomeObjects } from './HomeObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';

export class HomeActions {
  constructor(private readonly page: Page) { }

  async acessarProposta() {
    await this.page
      .locator(requireConfigured(HomeObjects.linkProposta, 'HomeObjects.linkProposta'))
      .click();
  }
  async acessarTabelasCorporativas() {
    await this.page
      .locator(requireConfigured(HomeObjects.linkTabelasCorporativas, 'HomeObjects.linkTabelasCorporativas'))
      .click();
  }
  async acessarWebCorporateContabilIFRS() {
    await this.page
      .locator(requireConfigured(HomeObjects.linkWebBacenIFRS, 'HomeObjects.linkWebBacenIFRS'))
      .click();
  }
  async acessarbackoffice() {
    await this.page
      .locator(requireConfigured(HomeObjects.linkBackoffice, 'HomeObjects.linkBackoffice'))
      .click();
  }
  async acessarWebBacenIFRS() {
    await this.page
      .locator(requireConfigured(HomeObjects.linkWebBacenIFRS, 'HomeObjects.linkWebBacenIFRS'))
      .click();
  }
}
