import exemplo from '../Data/fluxo.example.json' with { type: 'json' };
import { type FluxoData } from './fluxoData';
import { type TipoRelatorio, type DadosRelatorio } from '../Workflows/15-17-ObterRelatoriosWorkflow';

// Resolve os mesmos fallbacks dos testes isolados sem sobrescrever o JSON local.
export function obterDadosPreviaE2E(fluxo: FluxoData) {
  return {
    baixa: fluxo.backoffice.previa ?? exemplo.backoffice.previa,
    baixaAutomatica: fluxo.baixaAutomatica?.previa ?? exemplo.baixaAutomatica.previa,
    consultaBaixaAutomatica: fluxo.consultaBaixaAutomatica?.previa ?? exemplo.consultaBaixaAutomatica.previa,
    preFechamento: fluxo.preFechamento.previa ?? exemplo.preFechamento.previa,
    fechamento: fluxo.fechamento.previa ?? exemplo.fechamento.previa,
    aberturaContabil: fluxo.aberturaContabil?.previa ?? exemplo.aberturaContabil.previa,
    cargaBacen: fluxo.cargaBacen.previa ?? exemplo.cargaBacen.previa,
    relatorio: (tipo: TipoRelatorio): DadosRelatorio => ({
      ...(fluxo.relatorios[tipo].previa ?? exemplo.relatorios[tipo].previa),
      empresa: fluxo.relatorios.empresa,
      produto: fluxo.relatorios.produto,
    }),
  };
}
