import { test } from '@playwright/test';
import { type EnvironmentData } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesPreviaFluxoFuncoes } from '../../Workflows/FluxoFuncoesWorkflow';
import { criarValidacoesPreviaFluxoFuncoes } from './FluxoPreviaValidacoes';
import { criarValidacoesPreviaCargaBacen, criarValidacoesPreviaRelatorio } from './BacenValidacoes';
import { validarDataCampo, validarUltimaData } from './FluxoValidacoes';
import { validarTelaContabil } from './ContabilValidacoes';
import { PreFechamentoObjects as Pre } from '../../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects as Fechamento } from '../../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { criarValidacoesConsultaBaixa } from './BaixaValidacoes';
import { comEtapasValidacao } from './etapasValidacao';

export function criarValidacoesFluxoFuncoes(ambiente: EnvironmentData, fluxo: FluxoData): ValidacoesPreviaFluxoFuncoes {
  const comuns = criarValidacoesPreviaFluxoFuncoes(ambiente, fluxo);
  return {
    ...comuns,
    consultaBaixa: (numero, dados, baixa) => comEtapasValidacao(criarValidacoesConsultaBaixa(numero, dados, fluxo.backoffice.moduloConsulta, baixa), {
      menu: 'consulta de cobrança disponível', filtro: 'operação e módulo no filtro', resultado: 'operação encontrada',
      parcelas: 'parcela/controle exatos', dados: 'Tipo/Movimento conforme bypass; referência da baixa capturada',
    }),
    preFechamento: dados => page => test.step('Validar - data exata do pré-fechamento antes de confirmar', async () => {
      await validarTelaContabil(page, 'preFechamento', fluxo.backoffice.ativo);
      await validarDataCampo(page, Pre.inputDataPreFechametno, dados.data);
    }),
    fechamento: dados => page => test.step('Validar - data exata do fechamento antes de confirmar', async () => {
      await validarTelaContabil(page, 'fechamento', fluxo.backoffice.ativo);
      await validarDataCampo(page, Fechamento.inputDataFechametno, dados.data);
    }),
    conferirPreFechamento: data => page => test.step('Validar - último pré-fechamento atualizado para a data enviada', async () => {
      await validarUltimaData(page, Pre.elDataUltimoPreFechamento, data);
    }),
    conferirFechamento: data => page => test.step('Validar - último fechamento atualizado para a data enviada', async () => {
      await validarUltimaData(page, Fechamento.elDataUltimoFechamento, data);
    }),
    cargaBacen: data => criarValidacoesPreviaCargaBacen(data, false),
    relatorio: (tipo, dados) => criarValidacoesPreviaRelatorio(tipo, dados, false),
  };
}
