import { test } from './fixtures';
import { requireConfigured } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { InicializarTaxasWorkflow } from '../Workflows/01-InicializarTaxasWorkflow';
import { criarValidacoesCotacao } from './Validacoes/CotacaoValidacoes';
import { confirmarExecucaoIsolada } from '../Scripts/processamento';

test(confirmarExecucaoIsolada ? 'Confirmar inclusão de cotação' : 'Preparar inclusão de cotação, sem confirmar', { tag: ['@cotacao'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  requireConfigured(fluxo.cotacao.indexador, 'cotacao.indexador');
  requireConfigured(fluxo.cotacao.taxa, 'cotacao.taxa');
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('tabelas');
  await new InicializarTaxasWorkflow(page).executar(fluxo.cotacao, criarValidacoesCotacao(fluxo.cotacao), confirmarExecucaoIsolada);
});
