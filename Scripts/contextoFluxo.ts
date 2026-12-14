import { type DadosBaixa, obterDatasFluxo } from './fluxoData';

export type RegistroBaixa = {
  dados: DadosBaixa;
  parcela: string;
  controle: string;
  tipo: string;
  valorPago?: string;
  valorPagoComparar: string;
  dataLiquidacao: string;
  confirmada?: boolean;
  consulta?: { parcela: string; controle: string; tipo: string; movimento: string };
};

export type ContextoProposta = {
  numero: string;
  codigoSistema: string;
  dataInicializacao: string;
  baixas: RegistroBaixa[];
};

export type ContextoSistema = {
  codigo: string;
  ativo: string;
  dataInicializacao: string;
  datas: ReturnType<typeof obterDatasFluxo>;
  propostas: Record<string, ContextoProposta>;
  preFechamento?: { dataSolicitada: string; ultimaData: string };
  fechamento?: { dataSolicitada?: string; ultimaData: string };
  cargaBacen?: { dataReferencia: string; ultimasCargas: Record<string, string> };
  consultaBaixaAutomatica?: { numeroProposta?: string; dataReferencia: string; dataInicial: string;
    dataFinal: string; roteiro: string; resultado: string };
};

export type ContextoExecucao = { sistemas: Record<string, ContextoSistema> };

export function criarContextoSistema(codigo: string, ativo: string, dataInicializacao: string): ContextoSistema {
  return { codigo, ativo, dataInicializacao, datas: obterDatasFluxo(dataInicializacao), propostas: {} };
}

export function associarProposta(sistema: ContextoSistema, numero: string): ContextoProposta {
  return sistema.propostas[numero] ??= {
    numero, codigoSistema: sistema.codigo, dataInicializacao: sistema.dataInicializacao, baixas: [],
  };
}
