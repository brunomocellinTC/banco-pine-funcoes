import { test, type Page } from '@playwright/test';
import { FechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoActions';
import { normalizarData } from '../Scripts/dates';

export type ValidacoesFechamento = Record<'menu' | 'data' | 'processamento' | 'conferencia', (page: Page) => Promise<void>>;

export class FechamentoWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  private async abrir() {
    const acoes = new FechamentoActions(this.page);
    await acoes.escolherBackofficeAtivo(this.ativo);
    await acoes.escolherDropdownFechamento();
    await acoes.clicarDropdownFechamentoContabli();
    return acoes;
  }

  async preparar(validar: (page: Page, data: string) => Promise<void>) {
    const { data, ultimaDataAnterior } = await test.step('01 - Abrir fechamento e capturar datas da tela', async () => {
      const acoes = await this.abrir();
      const ultimaDataAnterior = normalizarData(await acoes.obterUltimaDataFechamento());
      const data = normalizarData(await acoes.obterDataFechamento());
      return { data, ultimaDataAnterior };
    });
    await test.step('02 - Conferir as datas exibidas, sem preencher ou confirmar fechamento', async () => {
      await validar(this.page, data);
    });
    return { page: this.page, data, ultimaDataAnterior };
  }

  async executar(data: string, validar: ValidacoesFechamento) {
    const acoes = await test.step('01 - Abrir fechamento contábil', async () => {
      const acoes = await this.abrir();
      await validar.menu(this.page);
      return acoes;
    });
    const ultimaDataAnterior = await acoes.obterUltimaDataFechamento();
    await test.step('02 - Informar data D-1 da inicialização', async () => {
      await acoes.echerDataFechamento(data);
      await validar.data(this.page);
    });
    await test.step('03 - Confirmar e aguardar conclusão do fechamento', async () => {
      await acoes.confimarBtnFechamentoContabil();
      await validar.processamento(this.page);
    });
    const resultado = await this.conferir(data, validar.conferencia);
    return { ...resultado, ultimaDataAnterior };
  }

  async conferir(data: string, validar: (page: Page) => Promise<void>, etapa = '04 - Reabrir e conferir último fechamento') {
    return test.step(etapa, async () => {
      await new FechamentoActions(this.page).voltarBtnFechamentoContabil();
      const acoes = await this.abrir();
      await validar(this.page);
      const ultimaData = normalizarData(await acoes.obterUltimaDataFechamento());
      await acoes.voltarBtnFechamentoContabil();
      return { page: this.page, data, ultimaData };
    });
  }
}
