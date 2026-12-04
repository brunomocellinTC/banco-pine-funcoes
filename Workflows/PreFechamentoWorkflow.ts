import { test, type Page } from '@playwright/test';
import { PreFechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoActions';
import { normalizarData } from '../Scripts/dates';

export type ValidacoesPreFechamento = Record<'menu' | 'data' | 'processamento' | 'conferencia', (page: Page) => Promise<void>>;

export class PreFechamentoWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  private async abrir() {
    const acoes = new PreFechamentoActions(this.page);
    await acoes.escolherBackofficeAtivo(this.ativo);
    await acoes.escolherDropdownFechamento();
    await acoes.clicarDropdownPreFechamentoContabli();
    return acoes;
  }

  async executar(data: string, validar: ValidacoesPreFechamento) {
    const acoes = await test.step('01 - Abrir pré-fechamento contábil', async () => {
      const acoes = await this.abrir();
      await validar.menu(this.page);
      return acoes;
    });
    const ultimaDataAnterior = await acoes.obterUltimaDataPreFechamento();
    await test.step('02 - Informar data D-1 da inicialização', async () => {
      await acoes.preecherDataPreFechamento(data);
      await validar.data(this.page);
    });
    await test.step('03 - Confirmar e aguardar conclusão do pré-fechamento', async () => {
      await acoes.confimarBtnPreFechamentoContabil();
      await validar.processamento(this.page);
    });
    const resultado = await this.conferir(data, validar.conferencia);
    return { ...resultado, ultimaDataAnterior };
  }

  async conferir(data: string, validar: (page: Page) => Promise<void>) {
    return test.step('04 - Reabrir e conferir último pré-fechamento', async () => {
      const acoes = await this.abrir();
      await validar(this.page);
      const ultimaData = normalizarData(await acoes.obterUltimaDataPreFechamento());
      await acoes.voltarBtnPreFechamentoContabil();
      return { page: this.page, data, ultimaData };
    });
  }
}
