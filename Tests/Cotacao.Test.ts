import { test } from './fixtures';
import { requireConfigured } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { CotacaoWorkflow } from '../Workflows/CotacaoWorkflow';
import { criarValidacoesCotacao } from './Validacoes/CotacaoValidacoes';

test('Inicializar taxa por inclusão de cotação', { tag: ['@cotacao'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  requireConfigured(fluxo.cotacao.indexador, 'cotacao.indexador');
  requireConfigured(fluxo.cotacao.taxa, 'cotacao.taxa');
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('tabelas');
  await new CotacaoWorkflow(page).executar(fluxo.cotacao, criarValidacoesCotacao(fluxo.cotacao));
});
