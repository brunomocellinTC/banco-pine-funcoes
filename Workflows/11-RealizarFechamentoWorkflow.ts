import { test, type Page } from '@playwright/test';
import { FechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoActions';
import { normalizarData } from '../Scripts/dates';
import { ConferirFechamentoWorkflow } from './12-ConferirFechamentoWorkflow';
import { FechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { getLocator } from '../Scripts/actions';
import { confirmarProcessamento, conferirConclusaoOpcional, type ConfirmacaoProcessamento } from '../Scripts/processamento';

export type ValidacoesFechamento = Record<'menu' | 'data' | 'processamento' | 'conferencia', (page: Page) => Promise<void>>;

export class RealizarFechamentoWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  private async abrir() {
    const acoes = new FechamentoActions(this.page);
    await acoes.escolherBackofficeAtivo(this.ativo);
    await acoes.escolherDropdownFechamento();
    await acoes.clicarDropdownFechamentoContabli();
    return acoes;
  }

  async preparar(validar: (page: Page, data: string) => Promise<void>, dataSolicitada?: string, confirmarNoFinal = false) {
    const { data, ultimaDataAnterior } = await test.step('01 - Abrir fechamento e preparar datas' + (confirmarNoFinal ? '' : ', sem confirmar'), async () => {
      const acoes = await this.abrir();
      const ultimaDataAnterior = normalizarData(await acoes.obterUltimaDataFechamento());
      if (dataSolicitada && await getLocator(this.page, FechamentoObjects.inputDataFechametno).isEditable()) {
        await acoes.echerDataFechamento(dataSolicitada);
      }
      const data = normalizarData(await acoes.obterDataFechamento());
      return { data, ultimaDataAnterior };
    });
    await test.step('02 - Conferir as datas exibidas' + (confirmarNoFinal ? ' antes de confirmar' : ', sem confirmar fechamento'), async () => {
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

  async confirmar(data: string, validar: (page: Page, data: string) => Promise<void>, dados: ConfirmacaoProcessamento & { textoSucesso: string }) {
    const resultado = await this.preparar(validar, data, true);
    const envio = await confirmarProcessamento(this.page, () => new FechamentoActions(this.page).confimarBtnFechamentoContabil(), dados);
    const conclusaoVerificada = await conferirConclusaoOpcional(this.page, FechamentoObjects.elStatusProcessamento, dados.textoSucesso);
    return { ...resultado, ...envio, conclusaoVerificada };
  }

  async conferir(data: string, validar: (page: Page) => Promise<void>, etapa = '04 - Reabrir e conferir último fechamento') {
    return test.step(etapa, async () => {
      await new FechamentoActions(this.page).voltarBtnFechamentoContabil();
      return new ConferirFechamentoWorkflow(this.page, this.ativo).executar(data, validar);
    });
  }
}
