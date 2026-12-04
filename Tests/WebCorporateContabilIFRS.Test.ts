import { test, expect } from './fixtures';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { WebCorporateContabilIFRSActions } from '../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';

test('Conferir inicialização do sistema no Web Corporate Contábil IFRS', { tag: ['@sistema'] }, async ({ portal, ambiente, fluxo, sistema }) => {
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const acoes = new WebCorporateContabilIFRSActions(page);
  await acoes.selecionarAtivo(fluxo.backoffice.ativo);
  await expect.poll(() => acoes.checarDtInicializacaoSistema()).toBe(sistema.dataInicializacao);
  if (fluxo.inicializacao.executar) expect(sistema.dataInicializacao).toBe(fluxo.dataInicializacao);
});
