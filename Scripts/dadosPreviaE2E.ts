import padrao from '../Data/data.json' with { type: 'json' };
import { type FluxoData } from './fluxoData';
import { type TipoRelatorio, type DadosRelatorio } from '../Workflows/15-17-ObterRelatoriosWorkflow';

// Usa os padrões de Data/data.json sem sobrescrever os parâmetros desta execução.
export function obterDadosPreviaE2E(fluxo: FluxoData) {
  return {
    baixa: fluxo.backoffice.previa ?? padrao.backoffice.previa,
    baixaAutomatica: fluxo.baixaAutomatica?.previa ?? padrao.baixaAutomatica.previa,
    consultaBaixaAutomatica: fluxo.consultaBaixaAutomatica?.previa ?? padrao.consultaBaixaAutomatica.previa,
    preFechamento: fluxo.preFechamento.previa ?? padrao.preFechamento.previa,
    fechamento: fluxo.fechamento.previa ?? padrao.fechamento.previa,
    aberturaContabil: fluxo.aberturaContabil?.previa ?? padrao.aberturaContabil.previa,
    cargaBacen: fluxo.cargaBacen.previa ?? padrao.cargaBacen.previa,
    relatorio: (tipo: TipoRelatorio): DadosRelatorio => ({
      ...(fluxo.relatorios[tipo].previa ?? padrao.relatorios[tipo].previa),
      empresa: fluxo.relatorios.empresa,
      produto: fluxo.relatorios.produto,
    }),
  };
}
