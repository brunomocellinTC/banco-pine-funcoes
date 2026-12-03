import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { FluxoFuncoesWorkflow } from '../Workflows/FluxoFuncoesWorkflow';
import { criarValidacoesFluxoFuncoes } from './Validacoes/FluxoFuncoesValidacoes';

test('Fluxo Funções conectado - etapas implementadas', { tag: ['@fluxoCompleto'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * (17 + fluxo.baixas.length * 4));
  const validar = criarValidacoesFluxoFuncoes(ambiente, fluxo);
  const resultado = await new FluxoFuncoesWorkflow(portal, ambiente, fluxo).executar(validar);
  if (fluxo.executar.proposta || fluxo.executar.baixa) expect(resultado.numeroProposta).not.toBe('');
  if (fluxo.executar.baixa) expect(resultado.baixas).toHaveLength(fluxo.baixas.length);
  expect(resultado.relatorios).toHaveLength(fluxo.executar.relatorios.length);
  for (const pendencia of resultado.pendencias) {
    test.info().annotations.push({ type: 'pendente', description: pendencia + ': ainda TODO no roteiro.' });
  }
});
