import { test, type Page } from '@playwright/test';
import { CargaBacenActions } from '../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenActions';
import { CargaBacenObjects } from '../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenObjects';
import { getLocator, readText } from '../Scripts/actions';
import { normalizarData } from '../Scripts/dates';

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
}
