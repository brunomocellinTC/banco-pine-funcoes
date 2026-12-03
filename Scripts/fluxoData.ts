import { existsSync, readFileSync } from 'node:fs';
import { requireConfigured } from './environment';
import { lerData, proximoDiaUtil, somarDias, ultimoDiaDoMes } from './dates';

export type DadosBaixa = {
  tipo: string;
  parcela: string;
  controle: string;
  valorPago: string;
  valorPagoEsperado: string;
  tipoEsperado: string;
  movimentoEsperado: string;
};

export type DadosProcessamento = {
  textoSucesso: string;
};

export type DadosProposta = {
  produto: string;
  porte: string;
  tipoCalculo: string;
  quantidadeParcelas: string;
  prazo: string;
  indexMoeda: string;
  taxa: string;
  valorOperacao: string;
  conta: string;
};

export type FluxoData = {
  dataInicializacao: string;
  numeroProposta: string;
  backoffice: { ativo: string; moduloConsulta: string };
  cotacao: { indexador: string; taxa: string };
  proposta: DadosProposta;
  inicializacao: { executar: boolean; diretorio: string; executavel: string; codigoBackoffice: string; limparErroAnterior: boolean };
  baixas: DadosBaixa[];
  preFechamento: DadosProcessamento;
  fechamento: DadosProcessamento;
  cargaBacen: DadosProcessamento & { dataReferencia: string; alertaRequisicao: string };
  relatorios: { empresa: string; produto: string; codigoProduto: string; dataBase: string;
    '3040': DadosProcessamento; '3044': DadosProcessamento; '3050': DadosProcessamento };
  executar: { cotacao: boolean; proposta: boolean; baixa: boolean; preFechamento: boolean;
    fechamento: boolean; cargaBacen: boolean; relatorios: Array<'3040' | '3044' | '3050'> };
};

export function getFluxoData(): FluxoData {
  const ambiente = process.env.ENV ?? 'homologacao';
  if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/i.test(ambiente)) throw new Error('Nome de ambiente inválido.');
  const local = new URL(`../Data/${ambiente}.fluxo.json`, import.meta.url);
  const exemplo = new URL('../Data/fluxo.example.json', import.meta.url);
  return JSON.parse(readFileSync(existsSync(local) ? local : exemplo, 'utf8').replace(/^\uFEFF/, ''));
}

export function obterDatasFluxo(dados: FluxoData) {
  const inicializacao = requireConfigured(dados.dataInicializacao, 'dataInicializacao nos dados do fluxo');
  lerData(inicializacao);
  const baseRelatorios = dados.relatorios.dataBase || inicializacao;
  return {
    inicializacao,
    liquidacao: inicializacao,
    preFechamento: somarDias(inicializacao, -1),
    fechamento: somarDias(inicializacao, -1),
    cargaBacen: dados.cargaBacen.dataReferencia || somarDias(inicializacao, -1),
    relatorio3040: ultimoDiaDoMes(baseRelatorios),
    relatorio3044: proximoDiaUtil(somarDias(baseRelatorios, 5)),
    relatorio3050: proximoDiaUtil(somarDias(baseRelatorios, 5)),
  };
}
