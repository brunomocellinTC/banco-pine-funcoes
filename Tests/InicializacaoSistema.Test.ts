import { test, expect } from '@playwright/test';
import { getFluxoData, obterDatasFluxo } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { InicializacaoSistemaWorkflow } from '../Workflows/InicializacaoSistemaWorkflow';

test('Inicializar sistema por CMD', { tag: ['@inicializacao'] }, async () => {
  const fluxo = getFluxoData();
  test.skip(!fluxo.inicializacao.executar, 'Inicialização por CMD desativada nos dados; requer acesso ao diretório do executável.');
  test.setTimeout(TIMEOUT_BASE * 2);
  const datas = obterDatasFluxo(fluxo);
  await new InicializacaoSistemaWorkflow(fluxo.inicializacao).executar(datas.inicializacao, async resultado => {
    expect(resultado.data).toBe(datas.inicializacao);
    expect(resultado.codigoBackoffice).toBe(fluxo.inicializacao.codigoBackoffice);
  });
});
