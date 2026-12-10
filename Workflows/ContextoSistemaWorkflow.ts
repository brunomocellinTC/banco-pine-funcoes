import { test, type Page } from '@playwright/test';
import { type EnvironmentData } from '../Scripts/environment';
import { type FluxoData } from '../Scripts/fluxoData';
import { criarContextoSistema, type ContextoSistema } from '../Scripts/contextoFluxo';
import { normalizarData, lerData } from '../Scripts/dates';
import { WebCorporateContabilIFRSActions } from '../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';
import { FechamentoActions } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoActions';
import { HomeWorkflow } from './HomeWorkflow';

export class ContextoSistemaWorkflow {
  constructor(private readonly portal: Page, private readonly ambiente: EnvironmentData, private readonly fluxo: FluxoData,
    private readonly refazerLoginEntreModulos = false) { }

  async capturar(validar?: (page: Page) => Promise<void>) {
    return test.step('Capturar data de inicialização do sistema ' + this.fluxo.inicializacao.codigoBackoffice, async () => {
      const page = await new HomeWorkflow(this.portal, this.ambiente, this.refazerLoginEntreModulos).acessarModulo('contabil');
      const acoes = new WebCorporateContabilIFRSActions(page);
      await acoes.selecionarAtivo(this.fluxo.backoffice.ativo);
      if (validar) await validar(page);
      const data = await acoes.checarDtInicializacaoSistema();
      const sistema = criarContextoSistema(this.fluxo.inicializacao.codigoBackoffice, this.fluxo.backoffice.ativo, data);
      return { page, sistema };
    });
  }

  async capturarUltimoFechamento(sistema: ContextoSistema) {
    return test.step('Capturar último fechamento do sistema ' + sistema.codigo, async () => {
      const page = await new HomeWorkflow(this.portal, this.ambiente, this.refazerLoginEntreModulos).acessarModulo('contabil');
      const acoes = new FechamentoActions(page);
      await acoes.escolherBackofficeAtivo(sistema.ativo);
      await acoes.escolherDropdownFechamento();
      await acoes.clicarDropdownFechamentoContabli();
      const ultimaData = normalizarData(await acoes.obterUltimaDataFechamento());
      lerData(ultimaData);
      sistema.fechamento = { ultimaData };
      await acoes.voltarBtnFechamentoContabil();
      return ultimaData;
    });
  }
}
