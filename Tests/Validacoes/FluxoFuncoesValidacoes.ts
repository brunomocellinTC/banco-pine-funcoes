import { expect } from '@playwright/test';
import { type EnvironmentData, requireConfigured } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesFluxoFuncoes } from '../../Workflows/FluxoCompletoFuncoesWorkflow';
import { criarValidacoesProposta, criarValidacoesConsultaProposta } from './PropostaValidacoes';
import { criarValidacoesCotacao } from './CotacaoValidacoes';
import { criarValidacoesBaixa, criarValidacoesConsultaBaixa } from './BaixaValidacoes';
import { criarValidacoesPreFechamento, criarValidacoesFechamento } from './ContabilValidacoes';
import { criarValidacoesCargaBacen, criarValidacoesRelatorio } from './BacenValidacoes';
import { conferirConfiguracaoStatus } from './FluxoValidacoes';
import { PreFechamentoObjects } from '../../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects } from '../../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { CargaBacenObjects } from '../../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenObjects';
import { RelatoriosObjects } from '../../PageObjects/WebBacenIFRS/Relatorios/RelatoriosObjects';
import { WebCorporateContabilIFRSActions } from '../../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';
import { criarValidacoesConsultaBaixaAutomatica } from './ConsultaBaixaAutomaticaValidacoes';

export function criarValidacoesFluxoFuncoes(ambiente: EnvironmentData, fluxo: FluxoData): ValidacoesFluxoFuncoes {
  requireConfigured(fluxo.backoffice.ativo, 'backoffice.ativo');
  requireConfigured(fluxo.backoffice.moduloConsulta, 'backoffice.moduloConsulta');
  // Confere entradas e seletores antes de alterar a massa; dados gerados só serão conhecidos durante o fluxo.
  if (fluxo.executar.cotacao) {
    requireConfigured(fluxo.cotacao.indexador, 'cotacao.indexador');
    requireConfigured(fluxo.cotacao.taxa, 'cotacao.taxa');
  }
  if (fluxo.inicializacao.executar) {
    requireConfigured(fluxo.inicializacao.diretorio, 'diretório da inicialização');
    requireConfigured(fluxo.dataInicializacao, 'data solicitada para inicialização por CMD');
  }
  if (fluxo.executar.baixa) {
    if (!fluxo.executar.proposta) requireConfigured(fluxo.numeroProposta, 'numeroProposta para proposta já existente');
    if (!fluxo.baixas.length) throw new Error('Configure pelo menos uma baixa.');
    for (const baixa of fluxo.baixas) {
      requireConfigured(baixa.tipo, 'tipo da baixa');
      requireConfigured(baixa.parcela, 'parcela da baixa');
      requireConfigured(baixa.valorPago, 'valorPago da baixa');
    }
  }
  if (fluxo.executar.preFechamento) conferirConfiguracaoStatus(PreFechamentoObjects.elStatusProcessamento, fluxo.preFechamento.textoSucesso);
  if (fluxo.executar.fechamento) conferirConfiguracaoStatus(FechamentoObjects.elStatusProcessamento, fluxo.fechamento.textoSucesso);
  if (fluxo.executar.cargaBacen) {
    conferirConfiguracaoStatus(CargaBacenObjects.elStatusProcessamento, fluxo.cargaBacen.textoSucesso);
    requireConfigured(CargaBacenObjects.elConfirmacaoRequisicao, 'seletor da confirmação de requisição da carga');
    requireConfigured(CargaBacenObjects.btnOkRequisicao, 'seletor do Ok da requisição da carga');
  }
  for (const tipo of fluxo.executar.relatorios) {
    conferirConfiguracaoStatus(RelatoriosObjects.elStatusProcessamento, fluxo.relatorios[tipo].textoSucesso);
    requireConfigured(RelatoriosObjects.inputCodigoEmpresa, 'seletor do código da empresa no relatório');
  }
  return {
    cotacao: criarValidacoesCotacao(fluxo.cotacao),
    inicializacao: async resultado => {
      expect(resultado.data).toBe(fluxo.dataInicializacao);
      expect(resultado.codigoBackoffice).toBe(fluxo.inicializacao.codigoBackoffice);
    },
    sistema: async page => {
      const acoes = new WebCorporateContabilIFRSActions(page);
      if (fluxo.inicializacao.executar) {
        await expect.poll(() => acoes.checarDtInicializacaoSistema()).toBe(fluxo.dataInicializacao);
      } else {
        await expect.poll(() => acoes.checarDtInicializacaoSistema()).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
      }
    },
    proposta: workflow => criarValidacoesProposta(workflow, ambiente, fluxo.proposta),
    consultaProposta: numero => criarValidacoesConsultaProposta(numero),
    baixa: (numero, baixa, dataLiquidacao) => criarValidacoesBaixa(numero, dataLiquidacao, baixa),
    consultaBaixa: (numero, baixa, registro) => criarValidacoesConsultaBaixa(numero, baixa, fluxo.backoffice.moduloConsulta, registro),
    consultaBaixaAutomatica: dados => criarValidacoesConsultaBaixaAutomatica(dados),
    preFechamento: data => criarValidacoesPreFechamento(data, fluxo.preFechamento.textoSucesso),
    fechamento: data => criarValidacoesFechamento(data, fluxo.fechamento.textoSucesso),
    cargaBacen: data => criarValidacoesCargaBacen(data, fluxo.cargaBacen),
    relatorio: (tipo, data) => criarValidacoesRelatorio(tipo, data, fluxo.relatorios),
  };
}
