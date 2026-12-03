import { type Page } from '@playwright/test';
import { CadastroPropostaObjects } from './CadastroPropostaObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects.js';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment.js';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions.js';

export class CadastroPropostaActions {
  private numeroDaOperacao = '';
  constructor(private readonly page: Page) { }


  // Proposta
  async clicarPropostaDropdown() {
    await this.page.getByRole('button', { name: CadastroPropostaObjects.dropdownTextProposta, exact: true }).hover();
  }

  async clicarCadastraProposta() {
    await click(this.page, CadastroPropostaObjects.dropdownElCadastrarProposta);
  }

  // Cadastro de Proposta
  async escolherProduto() {
    await this.page.locator(CadastroPropostaObjects.dropdownProduto).selectOption('50');
  }
  async voltarBrnCadastroProposta() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnCadastroProposta() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }

  // Dados Básicos da Proposta
  async clicarCodigoCliente() {
    await click(this.page, CadastroPropostaObjects.codigoCliente);
  }
  // Modal - Pesquisa Codigo do Cliente
  async fecharBtnPesquisaCodigoCliente() {
    await this.page.frameLocator(CadastroPropostaObjects.pesquisaClienteFrame).locator(ButtonsObjects.btnFechar).click();
  }
  async pesquisarBtnPesquisaCodigoCliente() {
    await this.page.frameLocator(CadastroPropostaObjects.pesquisaClienteFrame).locator(ButtonsObjects.btnPesquisar).click();
  }
  async clicarCodigoCliente51() {
    await this.page.frameLocator(CadastroPropostaObjects.pesquisaClienteFrame).locator(CadastroPropostaObjects.codigoCliente51).click();
  }
  // Page- Dados Basicos da Proposta
  async preencherValorDaOperacao() {
    await fill(this.page, CadastroPropostaObjects.valorDaOperacao, CadastroPropostaObjects.textValorDaOperacao)
  }
  async voltarBtnDadosBasicosDaProposta() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnDadosBasicosDaProposta() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  // Page - Condicoes da Operacao
  async escolherPorteDaEmpresa() {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownPorteDaEmpresa, { label: CadastroPropostaObjects.optionMedia });
  }
  async escolherTipoDeCalculo() {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownTipoDeCalculo, { value: CadastroPropostaObjects.valueTipoDeCalculo });
  }
  async preencherQtdParcelas() {
    await fill(this.page, CadastroPropostaObjects.qtdParcelas, CadastroPropostaObjects.textQtdParcelas)
  }
  async preencherPrazo1Vencimento() {
    await fill(this.page, CadastroPropostaObjects.prazo1Vencimento, CadastroPropostaObjects.textPrazo1Vencimento)
    await pressTab(this.page, CadastroPropostaObjects.prazo1Vencimento);
    await fill(this.page, CadastroPropostaObjects.prazo1Vencimento, CadastroPropostaObjects.textPrazo1Vencimento)
    await pressTab(this.page, CadastroPropostaObjects.prazo1Vencimento);
  }
  async escolherIndexMoeda() {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownIndexMoeda, { label: CadastroPropostaObjects.optionIndexMoeda });
  }
  async preencherTaxaJurosAa() {
    await fill(this.page, CadastroPropostaObjects.taxaAaPercent, CadastroPropostaObjects.textTaxaAaPercent)
  }
  async voltarBtnCondicoesDaOperacao() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnCondicoesDaOperacao() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async clicarBtnFluxoDeParcelas() {
    await click(this.page, CadastroPropostaObjects.btnFluxoDeParcelas);
  }
  async alertClicarOkAtualizarFluxoDeParcelas(acao = () => this.confirmarBtnCondicoesDaOperacao()) {
    await alertCheck(this.page, CadastroPropostaObjects.textAlertAtualizarFluxoParcelas, acao);
    await this.page.waitForTimeout(1000)
  }
  // Page - Fluxo de Parcelas
  async voltarBtnFluxoParcelas() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnFluxoParcelas() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async clicarBtnValidarFluxoDeParcelas() {
    await click(this.page, CadastroPropostaObjects.btnValidarFluxoDeParcelas);
  }
  // Page - Número da Operação
  async obterNumeroDaOperacao() {
    this.numeroDaOperacao = await getLocator(this.page, CadastroPropostaObjects.getTextNumeroProposta)
      .innerText()
    this.numeroDaOperacao = this.numeroDaOperacao.trim();
    requireConfigured(this.numeroDaOperacao, 'número da proposta');
    return this.numeroDaOperacao;
  }
  async preecherNumeroDaOperacao() {
    await fill(this.page, CadastroPropostaObjects.numeroDaOperação, this.numeroDaOperacao)
  }
  async voltarBtnNumeroDaOperacao() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnNumeroDaOperacao() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  // Page - Forma de Recebimento das Parcelas
  async voltarBtnFormaDeRecebimentoDasParcelas() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnFormaDeRecebimentoDasParcelas() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  // Page - Cadastro de Eventos
  async voltarBtnCadastroDeEventos() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnCadastroDeEventos() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  // Page - Liberação de Crédito
  async escolherCodBancoAgenciaConta() {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownCodBancoAgenciaConta, { label: CadastroPropostaObjects.optionCodBancoAgenciaConta });
  }
  async clicarIncluirBtnConta() {
    await click(this.page, CadastroPropostaObjects.btnIncluirConta);
  }
  async confirmarBtnLiberacaoCredito() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async clicarElNomeBanco() {
    await click(this.page, CadastroPropostaObjects.elNomeBanco)
  }
  // Page - Análise de Crédito
  async aprovaBtnAnaliseDeCrédito() {
    await click(this.page, ButtonsObjects.btnAprova);
  }
  async reprovaBtnAnaliseDeCrédito() {
    await click(this.page, ButtonsObjects.btnReprova);
  }
  async pendenteBtnAnaliseDeCrédito() {
    await click(this.page, ButtonsObjects.btnPendente);
  }
  async voltarBtnAnaliseDeCrédito() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async alertClicarOkAprovaAnaliseDeCredito(acao = () => this.aprovaBtnAnaliseDeCrédito()) {
    await alertCheck(this.page, CadastroPropostaObjects.textAlertDataFutura, acao);
  }
  // Page - Proposta
  async clicarEsteiraDropdown() {
    await this.page.locator(CadastroPropostaObjects.dropdownProposta).filter({ hasText: CadastroPropostaObjects.dropdownTextEsteira.trim() }).hover();
  }
  async clicarAprovacaoConsultaProposta() {
    await click(this.page, CadastroPropostaObjects.dropdownElAprovacaoConsultaProposta);
  }
  // Page - Aprovacao / Consulta de Proposta
  async clicarBtnLocalizar() {
    await click(this.page, CadastroPropostaObjects.btnLocalizar);
  }
  async clicarBtnAtualizar() {
    await click(this.page, CadastroPropostaObjects.btnAtualizarConsultaProposta);
  }
  async clicarBtnVoltar() {
    await click(this.page, CadastroPropostaObjects.btnVoltarConsultaProposta);
  }
  // Page - Localizar
  async clicarCheckNumeroProposta() {
    await click(this.page, CadastroPropostaObjects.checkNumeroProspota);
  }
  async preencherNumeroDaProposta(numeroDaProposta: string = CadastroPropostaObjects.textNumeroProposta) {
    await fill(this.page, CadastroPropostaObjects.inputProcurarPor, numeroDaProposta)
  }
  async clicarBtnPesquisar() {
    await click(this.page, CadastroPropostaObjects.btnPesquisar);
  }
  async clicarIdNumeroProposta() {
    await click(this.page, CadastroPropostaObjects.idNumeroProspota);
  }
  async voltarBtnLocalizarProposta() {
    await click(this.page, CadastroPropostaObjects.btnVoltarLocalizarProposta);
  }
  // Page - Aprovacao / Consulta de Proposta
   async consultaSituacaoProposta() {
    let situacaoProposta = await getLocator(this.page, CadastroPropostaObjects.elSituacaoProposta)
      .innerText()
    situacaoProposta = situacaoProposta.trim();
    return situacaoProposta;
  }
}
