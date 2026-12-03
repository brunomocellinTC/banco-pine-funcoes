import { expect } from '@playwright/test';
import { CargaBacenObjects as Carga } from '../../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenObjects';
import { RelatoriosObjects as Relatorio } from '../../PageObjects/WebBacenIFRS/Relatorios/RelatoriosObjects';
import { getLocator } from '../../Scripts/actions';
import { requireConfigured } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesCargaBacen } from '../../Workflows/CargaBacenWorkflow';
import { type TipoRelatorio, type ValidacoesRelatorio } from '../../Workflows/RelatorioWorkflow';
import { conferirConfiguracaoStatus, validarDataCampo, validarStatus } from './FluxoValidacoes';

export function criarValidacoesCargaBacen(data: string, dados: FluxoData['cargaBacen']): ValidacoesCargaBacen {
  conferirConfiguracaoStatus(Carga.elStatusProcessamento, dados.textoSucesso);
  requireConfigured(Carga.elConfirmacaoRequisicao, 'seletor da confirmação de requisição da carga');
  requireConfigured(Carga.btnOkRequisicao, 'seletor do Ok da requisição da carga');
  return {
    menu: async page => { await expect(getLocator(page, Carga.inputDataReferencia)).toBeEditable(); },
    dados: async page => {
      await validarDataCampo(page, Carga.inputDataReferencia, data);
      await expect(getLocator(page, Carga.checkOpcaoCargaMensal)).toBeChecked();
      const sistemas = getLocator(page, Carga.checkSistemasSelecionados);
      await expect(sistemas.first()).toBeVisible();
      for (const sistema of await sistemas.all()) {
        if (await sistema.getAttribute('value') === '800') await expect(sistema).not.toBeChecked();
        else await expect(sistema).toBeChecked();
      }
    },
    requisicao: async page => {
      await expect(getLocator(page, Carga.elConfirmacaoRequisicao)).toContainText(dados.alertaRequisicao);
    },
    processamento: async page => { await validarStatus(page, Carga.elStatusProcessamento, dados.textoSucesso); },
  };
}

export function criarValidacoesRelatorio(tipo: TipoRelatorio, data: string, dados: FluxoData['relatorios']): ValidacoesRelatorio {
  conferirConfiguracaoStatus(Relatorio.elStatusProcessamento, dados[tipo].textoSucesso);
  requireConfigured(Relatorio.inputCodigoEmpresa, 'seletor do código da empresa no relatório');
  const campo = tipo === '3040' ? Relatorio.inputDataReferencia : Relatorio.inputDataFinal;
  return {
    menu: async page => { await expect(getLocator(page, campo)).toBeEditable(); },
    data: async page => { await validarDataCampo(page, campo, data); },
    empresa: async page => { await expect(getLocator(page, Relatorio.inputCodigoEmpresa)).toHaveValue(dados.empresa); },
    produto: async page => { await expect(getLocator(page, Relatorio.inputCodigoProduto)).toHaveValue(dados.codigoProduto); },
    processamento: async page => { await validarStatus(page, Relatorio.elStatusProcessamento, dados[tipo].textoSucesso); },
  };
}
