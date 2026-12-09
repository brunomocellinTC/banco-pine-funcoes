import { test, expect } from './fixtures';
import { requireConfigured } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { ConsultarPropostaWorkflow } from '../Workflows/04-ConsultarPropostaWorkflow';
import { criarValidacoesConsultaProposta } from './Validacoes/PropostaValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Consultar proposta existente', { tag: ['@consultaProposta'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const numero = requireConfigured(fluxo.consultaProposta?.numeroProposta ?? dadosExemplo.consultaProposta.numeroProposta, 'consultaProposta.numeroProposta');
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('proposta');
  const resultado = await new ConsultarPropostaWorkflow(page).executar(numero, criarValidacoesConsultaProposta(numero));
  expect(resultado.numeroDaProposta).toBe(numero);
});
