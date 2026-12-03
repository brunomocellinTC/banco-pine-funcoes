import { type Page } from '@playwright/test';
import { HomeActions } from '../PageObjects/Home/HomeActions';
import { type EnvironmentData } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';

export type ModuloHome = 'tabelas' | 'backoffice' | 'contabil' | 'bacen';

export class HomeWorkflow {
  constructor(private readonly portal: Page, private readonly data: EnvironmentData) { }

  async acessarModulo(modulo: ModuloHome): Promise<Page> {
    await this.portal.goto(new URL(this.data.home.path, this.data.baseURL).href);
    const home = new HomeActions(this.portal);
    const pronto = modulo === 'bacen'
      ? 'a:has-text("Processamento"), a:has-text("Integrações")' : 'select#ValorSelecionado';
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
      };
      await abrir[modulo]();
      return await destino;
    } finally {
      clearTimeout(timer!);
      this.portal.off('popup', onPopup!);
    }
  }
}
