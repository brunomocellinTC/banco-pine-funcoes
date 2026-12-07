import { test } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { PreFechamentoWorkflow } from '../Workflows/PreFechamentoWorkflow';
import { FechamentoWorkflow } from '../Workflows/FechamentoWorkflow';
import { PreFechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { validarDataCampo, validarUltimaData } from './Validacoes/FluxoValidacoes';
import dadosExemplo from '../Data/fluxo.example.json' with { type: 'json' };

test('Validar pré-fechamento e sua consulta, sem confirmar', { tag: ['@preFechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const workflow = new PreFechamentoWorkflow(page, fluxo.backoffice.ativo);
  const esperado = fluxo.preFechamento.previa ?? dadosExemplo.preFechamento.previa;
  const previa = await workflow.preparar(async pagina => {
    await validarUltimaData(pagina, PreFechamentoObjects.elDataUltimoPreFechamento, esperado.ultimaData);
    await validarDataCampo(pagina, PreFechamentoObjects.inputDataPreFechametno, esperado.data);
  });
  await workflow.conferir(previa.ultimaDataAnterior,
    pagina => validarUltimaData(pagina, PreFechamentoObjects.elDataUltimoPreFechamento, previa.ultimaDataAnterior),
    '03 - Reabrir e conferir que o último pré-fechamento permanece igual');
});

test('Validar fechamento e sua consulta, sem confirmar', { tag: ['@fechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const workflow = new FechamentoWorkflow(page, fluxo.backoffice.ativo);
  const esperado = fluxo.fechamento.previa ?? dadosExemplo.fechamento.previa;
  const previa = await workflow.preparar(async pagina => {
    await validarUltimaData(pagina, FechamentoObjects.elDataUltimoFechamento, esperado.ultimaData);
    await validarDataCampo(pagina, FechamentoObjects.inputDataFechametno, esperado.data);
  });
  await workflow.conferir(previa.ultimaDataAnterior,
    pagina => validarUltimaData(pagina, FechamentoObjects.elDataUltimoFechamento, previa.ultimaDataAnterior),
    '03 - Reabrir e conferir que o último fechamento permanece igual');
});
