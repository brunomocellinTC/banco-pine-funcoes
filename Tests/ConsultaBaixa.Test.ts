import { test } from './fixtures';
import { montarCenariosBaixa } from '../Scripts/fluxoData';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { ConsultarBaixaPropostaWorkflow } from '../Workflows/06-ConsultarBaixaPropostaWorkflow';
import { criarValidacoesConsultaBaixa } from './Validacoes/BaixaValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Consultar parcela 001 controle 01, com Tipo e Movimento bypassados', { tag: ['@consultaBaixa'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const numero = (fluxo.backoffice.consultaPrevia ?? dadosExemplo.backoffice.consultaPrevia).numeroProposta;
  const dados = montarCenariosBaixa()[0];
  const validar = criarValidacoesConsultaBaixa(numero, dados, fluxo.backoffice.moduloConsulta);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('backoffice');
  await new ConsultarBaixaPropostaWorkflow(page, fluxo.backoffice.ativo, fluxo.backoffice.moduloConsulta).executar(numero, dados.parcela, dados.controle, validar);
});
