import { expect } from '@playwright/test';
import { CargaBacenObjects as Carga } from '../../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenObjects';
import { RelatoriosObjects as Relatorio } from '../../PageObjects/WebBacenIFRS/Relatorios/RelatoriosObjects';
import { getLocator } from '../../Scripts/actions';
import { requireConfigured } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesCargaBacen } from '../../Workflows/14-EnviarCargaBacenWorkflow';
import { type TipoRelatorio, type ValidacoesRelatorio, type DadosRelatorio, type ValidacoesPreviaRelatorio } from '../../Workflows/15-17-ObterRelatoriosWorkflow';
import { conferirConfiguracaoStatus, validarDataCampo, validarDataCampoPrevia, validarStatus } from './FluxoValidacoes';

export function criarValidacoesPreviaCargaBacen(data: string, aceitarDataBloqueada = true): Pick<ValidacoesCargaBacen, 'menu' | 'dados'> {
  return {
    menu: async page => { await expect(getLocator(page, Carga.inputDataReferencia)).toBeVisible(); },
    dados: async page => {
      await (aceitarDataBloqueada ? validarDataCampoPrevia : validarDataCampo)(page, Carga.inputDataReferencia, data);
      await expect(getLocator(page, Carga.checkOpcaoCargaMensal)).toBeChecked();
      const sistemas = getLocator(page, Carga.checkSistemasSelecionados);
      await expect(sistemas.first()).toBeVisible();
      for (const sistema of await sistemas.all()) {
        if (await sistema.getAttribute('value') === '800') await expect(sistema).not.toBeChecked();
        else await expect(sistema).toBeChecked();
      }
    },
  };
}

export function criarValidacoesCargaBacen(data: string, dados: FluxoData['cargaBacen']): ValidacoesCargaBacen {
  conferirConfiguracaoStatus(Carga.elStatusProcessamento, dados.textoSucesso);
  requireConfigured(Carga.elConfirmacaoRequisicao, 'seletor da confirmação de requisição da carga');
  requireConfigured(Carga.btnOkRequisicao, 'seletor do Ok da requisição da carga');
  return {
    ...criarValidacoesPreviaCargaBacen(data, false),
    requisicao: async page => {
      await expect(getLocator(page, Carga.elConfirmacaoRequisicao)).toContainText(dados.alertaRequisicao);
    },
    processamento: async page => { await validarStatus(page, Carga.elStatusProcessamento, dados.textoSucesso); },
  };
}

export function criarValidacoesPreviaRelatorio(tipo: TipoRelatorio, dados: DadosRelatorio, aceitarDatasBloqueadas = true): ValidacoesPreviaRelatorio {
  const campo = tipo === '3040' ? Relatorio.inputDataReferencia
    : tipo === '3044' ? Relatorio.inputDataFinal : Relatorio.inputFimReferencia;
  const validarData = aceitarDatasBloqueadas ? validarDataCampoPrevia : validarDataCampo;
  return {
    menu: async page => {
      if (aceitarDatasBloqueadas) await expect(getLocator(page, campo)).toBeVisible();
      else await expect(getLocator(page, campo)).toBeEditable();
    },
    data: async page => {
      await validarData(page, campo, dados.data);
      if (tipo === '3044' && dados.dataInicial) {
        await validarData(page, Relatorio.inputDataInicial, dados.dataInicial);
      }
      if (tipo === '3050') {
        await validarData(page, Relatorio.inputInicioReferencia, dados.dataInicial ?? dados.data);
      }
    },
    empresa: async page => { await expect(getLocator(page, Relatorio.inputCodigoEmpresa)).toHaveValue(dados.empresa); },
    produto: async page => { await expect(getLocator(page, Relatorio.inputCodigoProduto)).toHaveValue(dados.codigoProduto ?? dados.produto); },
  };
}

export function criarValidacoesRelatorio(tipo: TipoRelatorio, data: string, dados: FluxoData['relatorios']): ValidacoesRelatorio {
  conferirConfiguracaoStatus(Relatorio.elStatusProcessamento, dados[tipo].textoSucesso);
  requireConfigured(Relatorio.inputCodigoEmpresa, 'seletor do código da empresa no relatório');
  return {
    ...criarValidacoesPreviaRelatorio(tipo, { ...dados, data }, false),
    processamento: async page => { await validarStatus(page, Relatorio.elStatusProcessamento, dados[tipo].textoSucesso); },
  };
}
