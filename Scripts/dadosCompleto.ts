import { type FluxoData, obterDatasRelatorios, obterDadosConsultaBaixaAutomatica } from './fluxoData';
import { type ContextoSistema } from './contextoFluxo';
import { type TipoRelatorio, type DadosRelatorio } from '../Workflows/15-17-ObterRelatoriosWorkflow';
import { lerData, somarDias } from './dates';

export function obterDadosCompleto(fluxo: FluxoData, sistema: ContextoSistema, referenciaCarga?: string) {
  const configurado = fluxo.completo;
  const referencia = referenciaCarga || configurado?.dataReferenciaBacen || sistema.fechamento?.ultimaData || sistema.datas.fechamento;
  const datas = obterDatasRelatorios(referencia);
  const liquidacao = configurado?.dataLiquidacao || sistema.datas.liquidacao;
  const dataBase = configurado?.dataBase || somarDias(sistema.dataInicializacao, -1);
  const preFechamento = configurado?.dataPreFechamento || sistema.datas.preFechamento;
  const fechamento = configurado?.dataFechamento || sistema.preFechamento?.ultimaData || sistema.datas.fechamento;
  [referencia, liquidacao, dataBase, preFechamento, fechamento].forEach(lerData);
  return {
    dataBase,
    baixa: { numeroProposta: fluxo.numeroProposta, dataLiquidacao: liquidacao },
    // Vencimentos não são inferidos do prazo: a extensão automática exige a massa configurada.
    baixaAutomatica: { ...fluxo.baixaAutomatica!.previa!, dataLancamento: liquidacao },
    consultaBaixaAutomatica: obterDadosConsultaBaixaAutomatica(liquidacao, fluxo.consultaBaixaAutomatica?.previa?.roteiro),
    preFechamento: { data: preFechamento, ultimaData: '' },
    fechamento: { data: fechamento, ultimaData: '' },
    aberturaContabil: { data: sistema.fechamento?.ultimaData || fechamento },
    cargaBacen: { dataReferencia: referencia },
    relatorio: (tipo: TipoRelatorio): DadosRelatorio => {
      const ajustes = configurado?.relatorios?.[tipo];
      const data = ajustes?.data || datas[('relatorio' + tipo) as keyof typeof datas];
      const dataInicial = tipo === '3040' ? undefined : ajustes?.dataInicial || referencia;
      lerData(data);
      if (dataInicial) lerData(dataInicial);
      return { data, dataInicial, empresa: fluxo.relatorios.empresa, produto: fluxo.relatorios.produto };
    },
  };
}
