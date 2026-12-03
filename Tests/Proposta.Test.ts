import { expect, test } from '@playwright/test';
import { LoginObjects } from '../PageObjects/Login/LoginObjects';
import { ConsultaPropostaObjects } from '../PageObjects/Proposta/ConsultaProposta/ConsultaPropostaObjects';
import { getEnvironmentData, isPlaceholder } from '../Scripts/environment';
import { getFluxoData } from '../Scripts/fluxoData';
import { PropostaWorkflow } from '../Workflows/PropostaWorkflow';
import { ConsultaPropostaWorkflow } from '../Workflows/ConsultaPropostaWorkflow';
import { criarValidacoesProposta, criarValidacoesConsultaProposta } from './Validacoes/PropostaValidacoes';

const data = getEnvironmentData();

test.describe('Proposta', () => {
  test.skip(
    [data.login.usuario, data.login.senha, ...Object.values(LoginObjects)].some(isPlaceholder),
    'Preencha os seletores de LoginObjects e as credenciais do ambiente.',
  );

  test('Cadastrar, aprovar e consultar a proposta criada', { tag: ['@proposta', '@e2e'] }, async ({ page }) => {
    // Várias telas: até 9 minutos no total, mantendo a espera de cada ponto em 3 minutos.
    test.slow();
    const dados = getFluxoData().proposta;
    const workflow = new PropostaWorkflow(page, data, dados);
    const resultado = await test.step('Cadastro de proposta',
      () => workflow.executarAteAprovar(criarValidacoesProposta(workflow, data, dados)));
    expect(resultado.numeroDaOperacao).not.toBe('');
    const consulta = new ConsultaPropostaWorkflow(resultado.page);
    const resultadoConsulta = await test.step('Consulta da proposta criada',
      () => consulta.executar(resultado.numeroDaOperacao, criarValidacoesConsultaProposta(resultado.numeroDaOperacao)));
    expect(resultadoConsulta.numeroDaProposta).toBe(resultado.numeroDaOperacao);
    expect(resultadoConsulta.situacaoProposta).toBe(ConsultaPropostaObjects.situacaProposta[0]);
  });
});
