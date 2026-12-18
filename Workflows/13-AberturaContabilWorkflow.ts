import { test, type Page } from '@playwright/test';
import { AberturaContabilActions } from '../PageObjects/WebCorporateContabilIFRS/aberturaContabil/AberturaContabilActions';
import { confirmarProcessamento } from '../Scripts/processamento';

export type ValidacoesAberturaContabil = {
  menu: (page: Page) => Promise<void>;
  data: (page: Page, data: string) => Promise<void>;
};

export class AberturaContabilWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  async confirmar(validar: ValidacoesAberturaContabil) {
    const resultado = await this.preparar(validar, true);
    const envio = await confirmarProcessamento(this.page, () => new AberturaContabilActions(this.page).confirmarBtnAberturaContabil());
    test.info().annotations.push({ type: 'pendente', description: 'Abertura contábil enviada; efeito e novo fechamento ainda não verificados.' });
    return { ...resultado, ...envio, conclusaoVerificada: false };
  }

  // Pode ser chamado após a consulta do fechamento retornar ao menu.
  async preparar(validar: ValidacoesAberturaContabil, confirmarNoFinal = false) {
    const acoes = new AberturaContabilActions(this.page);
    await test.step('01 - Abrir abertura contábil', async () => {
      await acoes.escolherBackofficeAtivo(this.ativo);
      await acoes.escolherDropdownFechamento();
      await acoes.clicarDropdownAberturaContabil();
      await validar.menu(this.page);
    });
    const data = await test.step(confirmarNoFinal ? '02 - Ler e conferir a data antes de confirmar abertura contábil' : '02 - Ler e conferir a data, sem preencher ou confirmar abertura contábil', async () => {
      const data = await acoes.obterDataAberturaContabil();
      await validar.data(this.page, data);
      return data;
    });
    return { page: this.page, data };
  }
}
