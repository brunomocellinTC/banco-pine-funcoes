import { test } from './fixtures';
import { requireConfigured } from '../Scripts/environment';
import { associarProposta } from '../Scripts/contextoFluxo';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { BaixaPropostaWorkflow } from '../Workflows/BaixaPropostaWorkflow';
import { ConsultaBaixaWorkflow } from '../Workflows/ConsultaBaixaWorkflow';
import { criarValidacoesBaixa, criarValidacoesConsultaBaixa } from './Validacoes/BaixaValidacoes';

test('Dar todas as baixas e depois consultar parcelas de proposta existente', { tag: ['@backoffice', '@baixa'] }, async ({ portal, ambiente, fluxo, sistema }) => {
  test.setTimeout(TIMEOUT_BASE * Math.max(4, fluxo.baixas.length * 4));
  const numero = requireConfigured(fluxo.numeroProposta, 'numeroProposta para teste isolado');
  if (!fluxo.baixas.length) throw new Error('Configure pelo menos uma baixa no Objects.');
  const proposta = associarProposta(sistema, numero);
  for (const dados of fluxo.baixas) {
    const validarBaixa = criarValidacoesBaixa(numero, sistema.datas.liquidacao, dados);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
    const resultado = await new BaixaPropostaWorkflow(page, sistema.ativo).executar(numero, sistema.datas.liquidacao, dados, validarBaixa);
    proposta.baixas.push({
      dados, parcela: resultado.parcela, controle: resultado.controle, tipo: resultado.tipo,
      valorPagoComparar: resultado.valorPagoComparar, dataLiquidacao: resultado.dataLiquidacao,
    });
  }
  for (const registro of proposta.baixas) {
    const validarConsulta = criarValidacoesConsultaBaixa(numero, registro.dados, fluxo.backoffice.moduloConsulta, registro);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
    const consulta = await new ConsultaBaixaWorkflow(page, sistema.ativo, fluxo.backoffice.moduloConsulta)
      .executar(numero, registro.parcela, registro.controle, validarConsulta);
    registro.consulta = { parcela: consulta.parcela, controle: consulta.controle, tipo: consulta.tipo, movimento: consulta.movimento };
  }
});
