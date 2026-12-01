import { expect, type Page } from '@playwright/test';
import { PropostaObjects } from './PropostaObjects';
import { ButtonsObjects } from '../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';

let numeroDaOperacao = '';
export class HomeActions {
  constructor(private readonly page: Page) { }


  // Proposta
  async clicarPropostaDropdown() {
    await this.page
      .locator(PropostaObjects.liSelector)
      .filter({ hasText: PropostaObjects.dropdownTextProposta })
      .click();
  }

  async clicarCadastraProposta() {
    await this.page
      .locator(PropostaObjects.dropdownElCadastrarProposta)
      .click();
  }

  // Cadastro de Proposta
  async escolherProduto() {
    await this.page
      .locator(requireConfigured(PropostaObjects.dropdownProduto, 'PropostaObjects.dropdownProduto'))
      .selectOption(PropostaObjects.produtoCapitalGiro);
  }
  async voltarBrnCadastroProposta() {
    await this.page
      .locator(ButtonsObjects.btnVoltar)
      .click();
  }
  async confirmarBtnCadastroProposta() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }

  // Dados Básicos da Proposta
  async clicarCodigoCliente() {
    await this.page
      .locator(requireConfigured(PropostaObjects.codigoCliente, 'PropostaObjects.codigoCliente'))
      .click();
  }
  // Modal - Pesquisa Codigo do Cliente
  async fecharBtnPesquisaCodigoCliente() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnFechar, 'ButtonsObjects.btnFechar'))
      .click();
  }
  async pesquisarBtnPesquisaCodigoCliente() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnPesquisar, 'ButtonsObjects.btnPesquisar'))
      .click();
  }
  async clicarCodigoCliente51() {
    await this.page
      .locator(requireConfigured(PropostaObjects.codigoCliente51, 'ButtonsObjects.btnPesquisar'))
      .click();
  }
  // Page- Dados Basicos da Proposta
  async preencherValorDaOperacao() {
    await this.page
      .locator(requireConfigured(PropostaObjects.valorDaOperacao, 'PropostaObjects.valorDaOperacao'))
      .fill(PropostaObjects.textValorDaOperacao)
  }
  async voltarBtnDadosBasicosDaProposta() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async confirmarBtnDadosBasicosDaProposta() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }
  // Page - Condicoes da Operacao
  async escolherPorteDaEmpresa() {
    await this.page
      .locator(requireConfigured(PropostaObjects.dropdownPorteDaEmpresa, 'PropostaObjects.dropdownPorteDaEmpresa'))
      .selectOption(PropostaObjects.produtoCapitalGiro);
  }
  async escolherTipoDeCalculo() {
    await this.page
      .locator(requireConfigured(PropostaObjects.dropdownTipoDeCalculo, 'PropostaObjects.dropdownTipoDeCalculo'))
      .selectOption(PropostaObjects.optionTipoDeCalculo);
  }
  async preencherQtdParcelas() {
    await this.page
      .locator(requireConfigured(PropostaObjects.qtdParcelas, 'PropostaObjects.qtdParcelas'))
      .fill(PropostaObjects.textQtdParcelas)
  }
  async preencherPrazo1Vencimento() {
    await this.page
      .locator(requireConfigured(PropostaObjects.prazo1Vencimento, 'PropostaObjects.prazo1Vencimento'))
      .fill(PropostaObjects.textPrazo1Vencimento)
  }
  async preencherData1Vencimento() {
    await this.page
      .locator(requireConfigured(PropostaObjects.data1Vencimento, 'PropostaObjects.prazo1Vencimento'))
      .fill(PropostaObjects.textData1Vencimento)
  }
  async escolherIndexMoeda() {
    await this.page
      .locator(requireConfigured(PropostaObjects.dropdownIndexMoeda, 'PropostaObjects.dropdownIndexMoeda'))
      .selectOption(PropostaObjects.optionIndexMoeda);
  }
  async voltarBtnCondicoesDaOperacao() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async confirmarBtnCondicoesDaOperacao() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }
  async clicarBtnFluxoDeParcelas() {
    await this.page
      .locator(requireConfigured(PropostaObjects.btnFluxoDeParcelas, 'ButtonsObjects.btnFluxoDeParcelas'))
      .click();
  }
  async alertClicarOkAtualizarFluxoDeParcelas() {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe(PropostaObjects.textAlertAtualizarFluxoParcelas);
      await dialog.accept();
    });
    await this.page.getByText('OK', { exact: true }).click();
  }
  // Page - Fluxo de Parcelas
  async voltarBtnFluxoParcelas() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async confirmarBtnFluxoParcelas() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }
  async clicarBtnValidarFluxoDeParcelas() {
    await this.page
      .locator(requireConfigured(PropostaObjects.btnValidarFluxoDeParcelas, 'PropostaObjects.btnValidarFluxoDeParcelas'))
      .click();
  }
  // Page - Número da Operação
  async obterNumeroDaOperacao() {
    numeroDaOperacao = await this.page
      .locator(requireConfigured(PropostaObjects.getTextNumeroProposta, 'PropostaObjects.valorDaOperacao'))
      .value()
  }
  async preecherNumeroDaOperacao() {
    await this.page
      .locator(requireConfigured(PropostaObjects.numeroDaOperação, 'PropostaObjects.prazo1Vencimento'))
      .fill(numeroDaOperacao)
  }
  async voltarBtnNumeroDaOperacao() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async confirmarBtnNumeroDaOperacao() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }
  // Page - Forma de Recebimento das Parcelas
  async voltarBtnFormaDeRecebimentoDasParcelas() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async confirmarBtnFormaDeRecebimentoDasParcelas() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }
  // Page - Cadastro de Eventos
  async voltarBtnCadastroDeEventos() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async confirmarBtnCadastroDeEventos() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnConfirmar, 'ButtonsObjects.btnConfirmar'))
      .click();
  }
  // Page - Liberação de Crédito
  async escolherCodBancoAgenciaConta() {
    await this.page
      .locator(requireConfigured(PropostaObjects.dropdownCodBancoAgenciaConta, 'PropostaObjects.dropdownCodBancoAgenciaConta'))
      .selectOption(PropostaObjects.optionCodBancoAgenciaConta);
  }
  async clicarIncluirBtnConta() {
    await this.page
      .locator(requireConfigured(PropostaObjects.btnIncluirConta, 'ButtonsObjects.btnIncluirConta'))
      .click();
  }
  // Page - Análise de Crédito
  async aprovaBtnAnaliseDeCrédito() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnAprova, 'ButtonsObjects.btnAprova'))
      .click();
  }
  async reprovaBtnAnaliseDeCrédito() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnReprova, 'ButtonsObjects.btnReprova'))
      .click();
  }
  async pendenteBtnAnaliseDeCrédito() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnPendente, 'ButtonsObjects.btnPendente'))
      .click();
  }
  async voltarBtnAnaliseDeCrédito() {
    await this.page
      .locator(requireConfigured(ButtonsObjects.btnVoltar, 'ButtonsObjects.btnVoltar'))
      .click();
  }
  async alertClicarOkAprovaAnaliseDeCredito() {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe(PropostaObjects.textAlertAprovada);
      await dialog.accept();
    });
    await this.page.getByText('OK', { exact: true }).click();
  }
}
