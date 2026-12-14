import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { FluxoCompletoFuncoesWorkflow } from '../Workflows/FluxoCompletoFuncoesWorkflow';
import { criarValidacoesPreviaFluxoFuncoes } from './Validacoes/FluxoPreviaValidacoes';

test('Fluxo Funções conectado - dados individuais e captura de parâmetros, sem CMD', { tag: ['@fluxoCompleto'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * (80 + fluxo.baixas.length * 8));
  const workflow = new FluxoCompletoFuncoesWorkflow(portal, ambiente, fluxo);
  try {
    const resultado = await workflow.executar(criarValidacoesPreviaFluxoFuncoes(ambiente, fluxo));
    if (fluxo.executar.proposta || fluxo.executar.baixa || fluxo.e2e?.baixaAutomatica !== false) {
      expect(resultado.numeroProposta).not.toBe('');
    }
    for (const baixa of resultado.baixas) {
      expect(baixa.numeroProposta).toBe(resultado.numeroProposta);
      expect(baixa.confirmada).toBe(true);
    }
    for (const consulta of resultado.consultasBaixa) expect(consulta.numeroProposta).toBe(resultado.numeroProposta);
    if (resultado.baixaAutomatica) expect(resultado.baixaAutomatica.numeroProposta).toBe(resultado.numeroProposta);
    if (fluxo.executar.baixa) expect(resultado.baixas).toHaveLength(fluxo.baixas.length);
    expect(resultado.relatorios).toHaveLength(fluxo.executar.relatorios.length);
    expect(resultado.contexto.etapas.find(etapa => etapa.etapa === '02-CMD')?.situacao).toBe('ignorada');
  } finally {
    // Mantém as capturas até a etapa que falhou, sem expor credenciais nem Page.
    console.table(workflow.contextoE2E.parametros.map(({ etapa, parametro, usado, referencia, situacao }) =>
      ({ etapa, parametro, usado, referencia, situacao })));
    await test.info().attach('contexto-e2e', {
      body: Buffer.from(JSON.stringify(workflow.contextoE2E, null, 2)), contentType: 'application/json',
    });
    for (const pendencia of workflow.contextoE2E.pendencias) {
      test.info().annotations.push({ type: 'pendente', description: pendencia });
    }
  }
});
