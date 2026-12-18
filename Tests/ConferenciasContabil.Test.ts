import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { ConferirPreFechamentoWorkflow } from '../Workflows/10-ConferirPreFechamentoWorkflow';
import { ConferirFechamentoWorkflow } from '../Workflows/12-ConferirFechamentoWorkflow';
import { PreFechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { validarUltimaData } from './Validacoes/FluxoValidacoes';
import dadosPadrao from '../Data/data.json' with { type: 'json' };
import { confirmarExecucaoIsolada } from '../Scripts/processamento';

test('Conferir último pré-fechamento isoladamente', { tag: ['@conferirPreFechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const previa = fluxo.preFechamento.previa ?? dadosPadrao.preFechamento.previa;
  const data = confirmarExecucaoIsolada ? fluxo.completo?.dataPreFechamento || previa.data : previa.ultimaData;
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const resultado = await new ConferirPreFechamentoWorkflow(page, fluxo.backoffice.ativo).executar(data,
    pagina => validarUltimaData(pagina, PreFechamentoObjects.elDataUltimoPreFechamento, data));
  expect(resultado.ultimaData).toBe(data);
});

test('Conferir último fechamento isoladamente', { tag: ['@conferirFechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const previa = fluxo.fechamento.previa ?? dadosPadrao.fechamento.previa;
  const data = confirmarExecucaoIsolada ? fluxo.completo?.dataFechamento || previa.data : previa.ultimaData;
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const resultado = await new ConferirFechamentoWorkflow(page, fluxo.backoffice.ativo).executar(data,
    pagina => validarUltimaData(pagina, FechamentoObjects.elDataUltimoFechamento, data));
  expect(resultado.ultimaData).toBe(data);
});
