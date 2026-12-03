import { test } from './fixtures';
import { requireConfigured } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { ConsultaBaixaWorkflow } from '../Workflows/ConsultaBaixaWorkflow';
import { criarValidacoesConsultaBaixa } from './Validacoes/BaixaValidacoes';

test('Consultar baixas sem realizar novas baixas', { tag: ['@consultaBaixa'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const numero = requireConfigured(fluxo.numeroProposta, 'numeroProposta para consulta isolada');
  if (!fluxo.baixas.length) throw new Error('Configure pelo menos uma parcela para consulta.');
  for (const dados of fluxo.baixas) {
    const validar = criarValidacoesConsultaBaixa(numero, dados, fluxo.backoffice.moduloConsulta);
    const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
    await new ConsultaBaixaWorkflow(page, fluxo.backoffice.ativo, fluxo.backoffice.moduloConsulta).executar(numero, dados.parcela, dados.controle, validar);
  }
});
