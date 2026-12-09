import { expect, test } from '@playwright/test';
import { LoginObjects } from '../PageObjects/Login/LoginObjects';
import { getEnvironmentData, isPlaceholder } from '../Scripts/environment';
import { getFluxoData } from '../Scripts/fluxoData';
import { AberturaPropostaWorkflow } from '../Workflows/03-AberturaPropostaWorkflow';
import { criarValidacoesProposta } from './Validacoes/PropostaValidacoes';

const data = getEnvironmentData();

test.describe('Proposta', () => {
  test.skip(
    [data.login.usuario, data.login.senha, ...Object.values(LoginObjects)].some(isPlaceholder),
    'Preencha os seletores de LoginObjects e as credenciais do ambiente.',
  );

  test('Abertura e aprovação de proposta', { tag: ['@proposta', '@aberturaProposta', '@e2e'] }, async ({ page }) => {
    // Várias telas: até 9 minutos no total, mantendo a espera de cada ponto em 3 minutos.
    test.slow();
    const dados = getFluxoData().proposta;
    const workflow = new AberturaPropostaWorkflow(page, data, dados);
    const resultado = await test.step('Cadastro de proposta',
      () => workflow.executarAteAprovar(criarValidacoesProposta(workflow, data, dados)));
    expect(resultado.numeroDaOperacao).not.toBe('');
  });
});
