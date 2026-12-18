import { test, type Page } from '@playwright/test';
import { CargaBacenActions } from '../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenActions';
import { CargaBacenObjects } from '../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenObjects';
import { getLocator, readText } from '../Scripts/actions';
import { normalizarData } from '../Scripts/dates';
import { confirmarProcessamento, conferirConclusaoOpcional, type ConfirmacaoProcessamento } from '../Scripts/processamento';

export type EtapaCargaBacen = 'menu' | 'dados' | 'requisicao' | 'processamento';
export type ValidacoesCargaBacen = Record<EtapaCargaBacen, (page: Page) => Promise<void>>;

export class EnviarCargaBacenWorkflow {
  constructor(private readonly page: Page) { }

  async preparar(dataReferencia: string, validar: Pick<ValidacoesCargaBacen, 'menu' | 'dados'>, somenteConferirData = false) {
    const acoes = new CargaBacenActions(this.page);
    await test.step('01 - Abrir processamento da Carga Bacen', async () => {
      await acoes.escolherDropdownProcessamento();
      await acoes.escolherDropdownCargaBacen();
      await acoes.escolherDropdownProcessar();
      await validar.menu(this.page);
    });
    await test.step('02 - Informar referência, carga mensal e sistemas', async () => {
      if (!somenteConferirData && await getLocator(this.page, CargaBacenObjects.inputDataReferencia).isEditable()) {
        await acoes.preencherDataReferencia(dataReferencia);
      }
      await acoes.escolherCargaMensal();
      await acoes.checarTodosMenosAntecipacaoDeRecebiveis();
      await validar.dados(this.page);
    });
    return { page: this.page, dataReferencia: normalizarData(await readText(this.page, CargaBacenObjects.inputDataReferencia)) };
  }

  async executar(dataReferencia: string, validar: ValidacoesCargaBacen) {
    await this.preparar(dataReferencia, validar);
    const acoes = new CargaBacenActions(this.page);
    await test.step('03 - Confirmar requisição de carga', async () => {
      await acoes.confimarBtnCargaBacen();
      await validar.requisicao(this.page);
      await acoes.clicarOkRequisicao();
    });
    await test.step('04 - Aguardar conclusão da carga', () => validar.processamento(this.page));
    const ultimasCargas = await acoes.obterDatasUltimaCarga();
    return { page: this.page, dataReferencia, ultimasCargas };
  }

  async confirmar(dataReferencia: string, validar: Pick<ValidacoesCargaBacen, 'menu' | 'dados'>,
    dados: ConfirmacaoProcessamento & { textoSucesso: string }) {
    const resultado = await this.preparar(dataReferencia, validar);
    const seletorOk = dados.seletorOk || CargaBacenObjects.btnOkRequisicao;
    const envio = await confirmarProcessamento(this.page, () => new CargaBacenActions(this.page).confimarBtnCargaBacen(), { seletorOk });
    const conclusaoVerificada = await conferirConclusaoOpcional(this.page, CargaBacenObjects.elStatusProcessamento, dados.textoSucesso);
    const ultimasCargas = await new CargaBacenActions(this.page).obterDatasUltimaCarga();
    return { ...resultado, ...envio, conclusaoVerificada, ultimasCargas };
  }
}
