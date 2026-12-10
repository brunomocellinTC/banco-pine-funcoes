import { type Page } from '@playwright/test';
import { CadastroPropostaObjects } from './CadastroPropostaObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects.js';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment.js';
import { selectDropdown, click, fill, fillWithPost, alertCheck, getLocator, pressTab } from '../../../Scripts/actions.js';
import { lerData } from '../../../Scripts/dates';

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
  async escolherProduto(produto: string = CadastroPropostaObjects.valueProdutoCapitalGiro) {
    await this.page.locator(CadastroPropostaObjects.dropdownProduto).selectOption(produto);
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
  async preencherValorDaOperacao(valor: string = CadastroPropostaObjects.textValorDaOperacao) {
    await fill(this.page, CadastroPropostaObjects.valorDaOperacao, valor)
  }
  async voltarBtnDadosBasicosDaProposta() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnDadosBasicosDaProposta() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  // Page - Condicoes da Operacao
  async preencherDataBase(data: string) {
    lerData(data);
    if (await getLocator(this.page, CadastroPropostaObjects.inputDataBase).inputValue() !== data) {
      await fillWithPost(this.page, CadastroPropostaObjects.inputDataBase, data);
    }
  }
  async escolherPorteDaEmpresa(porte: string = CadastroPropostaObjects.optionMedia) {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownPorteDaEmpresa, { label: porte });
  }
  async escolherTipoDeCalculo(tipo: string = CadastroPropostaObjects.valueTipoDeCalculo) {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownTipoDeCalculo, { value: tipo });
  }
  async preencherQtdParcelas(quantidade: string = CadastroPropostaObjects.textQtdParcelas) {
    await fill(this.page, CadastroPropostaObjects.qtdParcelas, quantidade)
  }
  async preencherPrazo1Vencimento(prazo: string = CadastroPropostaObjects.textPrazo1Vencimento) {
    await fill(this.page, CadastroPropostaObjects.prazo1Vencimento, prazo)
    await pressTab(this.page, CadastroPropostaObjects.prazo1Vencimento);
    await fill(this.page, CadastroPropostaObjects.prazo1Vencimento, prazo)
    await pressTab(this.page, CadastroPropostaObjects.prazo1Vencimento);
  }
  async escolherIndexMoeda(indexador: string = CadastroPropostaObjects.optionIndexMoeda) {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownIndexMoeda, { label: indexador });
  }
  async preencherTaxaJurosAa(taxa: string = CadastroPropostaObjects.textTaxaAaPercent) {
    await fill(this.page, CadastroPropostaObjects.taxaAaPercent, taxa)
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
  async escolherCodBancoAgenciaConta(conta: string = CadastroPropostaObjects.optionCodBancoAgenciaConta) {
    await selectDropdown(this.page, CadastroPropostaObjects.dropdownCodBancoAgenciaConta, { label: conta });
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
  // Page - Operação Integrada com sucesso
  async obterMensagemSucesso() {
    return (await getLocator(this.page, CadastroPropostaObjects.elMensagemSucesso).innerText()).trim();
  }
  async fecharBtnOperacaoIntegrada() {
    await click(this.page, CadastroPropostaObjects.btnFecharOperacaoIntegrada);
  }
  
}
