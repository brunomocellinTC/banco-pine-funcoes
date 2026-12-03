import { test, expect } from './fixtures';
import { obterDatasFluxo } from '../Scripts/fluxoData';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { WebCorporateContabilIFRSActions } from '../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';

test('Conferir inicialização do sistema no Web Corporate Contábil IFRS', { tag: ['@sistema'] }, async ({ portal, ambiente, fluxo }) => {
  const esperado = obterDatasFluxo(fluxo).inicializacao;
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const acoes = new WebCorporateContabilIFRSActions(page);
  await acoes.selecionarAtivo(fluxo.backoffice.ativo);
  await expect.poll(() => acoes.checarDtInicializacaoSistema()).toBe(esperado);
});
