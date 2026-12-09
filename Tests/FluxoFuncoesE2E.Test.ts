import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { FluxoCompletoFuncoesWorkflow } from '../Workflows/FluxoCompletoFuncoesWorkflow';
import { criarValidacoesFluxoFuncoes } from './Validacoes/FluxoFuncoesValidacoes';

test('Fluxo Funções conectado - etapas implementadas', { tag: ['@fluxoCompleto'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * (17 + fluxo.baixas.length * 4 + (fluxo.executar.consultaBaixaAutomatica ? 6 : 0)));
  const validar = criarValidacoesFluxoFuncoes(ambiente, fluxo);
  const resultado = await new FluxoCompletoFuncoesWorkflow(portal, ambiente, fluxo).executar(validar);
  if (fluxo.executar.proposta || fluxo.executar.baixa) expect(resultado.numeroProposta).not.toBe('');
  if (fluxo.executar.baixa) {
    expect(resultado.baixas).toHaveLength(fluxo.baixas.length);
    const proposta = resultado.sistema.propostas[resultado.numeroProposta];
    expect(proposta.codigoSistema).toBe(resultado.sistema.codigo);
    expect(proposta.dataInicializacao).toBe(resultado.sistema.dataInicializacao);
    for (const registro of proposta.baixas) {
      expect(registro.consulta?.parcela).toBe(registro.parcela);
      expect(registro.consulta?.controle).toBe(registro.controle);
    }
  }
  if (resultado.sistema.cargaBacen) {
    expect(resultado.sistema.cargaBacen.dataReferencia).toBe(resultado.sistema.fechamento?.ultimaData);
  }
  if (fluxo.executar.consultaBaixaAutomatica) {
    expect(resultado.consultaBaixaAutomatica?.dataFinal).toBe(resultado.sistema.consultaBaixaAutomatica?.dataReferencia);
    expect(resultado.sistema.consultaBaixaAutomatica?.numeroProposta).toBe(resultado.numeroProposta || undefined);
  }
  expect(resultado.relatorios).toHaveLength(fluxo.executar.relatorios.length);
  for (const pendencia of resultado.pendencias) {
    test.info().annotations.push({ type: 'pendente', description: pendencia + ': ainda TODO no roteiro.' });
  }
});
