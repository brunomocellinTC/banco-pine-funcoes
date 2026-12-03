import { expect } from '@playwright/test';
import { BaixaDePropostaObjects as Objects } from '../../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaObjects';
import { ConsultaBaixaDeParcelaObjects as Consulta } from '../../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelasObjects';
import { getLocator, getScope } from '../../Scripts/actions';
import { requireConfigured } from '../../Scripts/environment';
import { type DadosBaixa } from '../../Scripts/fluxoData';
import { type ValidacoesBaixa } from '../../Workflows/BaixaPropostaWorkflow';
import { type ValidacoesConsultaBaixa } from '../../Workflows/ConsultaBaixaWorkflow';
import { validarDadosParcela } from './BackofficeValidacoes';
import { numeroBR, validarDataCampo } from './FluxoValidacoes';

export function criarValidacoesBaixa(numero: string, data: string, dados: DadosBaixa): ValidacoesBaixa {
  requireConfigured(dados.valorPagoEsperado, 'valorPagoEsperado da baixa');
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
      await expect.poll(async () => numeroBR(await getLocator(page, Objects.elValorPagoComparar).innerText()))
        .toBe(numeroBR(dados.valorPagoEsperado));
    },
    baixa: async page => { await expect(getLocator(page, Objects.dropdowBackoffice)).toBeVisible(); },
  };
}

export function criarValidacoesConsultaBaixa(numero: string, dados: DadosBaixa, modulo = '009 - Corporate Ativo'): ValidacoesConsultaBaixa {
  if ([dados.tipoEsperado, dados.movimentoEsperado].some(valor => valor.includes('<PREENCHER'))) {
    throw new Error('Preencha tipoEsperado e movimentoEsperado da baixa; use "" para esperar campo vazio.');
  }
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
      validarDadosParcela(resultado, { tipo: dados.tipoEsperado, movimento: dados.movimentoEsperado });
    },
  };
}
