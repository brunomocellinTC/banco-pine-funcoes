import { test as base, expect, type Page } from '@playwright/test';
import { getEnvironmentData, isPlaceholder, type EnvironmentData } from '../Scripts/environment';
import { getFluxoData, type FluxoData } from '../Scripts/fluxoData';
import { LoginWorkflow } from '../Workflows/LoginWorkflow';
import { HomeObjects } from '../PageObjects/Home/HomeObjects';
import { ContextoSistemaWorkflow } from '../Workflows/ContextoSistemaWorkflow';
import { type ContextoSistema } from '../Scripts/contextoFluxo';

export const test = base.extend<{ portal: Page; ambiente: EnvironmentData; fluxo: FluxoData; sistema: ContextoSistema }>({
  ambiente: async ({}, use) => { await use(getEnvironmentData()); },
  fluxo: async ({}, use) => { await use(getFluxoData()); },
  sistema: async ({ portal, ambiente, fluxo }, use) => {
    const { sistema } = await new ContextoSistemaWorkflow(portal, ambiente, fluxo).capturar();
    await use(sistema);
  },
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
