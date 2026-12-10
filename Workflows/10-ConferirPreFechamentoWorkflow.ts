import { test, type Page } from '@playwright/test';
import { PreFechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoActions';
import { normalizarData } from '../Scripts/dates';

export class ConferirPreFechamentoWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  async executar(data: string, validar: (page: Page) => Promise<void>, voltarAoMenu = true) {
    return test.step('Conferir último pré-fechamento', async () => {
      const acoes = new PreFechamentoActions(this.page);
      await acoes.escolherBackofficeAtivo(this.ativo);
      await acoes.escolherDropdownFechamento();
      await acoes.clicarDropdownPreFechamentoContabli();
      await validar(this.page);
      const ultimaData = normalizarData(await acoes.obterUltimaDataPreFechamento());
      if (voltarAoMenu) await acoes.voltarBtnPreFechamentoContabil();
      return { page: this.page, data, ultimaData };
    });
  }
}
