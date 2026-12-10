import { test, type Page } from '@playwright/test';
import { FechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoActions';
import { normalizarData } from '../Scripts/dates';

export class ConferirFechamentoWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  async executar(data: string, validar: (page: Page) => Promise<void>, voltarAoMenu = true) {
    return test.step('Conferir último fechamento', async () => {
      const acoes = new FechamentoActions(this.page);
      await acoes.escolherBackofficeAtivo(this.ativo);
      await acoes.escolherDropdownFechamento();
      await acoes.clicarDropdownFechamentoContabli();
      await validar(this.page);
      const ultimaData = normalizarData(await acoes.obterUltimaDataFechamento());
      if (voltarAoMenu) await acoes.voltarBtnFechamentoContabil();
      return { page: this.page, data, ultimaData };
    });
  }
}
