import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { ConsultarBaixaAutomaticaWorkflow } from '../Workflows/08-ConsultarBaixaAutomaticaWorkflow';
import { criarValidacoesConsultaBaixaAutomatica } from './Validacoes/ConsultaBaixaAutomaticaValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Consultar baixa automática no Duplo Controle, sem aprovar', { tag: ['@consultaBaixaAutomatica'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 6);
  const dados = fluxo.consultaBaixaAutomatica?.previa ?? dadosExemplo.consultaBaixaAutomatica.previa;
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('duploControle');
  const resultado = await new ConsultarBaixaAutomaticaWorkflow(page).executar(dados, criarValidacoesConsultaBaixaAutomatica(dados));
  expect(resultado.dataInicial).toBe(dados.dataInicial);
  expect(resultado.dataFinal).toBe(dados.dataFinal);
  if (!resultado.resultado) test.info().annotations.push({ type: 'pendente', description: 'Consulta sem registros: navegação e filtros conferidos; análise, aprovação e status Integrado ainda não mapeados.' });
});
