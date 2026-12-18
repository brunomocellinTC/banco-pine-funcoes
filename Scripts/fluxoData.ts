import { readFileSync } from 'node:fs';
import { requireConfigured } from './environment';
import { lerData, proximoDiaUtil, somarDias, ultimoDiaDoMes } from './dates';
import { BaixaDePropostaObjects } from '../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaObjects';
import { ConsultaBaixaDeParcelaObjects } from '../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelasObjects';

export type DadosBaixa = {
  tipo: string;
  parcela: string;
  controle: string;
  valorPago: string;
  valorPagoEsperado?: string;
  tipoEsperado?: string;
  movimentoEsperado?: string;
};

export type DadosProcessamento = {
  textoSucesso: string;
  seletorOk?: string;
};

export type DadosPreviaContabil = {
  previa?: { ultimaData: string; data: string };
};

export type DadosPreviaBaixaAutomatica = {
  dataInicial: string;
  dataFinal: string;
  dataLancamento: string;
  numeroProposta: string;
  parcela: string;
  codigoOrigem: string;
  codigoHistoricoFinanceiro: string;
  codigoLocalRecebimento: string;
};

export type DadosConsultaBaixaAutomatica = {
  data: string;
  dataInicial: string;
  dataFinal: string;
  roteiro: string;
};

export type DadosProposta = {
  produto: string;
  dataBase: string;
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
  completo?: {
    dataBase?: string; dataLiquidacao?: string; dataPreFechamento?: string; dataFechamento?: string;
    dataReferenciaBacen?: string;
    relatorios?: Partial<Record<'3040' | '3044' | '3050', { data?: string; dataInicial?: string }>>;
  };
  dataInicializacao: string;
  numeroProposta: string;
  backoffice: { ativo: string; moduloConsulta: string; previa?: { numeroProposta: string; dataLiquidacao: string };
    consultaPrevia?: { numeroProposta: string } };
  cotacao: { indexador: string; taxa: string };
  proposta: DadosProposta;
  consultaProposta?: { numeroProposta: string };
  inicializacao: { executar: boolean; diretorio: string; executavel: string; codigoBackoffice: string; limparErroAnterior: boolean };
  baixas: DadosBaixa[];
  baixaAutomatica?: { previa?: DadosPreviaBaixaAutomatica };
  consultaBaixaAutomatica?: { previa?: DadosConsultaBaixaAutomatica };
  preFechamento: DadosProcessamento & DadosPreviaContabil;
  fechamento: DadosProcessamento & DadosPreviaContabil;
  aberturaContabil?: { previa?: { data: string } };
  e2e?: { baixaAutomatica?: boolean; aberturaContabil?: boolean; consultarTodasParcelas?: boolean };
  cargaBacen: DadosProcessamento & { alertaRequisicao: string; previa?: { dataReferencia: string } };
  relatorios: { empresa: string; produto: string; codigoProduto: string;
    '3040': DadosProcessamento & { previa?: { data: string; dataInicial?: string } };
    '3044': DadosProcessamento & { previa?: { data: string; dataInicial?: string } };
    '3050': DadosProcessamento & { previa?: { data: string; dataInicial?: string } } };
  executar: { cotacao: boolean; proposta: boolean; baixa: boolean; consultaBaixaAutomatica?: boolean; preFechamento: boolean;
    fechamento: boolean; cargaBacen: boolean; relatorios: Array<'3040' | '3044' | '3050'> };
};

export function getFluxoData(): FluxoData {
  const file = new URL('../Data/data.json', import.meta.url);
  const { baseURL, login, home, ...dados } = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''));
  return { ...dados, baixas: montarCenariosBaixa(dados.baixas) };
}

// Uma combinação por posição: parcela 001/tipo 0, 002/tipo 1, 003/tipo 2, 004/tipo 3.
export function montarCenariosBaixa(ajustes: Partial<DadosBaixa>[] = []): DadosBaixa[] {
  const tipos = BaixaDePropostaObjects.optionsTipoDeBaixaArray;
  const parcelas = BaixaDePropostaObjects.textInputParcela;
  if (tipos.length !== parcelas.length) throw new Error('Cada tipo de baixa deve ter uma parcela correspondente no Objects.');
  return tipos.map((tipo, indice) => {
    const ajuste = { ...ajustes[indice] };
    // Placeholders de um JSON antigo não substituem trechos já definidos no Objects.
    for (const campo of ['tipoEsperado', 'movimentoEsperado', 'valorPagoEsperado'] as const) {
      if (ajuste[campo]?.includes('<PREENCHER')) delete ajuste[campo];
    }
    return {
      tipo,
      parcela: parcelas[indice],
      controle: ConsultaBaixaDeParcelaObjects.textControleParcela,
      valorPago: BaixaDePropostaObjects.textValorPago,
      tipoEsperado: ConsultaBaixaDeParcelaObjects.textTipoParcelaPorBaixa[indice],
      ...ajuste,
    };
  });
}

export function obterDatasFluxo(dataCapturada: string) {
  const inicializacao = requireConfigured(dataCapturada, 'data de inicialização capturada na interface');
  lerData(inicializacao);
  return {
    inicializacao,
    liquidacao: inicializacao,
    preFechamento: somarDias(inicializacao, -1),
    fechamento: somarDias(inicializacao, -1),
  };
}

export function obterDadosConsultaBaixaAutomatica(dataCapturada: string, roteiro = '13_1'): DadosConsultaBaixaAutomatica {
  lerData(dataCapturada);
  return { data: dataCapturada, dataInicial: somarDias(dataCapturada, -2), dataFinal: dataCapturada, roteiro };
}

export function obterDatasRelatorios(dataReferenciaCapturada: string) {
  lerData(dataReferenciaCapturada);
  return {
    relatorio3040: ultimoDiaDoMes(dataReferenciaCapturada),
    relatorio3044: proximoDiaUtil(somarDias(dataReferenciaCapturada, 5)),
    relatorio3050: proximoDiaUtil(somarDias(dataReferenciaCapturada, 5)),
  };
}
