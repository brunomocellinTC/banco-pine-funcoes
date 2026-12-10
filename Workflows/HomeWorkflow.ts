import { type Page } from '@playwright/test';
import { HomeActions } from '../PageObjects/Home/HomeActions';
import { HomeObjects } from '../PageObjects/Home/HomeObjects';
import { LoginObjects } from '../PageObjects/Login/LoginObjects';
import { type EnvironmentData } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';

export type ModuloHome = 'tabelas' | 'backoffice' | 'contabil' | 'bacen' | 'duploControle' | 'proposta';

export class HomeWorkflow {
  private static readonly homesAutenticadas = new WeakMap<Page, string>();
  constructor(private readonly portal: Page, private readonly data: EnvironmentData) { }

  static registrarHomeAutenticada(portal: Page) {
    // Guarda a URL completa desta aba, incluindo os parâmetros recebidos no login.
    HomeWorkflow.homesAutenticadas.set(portal, portal.url());
  }

  async voltarParaHome() {
    const menu = this.portal.locator(HomeObjects.linkProposta);
    if (await menu.isVisible()) {
      HomeWorkflow.registrarHomeAutenticada(this.portal);
      return;
    }
    const url = HomeWorkflow.homesAutenticadas.get(this.portal);
    if (!url) throw new Error('A home autenticada ainda não foi capturada nesta aba. Inicie pelo fluxo de login.');
    await this.portal.goto(url);
    if (await this.portal.locator(LoginObjects.usuario).isVisible()) {
      throw new Error('O portal retornou ao login ao reabrir a home autenticada. A sessão não foi mantida pelo sistema.');
    }
    await menu.waitFor({ state: 'visible', timeout: TIMEOUT_BASE });
    HomeWorkflow.registrarHomeAutenticada(this.portal);
  }

  async acessarModulo(modulo: ModuloHome): Promise<Page> {
    await this.voltarParaHome();
    const home = new HomeActions(this.portal);
    const pronto = modulo === 'bacen'
      ? 'a:has-text("Processamento"), a:has-text("Integrações")'
      : modulo === 'duploControle' ? '#ctl00_Cph_jn0_jn1_txtDtInicia_CAMPO, a[role="button"]:has-text("Esteira")'
        : modulo === 'proposta' ? 'a:has-text("Esteira")' : 'select#ValorSelecionado';
    let timer: ReturnType<typeof setTimeout>;
    let onPopup: (page: Page) => void;
    const popup = new Promise<Page>((resolve, reject) => {
      onPopup = resolve;
      this.portal.once('popup', onPopup);
      timer = setTimeout(() => reject(new Error('O módulo não abriu em uma nova janela.')), TIMEOUT_BASE);
    });
    const mesmaAba = this.portal.locator(pronto).first()
      .waitFor({ state: 'visible', timeout: TIMEOUT_BASE }).then(() => this.portal);
    const destino = Promise.any([popup, mesmaAba]);
    void destino.catch(() => {});
    try {
      const abrir = {
        tabelas: () => home.acessarTabelasCorporativas(),
        backoffice: () => home.acessarbackoffice(),
        contabil: () => home.acessarWebCorporateContabilIFRS(),
        bacen: () => home.acessarWebBacenIFRS(),
        duploControle: () => home.acessarDuploControle(),
        proposta: () => home.acessarProposta(),
      };
      await abrir[modulo]();
      return await destino;
    } finally {
      clearTimeout(timer!);
      this.portal.off('popup', onPopup!);
    }
  }
}
