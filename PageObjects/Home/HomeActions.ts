import { type Page } from '@playwright/test';
import { HomeObjects } from './HomeObjects';
import { type EnvironmentData } from '../../Scripts/environment';
import { click } from '../../Scripts/actions';

export class HomeActions {
  constructor(private readonly page: Page) { }

  async acessarProposta() {
    await click(this.page, HomeObjects.linkProposta);
  }
  async acessarTabelasCorporativas() {
    await click(this.page, HomeObjects.linkTabelasCorporativas);
  }
  async acessarWebCorporateContabilIFRS() {
    await click(this.page, HomeObjects.linkWebCorporateContabilIFRS);
  }
  async acessarbackoffice() {
    await click(this.page, HomeObjects.linkBackoffice);
  }
  async acessarWebBacenIFRS() {
    await click(this.page, HomeObjects.linkWebBacenIFRS);
  }
  async acessarDuploControle() {
    await click(this.page, HomeObjects.linkDuploControle);
  }
}
