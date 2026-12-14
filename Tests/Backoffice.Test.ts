import { test } from './fixtures';
import { expect } from '@playwright/test';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { DarBaixaPropostaWorkflow } from '../Workflows/05-DarBaixaPropostaWorkflow';
import { criarValidacoesBaixaConfirmada } from './Validacoes/BaixaValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Confirmar quatro tipos de baixa nas parcelas 001 a 004', { tag: ['@backoffice', '@baixa'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 24);
  const previa = fluxo.backoffice.previa ?? dadosExemplo.backoffice.previa;
  const home = new HomeWorkflow(portal, ambiente, true);
  const resultados = [];
  for (const [indice, dados] of fluxo.baixas.entries()) {
    const resultado = await test.step('Baixar parcela ' + dados.parcela + ' - ' + dados.tipo, async () => {
      const page = await home.acessarModulo('backoffice', { refazerLogin: indice > 0 });
      return new DarBaixaPropostaWorkflow(page, fluxo.backoffice.ativo).executar(
        previa.numeroProposta, previa.dataLiquidacao, dados,
        criarValidacoesBaixaConfirmada(previa.numeroProposta, previa.dataLiquidacao, dados));
    });
    resultados.push(resultado);
  }
  expect(resultados.map(resultado => resultado.parcela)).toEqual(['001', '002', '003', '004']);
  for (const resultado of resultados) expect(resultado.confirmada).toBe(true);
});
