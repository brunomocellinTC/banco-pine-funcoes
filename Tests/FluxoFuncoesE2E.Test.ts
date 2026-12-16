import { test } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { FluxoCompletoFuncoesWorkflow } from '../Workflows/FluxoCompletoFuncoesWorkflow';
import { criarValidacoesPreviaFluxoFuncoes } from './Validacoes/FluxoPreviaValidacoes';

test.describe('Fluxo Funções conectado', () => {
  let workflow: FluxoCompletoFuncoesWorkflow | undefined;

  test.beforeEach('Preparar login, home e contexto da execução', async ({ portal, ambiente, fluxo }) => {
    test.setTimeout(TIMEOUT_BASE * (80 + fluxo.baixas.length * 8));
    workflow = new FluxoCompletoFuncoesWorkflow(portal, ambiente, fluxo);
  });

  test.afterEach('Registrar parâmetros, stdout e pendências do fluxo', async () => {
    if (!workflow) return;
    // Mantém as capturas até a etapa que falhou, sem expor credenciais nem Page.
    console.table(workflow.contextoE2E.parametros.map(({ etapa, parametro, usado, referencia, situacao }) =>
      ({ etapa, parametro, usado, referencia, situacao })));
    await test.info().attach('contexto-e2e', {
      body: Buffer.from(JSON.stringify(workflow.contextoE2E, null, 2)), contentType: 'application/json',
    });
    for (const pendencia of workflow.contextoE2E.pendencias) {
      test.info().annotations.push({ type: 'pendente', description: pendencia });
    }
    workflow = undefined;
  });

  test('Fluxo Funções conectado - dados individuais e captura de parâmetros, sem CMD', { tag: ['@fluxoCompleto'] }, async ({ ambiente, fluxo }) => {
    await workflow!.executar(criarValidacoesPreviaFluxoFuncoes(ambiente, fluxo));
  });
});
