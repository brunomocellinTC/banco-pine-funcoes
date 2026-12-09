import { test, expect } from '@playwright/test';
import { getFluxoData } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { InicializacaoSistemaWorkflow } from '../Workflows/02-InicializacaoSistemaWorkflow';

test('Inicializar sistema por CMD', { tag: ['@inicializacao'] }, async () => {
  const fluxo = getFluxoData();
  test.skip(!fluxo.inicializacao.executar, 'Inicialização por CMD desativada nos dados; requer acesso ao diretório do executável.');
  test.setTimeout(TIMEOUT_BASE * 2);
  await new InicializacaoSistemaWorkflow(fluxo.inicializacao).executar(fluxo.dataInicializacao, async resultado => {
    expect(resultado.data).toBe(fluxo.dataInicializacao);
    expect(resultado.codigoBackoffice).toBe(fluxo.inicializacao.codigoBackoffice);
  });
});
