import { test } from './fixtures';
import { type FluxoData } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { CargaBacenWorkflow } from '../Workflows/CargaBacenWorkflow';
import { RelatorioWorkflow, type TipoRelatorio, type DadosRelatorio } from '../Workflows/RelatorioWorkflow';
import { criarValidacoesPreviaCargaBacen, criarValidacoesPreviaRelatorio } from './Validacoes/BacenValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Preparar Carga Bacen mensal, sem confirmar', { tag: ['@cargaBacen'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const data = (fluxo.cargaBacen.previa ?? dadosExemplo.cargaBacen.previa).dataReferencia;
  const validar = criarValidacoesPreviaCargaBacen(data);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
  await new CargaBacenWorkflow(page).preparar(data, validar, true);
});

function dadosPrevia(tipo: TipoRelatorio, fluxo: FluxoData): DadosRelatorio {
  return {
    ...(fluxo.relatorios[tipo].previa ?? dadosExemplo.relatorios[tipo].previa),
    empresa: fluxo.relatorios.empresa,
    produto: fluxo.relatorios.produto,
  };
}

for (const tipo of ['3040', '3044', '3050'] as TipoRelatorio[]) {
  test('Preparar relatório ' + tipo + ', sem confirmar', { tag: ['@relatorio' + tipo] }, async ({ portal, ambiente, fluxo }) => {
    test.setTimeout(TIMEOUT_BASE * 4);
    const dados = dadosPrevia(tipo, fluxo);
    const validar = criarValidacoesPreviaRelatorio(tipo, dados);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
    await new RelatorioWorkflow(page).preparar(tipo, dados, validar);
  });
}

test('Preparar relatórios 3040, 3044 e 3050 em sequência, sem confirmar', { tag: ['@relatorios'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 12);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
  const cenarios = (['3040', '3044', '3050'] as TipoRelatorio[]).map(tipo => ({ tipo, dados: dadosPrevia(tipo, fluxo) }));
  await new RelatorioWorkflow(page).prepararEmSequencia(cenarios, criarValidacoesPreviaRelatorio);
});
