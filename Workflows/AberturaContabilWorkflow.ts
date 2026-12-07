import { test, type Page } from '@playwright/test';
import { AberturaContabilActions } from '../PageObjects/WebCorporateContabilIFRS/aberturaContabil/AberturaContabilActions';

export type ValidacoesAberturaContabil = {
  menu: (page: Page) => Promise<void>;
  data: (page: Page, data: string) => Promise<void>;
};

export class AberturaContabilWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  // Pode ser chamado após a consulta do fechamento retornar ao menu.
  async preparar(validar: ValidacoesAberturaContabil) {
    const acoes = new AberturaContabilActions(this.page);
    await test.step('01 - Abrir abertura contábil', async () => {
      await acoes.escolherBackofficeAtivo(this.ativo);
      await acoes.escolherDropdownFechamento();
      await acoes.clicarDropdownAberturaContabil();
      await validar.menu(this.page);
    });
    const data = await test.step('02 - Ler e conferir a data, sem preencher ou confirmar abertura contábil', async () => {
      const data = await acoes.obterDataAberturaContabil();
      await validar.data(this.page, data);
      return data;
    });
    return { page: this.page, data };
  }
}
