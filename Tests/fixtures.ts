import { test as base, expect, type Page } from '@playwright/test';
import { getEnvironmentData, isPlaceholder, type EnvironmentData } from '../Scripts/environment';
import { getFluxoData, type FluxoData } from '../Scripts/fluxoData';
import { LoginWorkflow } from '../Workflows/LoginWorkflow';
import { HomeObjects } from '../PageObjects/Home/HomeObjects';

export const test = base.extend<{ portal: Page; ambiente: EnvironmentData; fluxo: FluxoData }>({
  ambiente: async ({}, use) => { await use(getEnvironmentData()); },
  fluxo: async ({}, use) => { await use(getFluxoData()); },
  portal: async ({ page, ambiente }, use) => {
    test.skip([ambiente.login.usuario, ambiente.login.senha].some(isPlaceholder), 'Configure as credenciais do ambiente.');
    await new LoginWorkflow(page, ambiente).executar(async pagina => {
      await expect(pagina).toHaveURL(url => url.pathname.toLowerCase() === ambiente.home.path.toLowerCase());
      await expect(pagina.locator(HomeObjects.usuario)).toHaveText(ambiente.login.usuario, { ignoreCase: true });
    });
    await use(page);
  },
});

export { expect };
