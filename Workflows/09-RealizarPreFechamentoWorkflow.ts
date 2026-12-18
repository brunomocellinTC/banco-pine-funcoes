import { test, type Page } from '@playwright/test';
import { PreFechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoActions';
import { normalizarData } from '../Scripts/dates';
import { ConferirPreFechamentoWorkflow } from './10-ConferirPreFechamentoWorkflow';
import { PreFechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { getLocator } from '../Scripts/actions';
import { confirmarProcessamento, conferirConclusaoOpcional, type ConfirmacaoProcessamento } from '../Scripts/processamento';

export type ValidacoesPreFechamento = Record<'menu' | 'data' | 'processamento' | 'conferencia', (page: Page) => Promise<void>>;

export class RealizarPreFechamentoWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  private async abrir() {
    const acoes = new PreFechamentoActions(this.page);
    await acoes.escolherBackofficeAtivo(this.ativo);
    await acoes.escolherDropdownFechamento();
    await acoes.clicarDropdownPreFechamentoContabli();
    return acoes;
  }

  async preparar(validar: (page: Page, data: string) => Promise<void>, dataSolicitada?: string, confirmarNoFinal = false) {
    const { data, ultimaDataAnterior } = await test.step('01 - Abrir pré-fechamento e preparar datas' + (confirmarNoFinal ? '' : ', sem confirmar'), async () => {
      const acoes = await this.abrir();
      const ultimaDataAnterior = normalizarData(await acoes.obterUltimaDataPreFechamento());
      if (dataSolicitada && await getLocator(this.page, PreFechamentoObjects.inputDataPreFechametno).isEditable()) {
        await acoes.preecherDataPreFechamento(dataSolicitada);
      }
      const data = normalizarData(await acoes.obterDataPreFechamento());
      return { data, ultimaDataAnterior };
    });
    await test.step('02 - Conferir as datas exibidas' + (confirmarNoFinal ? ' antes de confirmar' : ', sem confirmar pré-fechamento'), async () => {
      await validar(this.page, data);
    });
    return { page: this.page, data, ultimaDataAnterior };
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

  async confirmar(data: string, validar: (page: Page, data: string) => Promise<void>, dados: ConfirmacaoProcessamento & { textoSucesso: string }) {
    const resultado = await this.preparar(validar, data, true);
    const envio = await confirmarProcessamento(this.page, () => new PreFechamentoActions(this.page).confimarBtnPreFechamentoContabil(), dados);
    const conclusaoVerificada = await conferirConclusaoOpcional(this.page, PreFechamentoObjects.elStatusProcessamento, dados.textoSucesso);
    return { ...resultado, ...envio, conclusaoVerificada };
  }

  async conferir(data: string, validar: (page: Page) => Promise<void>, etapa = '04 - Reabrir e conferir último pré-fechamento') {
    return test.step(etapa, async () => {
      await new PreFechamentoActions(this.page).voltarBtnPreFechamentoContabil();
      return new ConferirPreFechamentoWorkflow(this.page, this.ativo).executar(data, validar);
    });
  }
}
