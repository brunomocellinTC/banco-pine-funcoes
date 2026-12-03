import { test } from './fixtures';
import { obterDatasFluxo } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { CargaBacenWorkflow } from '../Workflows/CargaBacenWorkflow';
import { RelatorioWorkflow, type TipoRelatorio } from '../Workflows/RelatorioWorkflow';
import { criarValidacoesCargaBacen, criarValidacoesRelatorio } from './Validacoes/BacenValidacoes';

test('Enviar Carga Bacen e conferir conclusão', { tag: ['@cargaBacen'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const data = obterDatasFluxo(fluxo).cargaBacen;
  const validar = criarValidacoesCargaBacen(data, fluxo.cargaBacen);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
  await new CargaBacenWorkflow(page).executar(data, validar);
});

for (const tipo of ['3040', '3044', '3050'] as TipoRelatorio[]) {
  test('Gerar relatório ' + tipo, { tag: ['@relatorios', '@relatorio' + tipo] }, async ({ portal, ambiente, fluxo }) => {
    test.setTimeout(TIMEOUT_BASE * 4);
    const datas = obterDatasFluxo(fluxo);
    const data = datas[('relatorio' + tipo) as 'relatorio3040' | 'relatorio3044' | 'relatorio3050'];
    const validar = criarValidacoesRelatorio(tipo, data, fluxo.relatorios);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('bacen');
    await new RelatorioWorkflow(page).executar(tipo, { ...fluxo.relatorios, data }, validar);
  });
}
