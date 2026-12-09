import { test } from './fixtures';
import { expect } from '@playwright/test';
import { montarCenariosBaixa } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { DarBaixaPropostaWorkflow } from '../Workflows/05-DarBaixaPropostaWorkflow';
import { criarValidacoesPreviaBaixa } from './Validacoes/BaixaValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Calcular quatro tipos de baixa nas parcelas 001 a 004, sem confirmar', { tag: ['@backoffice', '@baixa'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 16);
  const previa = fluxo.backoffice.previa ?? dadosExemplo.backoffice.previa;
  const cenarios = montarCenariosBaixa();
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
  const resultados = await new DarBaixaPropostaWorkflow(page, fluxo.backoffice.ativo).prepararEmSequencia(
    previa.numeroProposta, previa.dataLiquidacao, cenarios,
    dados => criarValidacoesPreviaBaixa(previa.numeroProposta, previa.dataLiquidacao, dados));
  expect(resultados.map(resultado => resultado.parcela)).toEqual(['001', '002', '003', '004']);
});
