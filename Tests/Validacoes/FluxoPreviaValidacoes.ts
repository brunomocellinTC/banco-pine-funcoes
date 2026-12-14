import { expect } from '@playwright/test';
import { type EnvironmentData } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesPreviaFluxoFuncoes } from '../../Workflows/FluxoCompletoFuncoesWorkflow';
import { criarValidacoesProposta, criarValidacoesConsultaProposta } from './PropostaValidacoes';
import { criarValidacoesCotacao } from './CotacaoValidacoes';
import { criarValidacoesBaixaConfirmada, criarValidacoesConsultaBaixa } from './BaixaValidacoes';
import { criarValidacoesPreviaBaixaAutomatica } from './BaixaAutomaticaValidacoes';
import { criarValidacoesConsultaBaixaAutomatica } from './ConsultaBaixaAutomaticaValidacoes';
import { criarValidacoesPreviaCargaBacen, criarValidacoesPreviaRelatorio } from './BacenValidacoes';
import { validarDataCampo, validarUltimaData } from './FluxoValidacoes';
import { WebCorporateContabilIFRSActions } from '../../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';
import { PreFechamentoObjects as Pre } from '../../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects as Fechamento } from '../../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { AberturaContabilObjects } from '../../PageObjects/WebCorporateContabilIFRS/aberturaContabil/AberturaContabilObjects';

export function criarValidacoesPreviaFluxoFuncoes(ambiente: EnvironmentData, fluxo: FluxoData): ValidacoesPreviaFluxoFuncoes {
  // Reutiliza as validações dos individuais, sem exigir seletores de conclusão ainda vazios.
  return {
    cotacao: criarValidacoesCotacao(fluxo.cotacao),
    sistema: async page => {
      await expect.poll(() => new WebCorporateContabilIFRSActions(page).checarDtInicializacaoSistema()).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
    },
    proposta: workflow => criarValidacoesProposta(workflow, ambiente, fluxo.proposta),
    consultaProposta: numero => criarValidacoesConsultaProposta(numero),
    baixa: (numero, dados, data) => criarValidacoesBaixaConfirmada(numero, data, dados),
    consultaBaixa: (numero, dados) => criarValidacoesConsultaBaixa(numero, dados, fluxo.backoffice.moduloConsulta),
    baixaAutomatica: criarValidacoesPreviaBaixaAutomatica,
    consultaBaixaAutomatica: criarValidacoesConsultaBaixaAutomatica,
    preFechamento: dados => async page => {
      await validarUltimaData(page, Pre.elDataUltimoPreFechamento, dados.ultimaData);
      await validarDataCampo(page, Pre.inputDataPreFechametno, dados.data);
    },
    conferirPreFechamento: data => page => validarUltimaData(page, Pre.elDataUltimoPreFechamento, data),
    fechamento: dados => async page => {
      await validarUltimaData(page, Fechamento.elDataUltimoFechamento, dados.ultimaData);
      await validarDataCampo(page, Fechamento.inputDataFechametno, dados.data);
    },
    conferirFechamento: data => page => validarUltimaData(page, Fechamento.elDataUltimoFechamento, data),
    aberturaContabil: data => ({
      menu: async page => { await expect(page).toHaveURL(url => url.pathname === AberturaContabilObjects.pathAberturaContabil); },
      data: async (page, capturada) => { expect(capturada).toBe(data); },
    }),
    cargaBacen: criarValidacoesPreviaCargaBacen,
    relatorio: criarValidacoesPreviaRelatorio,
  };
}
