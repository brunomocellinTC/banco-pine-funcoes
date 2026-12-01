import { type Page } from '@playwright/test';
import { PropostaObjects } from './PropostaObjects';
import { ButtonsObjects } from '../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator } from '../../Scripts/actions';
import { TIMEOUT_BASE } from '../../Scripts/timeouts';

let numeroDaOperacao = '';
export class HomeActions {
  constructor(private readonly page: Page) { }


  // Proposta
  async clicarPropostaDropdown() {
    await this.page.waitForLoadState('load');
    const dropdown = getLocator(this.page, PropostaObjects.dropdownProposta)
      .filter({ hasText: PropostaObjects.dropdownTextProposta });
    await dropdown.waitFor({ state: 'visible' });
    if (await dropdown.getAttribute('aria-expanded') !== 'true') {
      await click(this.page, dropdown);
    }
    await getLocator(this.page, PropostaObjects.dropdownElCadastrarProposta)
      .waitFor({ state: 'visible' });
  }

  async clicarCadastraProposta() {
    await click(this.page, PropostaObjects.dropdownElCadastrarProposta);
  }

  // Cadastro de Proposta
  async escolherProduto() {
    await this.page.waitForLoadState('load');
    if (await getLocator(this.page, PropostaObjects.dropdownProduto).inputValue() === PropostaObjects.valueProdutoCapitalGiro) return;
    // O onchange agenda __doPostBack: aguarda o novo documento antes de continuar.
    await Promise.all([
      this.page.waitForEvent('domcontentloaded', { timeout: TIMEOUT_BASE }),
      selectDropdown(this.page, PropostaObjects.dropdownProduto, { value: PropostaObjects.valueProdutoCapitalGiro }),
    ]);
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
    await click(this.page, ButtonsObjects.btnFechar);
  }
  async pesquisarBtnPesquisaCodigoCliente() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async clicarCodigoCliente51() {
    await click(this.page, PropostaObjects.codigoCliente51);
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
    await selectDropdown(this.page, PropostaObjects.dropdownTipoDeCalculo, { label: PropostaObjects.optionTipoDeCalculo });
  }
  async preencherQtdParcelas() {
    await fill(this.page, PropostaObjects.qtdParcelas, PropostaObjects.textQtdParcelas)
  }
  async preencherPrazo1Vencimento() {
    await fill(this.page, PropostaObjects.prazo1Vencimento, PropostaObjects.textPrazo1Vencimento)
  }
  async preencherData1Vencimento() {
    await fill(this.page, PropostaObjects.data1Vencimento, PropostaObjects.textData1Vencimento)
  }
  async escolherIndexMoeda() {
    await selectDropdown(this.page, PropostaObjects.dropdownIndexMoeda, { label: PropostaObjects.optionIndexMoeda });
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
    await alertCheck(this.page, PropostaObjects.textAlertAprovada, acao);
  }
}
