import { expect } from '@playwright/test';
import { type EnvironmentData, requireConfigured } from '../../Scripts/environment';
import { obterDatasFluxo, type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesFluxoFuncoes } from '../../Workflows/FluxoFuncoesWorkflow';
import { criarValidacoesProposta, criarValidacoesConsultaProposta } from './PropostaValidacoes';
import { criarValidacoesCotacao } from './CotacaoValidacoes';
import { criarValidacoesBaixa, criarValidacoesConsultaBaixa } from './BaixaValidacoes';
import { criarValidacoesPreFechamento, criarValidacoesFechamento } from './ContabilValidacoes';
import { criarValidacoesCargaBacen, criarValidacoesRelatorio } from './BacenValidacoes';
import { WebCorporateContabilIFRSActions } from '../../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';

export function criarValidacoesFluxoFuncoes(ambiente: EnvironmentData, fluxo: FluxoData): ValidacoesFluxoFuncoes {
  const datas = obterDatasFluxo(fluxo);
  requireConfigured(fluxo.backoffice.ativo, 'backoffice.ativo');
  requireConfigured(fluxo.backoffice.moduloConsulta, 'backoffice.moduloConsulta');
  // Confere a configuração de todas as etapas habilitadas antes de criar propostas ou baixar parcelas.
  if (fluxo.executar.cotacao) {
    requireConfigured(fluxo.cotacao.indexador, 'cotacao.indexador');
    requireConfigured(fluxo.cotacao.taxa, 'cotacao.taxa');
  }
  if (fluxo.inicializacao.executar) requireConfigured(fluxo.inicializacao.diretorio, 'diretório da inicialização');
  if (fluxo.executar.baixa) {
    if (!fluxo.executar.proposta) requireConfigured(fluxo.numeroProposta, 'numeroProposta sem cadastro no E2E');
    if (!fluxo.baixas.length) throw new Error('Configure pelo menos uma baixa.');
    for (const baixa of fluxo.baixas) {
      requireConfigured(baixa.tipo, 'tipo da baixa');
      requireConfigured(baixa.parcela, 'parcela da baixa');
      requireConfigured(baixa.valorPago, 'valorPago da baixa');
      criarValidacoesBaixa('numero-a-gerar', datas.liquidacao, baixa);
      criarValidacoesConsultaBaixa('numero-a-gerar', baixa);
    }
  }
  for (const tipo of fluxo.executar.relatorios) {
    criarValidacoesRelatorio(tipo, datas[('relatorio' + tipo) as 'relatorio3040' | 'relatorio3044' | 'relatorio3050'], fluxo.relatorios);
  }
  return {
    cotacao: criarValidacoesCotacao(fluxo.cotacao),
    inicializacao: async resultado => {
      expect(resultado.data).toBe(datas.inicializacao);
      expect(resultado.codigoBackoffice).toBe(fluxo.inicializacao.codigoBackoffice);
    },
    sistema: async page => {
      await expect.poll(() => new WebCorporateContabilIFRSActions(page).checarDtInicializacaoSistema()).toBe(datas.inicializacao);
    },
    proposta: workflow => criarValidacoesProposta(workflow, ambiente, fluxo.proposta),
    consultaProposta: numero => criarValidacoesConsultaProposta(numero),
    baixa: (numero, baixa) => criarValidacoesBaixa(numero, datas.liquidacao, baixa),
    consultaBaixa: (numero, baixa) => criarValidacoesConsultaBaixa(numero, baixa, fluxo.backoffice.moduloConsulta),
    preFechamento: fluxo.executar.preFechamento ? criarValidacoesPreFechamento(datas.preFechamento, fluxo.preFechamento.textoSucesso) : undefined,
    fechamento: fluxo.executar.fechamento ? criarValidacoesFechamento(datas.fechamento, fluxo.fechamento.textoSucesso) : undefined,
    cargaBacen: fluxo.executar.cargaBacen ? criarValidacoesCargaBacen(datas.cargaBacen, fluxo.cargaBacen) : undefined,
    relatorio: (tipo, data) => criarValidacoesRelatorio(tipo, data, fluxo.relatorios),
  };
}
