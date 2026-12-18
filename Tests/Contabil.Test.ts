import { test, expect } from './fixtures';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { HomeWorkflow } from '../Workflows/HomeWorkflow';
import { RealizarPreFechamentoWorkflow } from '../Workflows/09-RealizarPreFechamentoWorkflow';
import { RealizarFechamentoWorkflow } from '../Workflows/11-RealizarFechamentoWorkflow';
import { PreFechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects } from '../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { validarUltimaData } from './Validacoes/FluxoValidacoes';
import { validarPreviaContabil, validarTelaContabil } from './Validacoes/ContabilValidacoes';
import dadosPadrao from '../Data/data.json' with { type: 'json' };
import { AberturaContabilWorkflow, type ValidacoesAberturaContabil } from '../Workflows/13-AberturaContabilWorkflow';
import { AberturaContabilObjects } from '../PageObjects/WebCorporateContabilIFRS/aberturaContabil/AberturaContabilObjects';
import { confirmarExecucaoIsolada } from '../Scripts/processamento';
import { criarValidacoesFluxoFuncoes } from './Validacoes/FluxoCompletoValidacoes';
import { ConferirPreFechamentoWorkflow } from '../Workflows/10-ConferirPreFechamentoWorkflow';
import { ConferirFechamentoWorkflow } from '../Workflows/12-ConferirFechamentoWorkflow';

test(confirmarExecucaoIsolada ? 'Confirmar pré-fechamento e conferir última data' : 'Validar pré-fechamento e sua consulta, sem confirmar', { tag: ['@preFechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const workflow = new RealizarPreFechamentoWorkflow(page, fluxo.backoffice.ativo);
  const esperado = fluxo.preFechamento.previa ?? dadosPadrao.preFechamento.previa;
  if (confirmarExecucaoIsolada) {
    const data = fluxo.completo?.dataPreFechamento || esperado.data;
    const validar = criarValidacoesFluxoFuncoes(ambiente, fluxo);
    await workflow.confirmar(data, validar.preFechamento({ data, ultimaData: '' }), fluxo.preFechamento);
    const pagina = await new HomeWorkflow(portal, ambiente, true).acessarModulo('contabil');
    await new ConferirPreFechamentoWorkflow(pagina, fluxo.backoffice.ativo).executar(data, validar.conferirPreFechamento(data), false);
    return;
  }
  const previa = await workflow.preparar(async pagina => {
    await validarPreviaContabil(pagina, 'preFechamento', fluxo.backoffice.ativo, esperado.data);
  }, esperado.data);
  await workflow.conferir(previa.ultimaDataAnterior,
    async pagina => {
      await validarTelaContabil(pagina, 'preFechamento', fluxo.backoffice.ativo);
      await validarUltimaData(pagina, PreFechamentoObjects.elDataUltimoPreFechamento, previa.ultimaDataAnterior);
    },
    '03 - Reabrir e conferir que o último pré-fechamento permanece igual');
});

test(confirmarExecucaoIsolada ? 'Confirmar fechamento e conferir última data' : 'Validar fechamento e sua consulta, sem confirmar', { tag: ['@fechamento'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const workflow = new RealizarFechamentoWorkflow(page, fluxo.backoffice.ativo);
  const esperado = fluxo.fechamento.previa ?? dadosPadrao.fechamento.previa;
  if (confirmarExecucaoIsolada) {
    const data = fluxo.completo?.dataFechamento || esperado.data;
    const validar = criarValidacoesFluxoFuncoes(ambiente, fluxo);
    await workflow.confirmar(data, validar.fechamento({ data, ultimaData: '' }), fluxo.fechamento);
    const pagina = await new HomeWorkflow(portal, ambiente, true).acessarModulo('contabil');
    await new ConferirFechamentoWorkflow(pagina, fluxo.backoffice.ativo).executar(data, validar.conferirFechamento(data), false);
    return;
  }
  const previa = await workflow.preparar(async pagina => {
    await validarPreviaContabil(pagina, 'fechamento', fluxo.backoffice.ativo, esperado.data);
  }, esperado.data);
  await workflow.conferir(previa.ultimaDataAnterior,
    async pagina => {
      await validarTelaContabil(pagina, 'fechamento', fluxo.backoffice.ativo);
      await validarUltimaData(pagina, FechamentoObjects.elDataUltimoFechamento, previa.ultimaDataAnterior);
    },
    '03 - Reabrir e conferir que o último fechamento permanece igual');
});

test(confirmarExecucaoIsolada ? 'Confirmar abertura contábil (exceção)' : 'Conferir data da abertura contábil, sem confirmar', { tag: ['@aberturaContabil'] }, async ({ portal, ambiente, fluxo }) => {
  test.setTimeout(TIMEOUT_BASE * 4);
  const esperado = fluxo.aberturaContabil?.previa ?? dadosPadrao.aberturaContabil.previa;
  const page = await new HomeWorkflow(portal, ambiente).acessarModulo('contabil');
  const workflow = new AberturaContabilWorkflow(page, fluxo.backoffice.ativo);
  const validar: ValidacoesAberturaContabil = {
    menu: async pagina => {
      await expect(pagina).toHaveURL(url => url.pathname === AberturaContabilObjects.pathAberturaContabil);
    },
    data: async (pagina, data) => {
      expect(data).toBe(esperado.data);
    },
  };
  if (confirmarExecucaoIsolada) await workflow.confirmar(validar);
  else await workflow.preparar(validar);
});
