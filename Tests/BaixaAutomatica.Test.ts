import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { DarBaixaAutomaticaPropostaWorkflow } from '../Workflows/07-DarBaixaAutomaticaPropostaWorkflow';
import { criarValidacoesPreviaBaixaAutomatica } from './Validacoes/BaixaAutomaticaValidacoes';
import dadosPadrao from '../Data/data.json' with { type: 'json' };

test('Preparar baixa automática de proposta, sem confirmar', { tag: ['@baixaAutomatica'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 8);
  const dados = fluxo.baixaAutomatica?.previa ?? dadosPadrao.baixaAutomatica.previa;
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
  const resultado = await new DarBaixaAutomaticaPropostaWorkflow(page, fluxo.backoffice.ativo).preparar(
    dados, criarValidacoesPreviaBaixaAutomatica(dados));
  expect(resultado.numeroProposta).toBe(dados.numeroProposta);
  expect(resultado.parcela).toBe(dados.parcela);
});
