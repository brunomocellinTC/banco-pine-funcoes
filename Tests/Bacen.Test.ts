import { test } from './fixtures';
import { type FluxoData } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { EnviarCargaBacenWorkflow } from '../Workflows/14-EnviarCargaBacenWorkflow';
import { ObterRelatoriosWorkflow, type TipoRelatorio, type DadosRelatorio } from '../Workflows/15-17-ObterRelatoriosWorkflow';
import { criarValidacoesPreviaCargaBacen, criarValidacoesPreviaRelatorio } from './Validacoes/BacenValidacoes';
import dadosPadrao from '../Data/data.json' with { type: 'json' };
import { confirmarExecucaoIsolada } from '../Scripts/processamento';

test(confirmarExecucaoIsolada ? 'Confirmar Carga Bacen mensal' : 'Preparar Carga Bacen mensal, sem confirmar', { tag: ['@cargaBacen'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const data = (confirmarExecucaoIsolada && fluxo.completo?.dataReferenciaBacen) || (fluxo.cargaBacen.previa ?? dadosPadrao.cargaBacen.previa).dataReferencia;
  const validar = criarValidacoesPreviaCargaBacen(data, !confirmarExecucaoIsolada);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
  const workflow = new EnviarCargaBacenWorkflow(page);
  if (confirmarExecucaoIsolada) await workflow.confirmar(data, validar, fluxo.cargaBacen);
  else await workflow.preparar(data, validar);
});

function dadosPrevia(tipo: TipoRelatorio, fluxo: FluxoData): DadosRelatorio {
  const previa: { data: string; dataInicial?: string } = fluxo.relatorios[tipo].previa ?? dadosPadrao.relatorios[tipo].previa;
  const completo = confirmarExecucaoIsolada ? fluxo.completo?.relatorios?.[tipo] : undefined;
  return {
    ...previa,
    data: completo?.data || previa.data,
    dataInicial: completo?.dataInicial || previa.dataInicial,
    empresa: fluxo.relatorios.empresa,
    produto: fluxo.relatorios.produto,
  };
}

for (const tipo of ['3040', '3044', '3050'] as TipoRelatorio[]) {
  test((confirmarExecucaoIsolada ? 'Confirmar relatório ' : 'Preparar relatório ') + tipo + (confirmarExecucaoIsolada ? '' : ', sem confirmar'), { tag: ['@relatorio' + tipo] }, async ({ portal, ambiente, fluxo }) => {
    test.setTimeout(TIMEOUT_BASE * 4);
    const dados = dadosPrevia(tipo, fluxo);
    const validar = criarValidacoesPreviaRelatorio(tipo, dados, !confirmarExecucaoIsolada);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
    const workflow = new ObterRelatoriosWorkflow(page);
    if (confirmarExecucaoIsolada) await workflow.confirmar(tipo, dados, validar, fluxo.relatorios[tipo]);
    else await workflow.preparar(tipo, dados, validar);
  });
}

test(confirmarExecucaoIsolada ? 'Confirmar relatórios 3040, 3044 e 3050 em sequência' : 'Preparar relatórios 3040, 3044 e 3050 em sequência, sem confirmar', { tag: ['@relatorios'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 12);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
  const cenarios = (['3040', '3044', '3050'] as TipoRelatorio[]).map(tipo => ({ tipo, dados: dadosPrevia(tipo, fluxo) }));
  if (confirmarExecucaoIsolada) {
    for (const { tipo, dados } of cenarios) {
      await test.step('Confirmar relatório ' + tipo, async () => {
        const pagina = await new HomeWorkflow(portal, ambiente, true).acessarModulo('bacen');
        await new ObterRelatoriosWorkflow(pagina).confirmar(tipo, dados, criarValidacoesPreviaRelatorio(tipo, dados, false), fluxo.relatorios[tipo]);
      });
    }
    return;
  }
  await new ObterRelatoriosWorkflow(page).prepararEmSequencia(cenarios, criarValidacoesPreviaRelatorio);
});
