import { expect, test, type Frame, type Page } from '@playwright/test';
import { HomeActions } from '../PageObjects/Home/HomeActions';
import { HomeObjects } from '../PageObjects/Home/HomeObjects';
import { LoginObjects } from '../PageObjects/Login/LoginObjects';
import { type EnvironmentData } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';

export type ModuloHome = 'tabelas' | 'backoffice' | 'contabil' | 'bacen' | 'duploControle' | 'proposta';

export class HomeWorkflow {
  constructor(private readonly portal: Page, private readonly data: EnvironmentData) { }

  async voltarParaHome() {
    // A home original permanece aberta; não refaz GET nem autenticação entre módulos.
    if (await this.portal.locator(LoginObjects.usuario).isVisible()) {
      throw new Error('A aba original do portal está no login. Ela deve permanecer na home durante a execução dos módulos.');
    }
    await this.portal.locator(HomeObjects.linkProposta).waitFor({ state: 'visible', timeout: TIMEOUT_BASE });
  }

  async acessarModulo(modulo: ModuloHome): Promise<Page> {
    await this.voltarParaHome();
    const home = new HomeActions(this.portal);
    const pronto = HomeObjects.modulosProntos[modulo];
    const seletores = {
      tabelas: HomeObjects.linkTabelasCorporativas,
      backoffice: HomeObjects.linkBackoffice,
      contabil: HomeObjects.linkWebCorporateContabilIFRS,
      bacen: HomeObjects.linkWebBacenIFRS,
      duploControle: HomeObjects.linkDuploControle,
      proposta: HomeObjects.linkProposta,
    };
    const link = this.portal.locator(seletores[modulo]);
    const contexto = this.portal.context();
    const abasAnteriores = contexto.pages();
    const prontasAntes = new Set<Page>();
    for (const page of abasAnteriores) {
      if (await page.locator(pronto).first().isVisible().catch(() => false)) prontasAntes.add(page);
    }
    const alteradas = new Set<Page>();
    const aoNavegar = (frame: Frame) => {
      if (frame === frame.page().mainFrame()) alteradas.add(frame.page());
    };
    const aoAbrir = (page: Page) => { alteradas.add(page); };
    // LinkButton do WebForms envia o form por __doPostBack; só target no <a> não basta.
    const alvos = await link.evaluate(elemento => {
      const form = elemento.closest('form') ?? elemento.ownerDocument.forms[0];
      const anteriores = { link: elemento.getAttribute('target'), form: form?.getAttribute('target') ?? null };
      const href = elemento.getAttribute('href') ?? '';
      if (href && href !== '#' && !/^javascript:/i.test(href)) elemento.setAttribute('target', '_blank');
      form?.setAttribute('target', '_blank');
      return anteriores;
    });
    for (const page of abasAnteriores) page.on('framenavigated', aoNavegar);
    contexto.on('page', aoAbrir);
    try {
      const abrir = {
        tabelas: () => home.acessarTabelasCorporativas(),
        backoffice: () => home.acessarbackoffice(),
        contabil: () => home.acessarWebCorporateContabilIFRS(),
        bacen: () => home.acessarWebBacenIFRS(),
        duploControle: () => home.acessarDuploControle(),
        proposta: () => home.acessarProposta(),
      };
      await test.step('Home - clicar no módulo ' + modulo, abrir[modulo]);
      let destino: Page | undefined;
      await test.step('Home - localizar módulo ' + modulo + ' em aba nova ou reutilizada', async () => {
        try {
          await expect.poll(async () => {
            for (const page of contexto.pages()) {
              if (page.isClosed()) continue;
              // Não aceita uma tela antiga só porque já estava aberta antes do clique.
              if (prontasAntes.has(page) && !alteradas.has(page)) continue;
              if (await page.locator(pronto).first().isVisible().catch(() => false)) {
                destino = page;
                return true;
              }
            }
            return false;
          }, { timeout: TIMEOUT_BASE, intervals: [100, 250, 500], message: 'Aguardar o menu do módulo ' + modulo }).toBe(true);
        } catch (erro) {
          // Sem query string para não colocar FISession no diagnóstico.
          const caminhos = contexto.pages().filter(page => !page.isClosed()).map(page => new URL(page.url()).pathname);
          throw new Error('O clique foi realizado, mas o menu do módulo ' + modulo + ' não apareceu. Abas abertas: ' + caminhos.join(' | '), { cause: erro });
        }
      });
      await destino!.bringToFront();
      return destino!;
    } finally {
      contexto.off('page', aoAbrir);
      for (const page of abasAnteriores) page.off('framenavigated', aoNavegar);
      if (await link.count()) await link.evaluate((elemento, anteriores) => {
        const form = elemento.closest('form') ?? elemento.ownerDocument.forms[0];
        if (anteriores.link === null) elemento.removeAttribute('target');
        else elemento.setAttribute('target', anteriores.link);
        if (form) {
          if (anteriores.form === null) form.removeAttribute('target');
          else form.setAttribute('target', anteriores.form);
        }
      }, alvos);
    }
  }
}
