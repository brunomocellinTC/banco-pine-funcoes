import { expect } from '@playwright/test';
import { BaixaDePropostaObjects as Objects } from '../../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaObjects';
import { ConsultaBaixaDeParcelaObjects as Consulta } from '../../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelasObjects';
import { getLocator, getScope } from '../../Scripts/actions';
import { isPlaceholder } from '../../Scripts/environment';
import { type DadosBaixa } from '../../Scripts/fluxoData';
import { type ValidacoesBaixa } from '../../Workflows/BaixaPropostaWorkflow';
import { type ValidacoesConsultaBaixa } from '../../Workflows/ConsultaBaixaWorkflow';
import { validarDadosParcela } from './BackofficeValidacoes';
import { numeroBR, validarDataCampo } from './FluxoValidacoes';

export function criarValidacoesBaixa(numero: string, data: string, dados: DadosBaixa): ValidacoesBaixa {
  return {
    menu: async page => { await expect(getLocator(page, Objects.dropdownTipoDeBaixa)).toBeEnabled(); },
    tipo: async page => {
      await expect(getLocator(page, Objects.dropdownTipoDeBaixa).locator('option:checked')).toHaveText(dados.tipo);
    },
    codigoFinanceiro: async page => { await expect(getLocator(page, Objects.elNumeroOperacao)).toBeVisible(); },
    pesquisaOperacao: async page => {
      await expect(getScope(page, Objects.frameNumeroOperacao).locator(Objects.clicarNumeroProposta)).toHaveText(numero);
    },
    operacao: async page => { await expect(getLocator(page, Objects.inputParcela)).toBeEditable(); },
    parcela: async page => {
      await expect(getLocator(page, Objects.inputParcela)).toHaveValue(dados.parcela);
      await validarDataCampo(page, Objects.inputDataLiquidacao, data);
    },
    recebimento: async page => { await expect(getLocator(page, Objects.inputValorPago)).toBeEditable(); },
    calculo: async page => {
      const campo = getLocator(page, Objects.elValorPagoComparar);
      await expect(campo).not.toHaveText('');
      await expect.poll(async () => Number.isFinite(numeroBR(await campo.innerText()))).toBe(true);
      const esperado = dados.valorPagoEsperado ?? '';
      if (!isPlaceholder(esperado)) {
        await expect.poll(async () => numeroBR(await campo.innerText())).toBe(numeroBR(esperado));
      }
    },
    baixa: async page => { await expect(getLocator(page, Objects.dropdowBackoffice)).toBeVisible(); },
  };
}

export function criarValidacoesConsultaBaixa(numero: string, dados: DadosBaixa, modulo = '009 - Corporate Ativo', baixa?: { dataLiquidacao: string }): ValidacoesConsultaBaixa {
  return {
    menu: async page => { await expect(getLocator(page, Consulta.inputConteudo)).toBeEditable(); },
    filtro: async page => {
      await expect(getLocator(page, Consulta.inputConteudo)).toHaveValue(numero);
      await expect(getLocator(page, Consulta.dropdownModulo).locator('option:checked')).toHaveText(modulo);
      await expect(getLocator(page, Consulta.dropdownPesquisaDeContratos).locator('option:checked')).toHaveText('Todos');
    },
    resultado: async page => { await expect(getLocator(page, Consulta.idPesquisaConsultaCobranca)).toHaveText(numero); },
    parcelas: async page => { await expect(getLocator(page, Consulta.tabelaParcelas)).toBeVisible(); },
    dados: async resultado => {
      expect(resultado.parcela).toBe(dados.parcela.padStart(3, '0'));
      expect(resultado.controle).toBe(dados.controle.padStart(2, '0'));
      const movimento = dados.movimentoEsperado;
      validarDadosParcela(resultado, {
        tipo: dados.tipoEsperado,
        movimento: movimento === undefined || movimento.includes('<PREENCHER') ? baixa?.dataLiquidacao : movimento,
      });
    },
  };
}
