import { test } from './fixtures';
import { obterDatasFluxo } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { PreFechamentoWorkflow } from '../Workflows/PreFechamentoWorkflow';
import { FechamentoWorkflow } from '../Workflows/FechamentoWorkflow';
import { criarValidacoesPreFechamento, criarValidacoesFechamento } from './Validacoes/ContabilValidacoes';

test('Realizar e conferir pré-fechamento', { tag: ['@preFechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const data = obterDatasFluxo(fluxo).preFechamento;
  const validar = criarValidacoesPreFechamento(data, fluxo.preFechamento.textoSucesso);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  await new PreFechamentoWorkflow(page, fluxo.backoffice.ativo).executar(data, validar);
});

test('Realizar e conferir fechamento', { tag: ['@fechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const data = obterDatasFluxo(fluxo).fechamento;
  const validar = criarValidacoesFechamento(data, fluxo.fechamento.textoSucesso);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  await new FechamentoWorkflow(page, fluxo.backoffice.ativo).executar(data, validar);
});
