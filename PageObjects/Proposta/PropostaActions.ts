import { type Page } from '@playwright/test';
import { PropostaObjects } from './PropostaObjects';
import { ButtonsObjects } from '../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../Scripts/actions';

let numeroDaOperacao = '';
export class HomeActions {
  constructor(private readonly page: Page) { }


  // Proposta
  async clicarPropostaDropdown() {
    await this.page.getByRole('button', { name: PropostaObjects.dropdownTextProposta, exact: true }).hover();
  }

  async clicarCadastraProposta() {
    await click(this.page, PropostaObjects.dropdownElCadastrarProposta);
  }

  // Cadastro de Proposta
  async escolherProduto() {
    await this.page.locator(PropostaObjects.dropdownProduto).selectOption('50');
  }
  async voltarBrnCadastroProposta() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnCadastroProposta() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }

  // Dados Básicos da Proposta
  async clicarCodigoCliente() {
    await click(this.page, PropostaObjects.codigoCliente);
  }
  // Modal - Pesquisa Codigo do Cliente
  async fecharBtnPesquisaCodigoCliente() {
    await this.page.frameLocator(PropostaObjects.pesquisaClienteFrame).locator(ButtonsObjects.btnFechar).click();
  }
  async pesquisarBtnPesquisaCodigoCliente() {
    await this.page.frameLocator(PropostaObjects.pesquisaClienteFrame).locator(ButtonsObjects.btnPesquisar).click();
  }
  async clicarCodigoCliente51() {
    await this.page.frameLocator(PropostaObjects.pesquisaClienteFrame).locator(PropostaObjects.codigoCliente51).click();
  }
  // Page- Dados Basicos da Proposta
  async preencherValorDaOperacao() {
    await fill(this.page, PropostaObjects.valorDaOperacao, PropostaObjects.textValorDaOperacao)
  }
  async voltarBtnDadosBasicosDaProposta() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnDadosBasicosDaProposta() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  // Page - Condicoes da Operacao
  async escolherPorteDaEmpresa() {
    await selectDropdown(this.page, PropostaObjects.dropdownPorteDaEmpresa, { label: PropostaObjects.optionMedia });
  }
  async escolherTipoDeCalculo() {
    await selectDropdown(this.page, PropostaObjects.dropdownTipoDeCalculo, { value: PropostaObjects.valueTipoDeCalculo });
  }
  async preencherQtdParcelas() {
    await fill(this.page, PropostaObjects.qtdParcelas, PropostaObjects.textQtdParcelas)
  }
  async preencherPrazo1Vencimento() {
    await fill(this.page, PropostaObjects.prazo1Vencimento, PropostaObjects.textPrazo1Vencimento)
    await pressTab(this.page, PropostaObjects.prazo1Vencimento);
    await fill(this.page, PropostaObjects.prazo1Vencimento, PropostaObjects.textPrazo1Vencimento)
    await pressTab(this.page, PropostaObjects.prazo1Vencimento);
  }
  async escolherIndexMoeda() {
    await selectDropdown(this.page, PropostaObjects.dropdownIndexMoeda, { label: PropostaObjects.optionIndexMoeda });
  }
  async preencherTaxaJurosAa() {
    await fill(this.page, PropostaObjects.taxaAaPercent, PropostaObjects.textTaxaAaPercent)
    await pressTab(this.page, PropostaObjects.taxaAaPercent);
  }
  async voltarBtnCondicoesDaOperacao() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnCondicoesDaOperacao() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async clicarBtnFluxoDeParcelas() {
    await click(this.page, PropostaObjects.btnFluxoDeParcelas);
  }
  async alertClicarOkAtualizarFluxoDeParcelas(acao = () => this.confirmarBtnCondicoesDaOperacao()) {
    await alertCheck(this.page, PropostaObjects.textAlertAtualizarFluxoParcelas, acao);
  }
  // Page - Fluxo de Parcelas
  async voltarBtnFluxoParcelas() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async confirmarBtnFluxoParcelas() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async clicarBtnValidarFluxoDeParcelas() {
    await click(this.page, PropostaObjects.btnValidarFluxoDeParcelas);
  }
  // Page - Número da Operação
  async obterNumeroDaOperacao() {
    numeroDaOperacao = await getLocator(this.page, PropostaObjects.getTextNumeroProposta)
      .innerText()
    numeroDaOperacao = numeroDaOperacao.trim();
    requireConfigured(numeroDaOperacao, 'número da proposta');
    return numeroDaOperacao;
  }
  async preecherNumeroDaOperacao() {
    await fill(this.page, PropostaObjects.numeroDaOperação, numeroDaOperacao)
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
    await selectDropdown(this.page, PropostaObjects.dropdownCodBancoAgenciaConta, { label: PropostaObjects.optionCodBancoAgenciaConta });
  }
  async clicarIncluirBtnConta() {
    await click(this.page, PropostaObjects.btnIncluirConta);
  }
  async confirmarBtnLiberacaoCredito() {
    await this.page.waitForTimeout(1000)
    await click(this.page, ButtonsObjects.btnConfirmar);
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
    await alertCheck(this.page, PropostaObjects.textAlertDataFutura, acao);
  }
  // Page - Proposta
  async clicarEsteiraDropdown() {
    await this.page.getByRole('link', { name: PropostaObjects.dropdownTextEsteira, exact: true }).hover();
  }
  async clicarAprovacaoConsultaProposta() {
    await click(this.page, PropostaObjects.dropdownElAprovacaoConsultaProposta);
  }
  // Page - Aprovacao / Consulta de Proposta
  async clicarBtnLocalizar() {
    await click(this.page, PropostaObjects.btnLocalizar);
  }
  async clicarBtnAtualizar() {
    await click(this.page, PropostaObjects.btnAtualizarConsultaProposta);
  }
  async clicarBtnVoltar() {
    await click(this.page, PropostaObjects.btnVoltarConsultaProposta);
  }
  // Page - Localizar
  async clicarCheckNumeroProposta() {
    await click(this.page, PropostaObjects.checkNumeroProspota);
  }
  async preencherNumeroDaProposta() {
    await fill(this.page, PropostaObjects.inputProcurarPor, PropostaObjects.textNumeroProposta)
  }
  async clicarBtnPesquisar() {
    await click(this.page, PropostaObjects.btnPesquisar);
  }
  async clicarIdNumeroProposta() {
    await click(this.page, PropostaObjects.idNumeroProspota);
  }
  async voltarBtnLocalizarProposta() {
    await click(this.page, PropostaObjects.btnVoltarLocalizarProposta);
  }
  // Page - Aprovacao / Consulta de Proposta
   async consultaSituacaoProposta() {
    let situacaoProposta = await getLocator(this.page, PropostaObjects.elSituacaoProposta)
      .innerText()
    situacaoProposta = situacaoProposta.trim();
    situacaoProposta == PropostaObjects.situacaProposta[0] ? 'ok' : 'false'
    return numeroDaOperacao;
  }
}
