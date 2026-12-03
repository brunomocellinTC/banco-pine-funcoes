import { test } from './fixtures';
import { requireConfigured } from '../Scripts/environment';
import { obterDatasFluxo } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { BaixaPropostaWorkflow } from '../Workflows/BaixaPropostaWorkflow';
import { ConsultaBaixaWorkflow } from '../Workflows/ConsultaBaixaWorkflow';
import { criarValidacoesBaixa, criarValidacoesConsultaBaixa } from './Validacoes/BaixaValidacoes';

test('Dar baixa e consultar parcelas de proposta existente', { tag: ['@backoffice', '@baixa'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * Math.max(4, fluxo.baixas.length * 4));
  const numero = requireConfigured(fluxo.numeroProposta, 'numeroProposta para teste isolado');
  const datas = obterDatasFluxo(fluxo);
  if (!fluxo.baixas.length) throw new Error('Configure pelo menos uma baixa no arquivo do fluxo.');
  for (const dados of fluxo.baixas) {
    const validarBaixa = criarValidacoesBaixa(numero, datas.liquidacao, dados);
    const validarConsulta = criarValidacoesConsultaBaixa(numero, dados, fluxo.backoffice.moduloConsulta);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
    const resultado = await new BaixaPropostaWorkflow(page, fluxo.backoffice.ativo).executar(numero, datas.liquidacao, dados, validarBaixa);
    await new ConsultaBaixaWorkflow(resultado.page, fluxo.backoffice.ativo, fluxo.backoffice.moduloConsulta).executar(numero, dados.parcela, dados.controle, validarConsulta);
  }
});
