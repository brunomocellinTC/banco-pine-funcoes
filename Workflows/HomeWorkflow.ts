import { type Page } from '@playwright/test';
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
    const pronto = modulo === 'bacen'
      ? 'a:has-text("Processamento"), a:has-text("Integrações")'
      : modulo === 'duploControle' ? '#ctl00_Cph_jn0_jn1_txtDtInicia_CAMPO, a[role="button"]:has-text("Esteira")'
        : modulo === 'proposta' ? 'a:has-text("Esteira")' : 'select#ValorSelecionado';
    const seletores = {
      tabelas: HomeObjects.linkTabelasCorporativas,
      backoffice: HomeObjects.linkBackoffice,
      contabil: HomeObjects.linkWebCorporateContabilIFRS,
      bacen: HomeObjects.linkWebBacenIFRS,
      duploControle: HomeObjects.linkDuploControle,
      proposta: HomeObjects.linkProposta,
    };
    const link = this.portal.locator(seletores[modulo]);
    // LinkButton do WebForms envia o form por __doPostBack; só target no <a> não basta.
    const alvos = await link.evaluate(elemento => {
      const form = elemento.closest('form') ?? elemento.ownerDocument.forms[0];
      const anteriores = { link: elemento.getAttribute('target'), form: form?.getAttribute('target') ?? null };
      const href = elemento.getAttribute('href') ?? '';
      if (href && href !== '#' && !/^javascript:/i.test(href)) elemento.setAttribute('target', '_blank');
      form?.setAttribute('target', '_blank');
      return anteriores;
    });
    try {
      const abrir = {
        tabelas: () => home.acessarTabelasCorporativas(),
        backoffice: () => home.acessarbackoffice(),
        contabil: () => home.acessarWebCorporateContabilIFRS(),
        bacen: () => home.acessarWebBacenIFRS(),
        duploControle: () => home.acessarDuploControle(),
        proposta: () => home.acessarProposta(),
      };
      const [page] = await Promise.all([
        this.portal.waitForEvent('popup', { timeout: TIMEOUT_BASE }),
        abrir[modulo](),
      ]);
      await page.locator(pronto).first().waitFor({ state: 'visible', timeout: TIMEOUT_BASE });
      return page;
    } finally {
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
