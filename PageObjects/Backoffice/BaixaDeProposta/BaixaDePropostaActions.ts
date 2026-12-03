import { type Page } from '@playwright/test';
import { BaixaDePropostaObjects } from './BaixaDePropostaObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions';


export class BaixaDePropostaActions {

  constructor(private readonly page: Page) { }
  private numeroProposta = ''
  private valorPagoComparar = ''

  // Page - Backoffice
  async escolherTipoAtivo() {
    await selectDropdown(this.page, BaixaDePropostaObjects.dropdowBackoffice, { label: BaixaDePropostaObjects.optionBackoffice });
  }
  async escolherDropdownLancamentos() {
    await this.page.getByRole('link', { name: BaixaDePropostaObjects.textDropdownLancamento, exact: true }).hover();
  }
  async clicarBaixaDeProposta() {
    await click(this.page, BaixaDePropostaObjects.optionBaixaDeProposta);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async escolherTipoDeBaixa() {
    await selectDropdown(this.page, BaixaDePropostaObjects.dropdownTipoDeBaixa, { label: BaixaDePropostaObjects.optionsTipoDeBaixaArray[0] });
  }

  async clicarCodigoFinanceiro() {
    await click(this.page, BaixaDePropostaObjects.elCodigoFinanceiro);
  }

  // Modal - Pesquisa Codigo Financeiro
  async pesquisarBtnCodigoFinanceiro() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async cancelarBtnCodigoFinanceiro() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnCodigoFinanceiro() {
    await click(this.page, ButtonsObjects.btnFechar);
  }
  async clicarCodigoFinanceiro001() {
    await click(this.page, BaixaDePropostaObjects.codFinanceiro001);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async clicarNumeroOperacao() {
    await click(this.page, BaixaDePropostaObjects.elNumeroOperacao);
  }

  // Modal - Pesquisa Numero Operacao
  async escolherCheckNumeroProposta() {
    await click(this.page, BaixaDePropostaObjects.checkNumeroProposta);
  }
  async preencherNumeroProposta() {
    await fill(this.page, BaixaDePropostaObjects.inputNumeroPoposta, this.numeroProposta)
  }
  async pesquisarBtnNumeroProposta() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async cancelarBtnNumeroProposta() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnNumeroProposta() {
    await click(this.page, ButtonsObjects.btnFechar);
  }

  // Page - Baixa de parcelas - Backoffice: Corporate Ativo
  async preencherNumeroParcela() {
    await fill(this.page, BaixaDePropostaObjects.inputParcela, BaixaDePropostaObjects.textInputParcela[0])
  }
  async preencherDataLiquidacao() {
    await fill(this.page, BaixaDePropostaObjects.inputDataLiquidacao, BaixaDePropostaObjects.textInputParcela[0])
  }
  async clicarRecebimento() {
    await click(this.page, BaixaDePropostaObjects.elRecebimento);
  }

  // Modal - Pesquisar Recebimento
  async preencherRecebimentoNumero() {
    await fill(this.page, BaixaDePropostaObjects.inputRecebimentoNumero, BaixaDePropostaObjects.textRecebimentoNumero)
  }
  async pesquisarBtnRecebimentoNumero() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async cancelarBtnRecebimentoNumero() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnRecebimentoNumero() {
    await click(this.page, ButtonsObjects.btnFechar);
  }
  async clicarRecebimentoNumero() {
    await click(this.page, BaixaDePropostaObjects.recebimentoNumero00001);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async calcularBtnBaixaParcela() {
    await click(this.page, ButtonsObjects.btnCalcular);
  }
  async alertClicarOkCalcularBaixaParcela(acao = () => this.calcularBtnBaixaParcela()) {
    await alertCheck(this.page, BaixaDePropostaObjects.alertTextCalcularBaixaParcela, acao);
    await this.page.waitForTimeout(1000)
  }
  async preencherValorPago() {
    await fill(this.page, BaixaDePropostaObjects.inputValorPago, BaixaDePropostaObjects.textValorPago)
  }
  async obterValorPagoComparar() {
    this.valorPagoComparar = await getLocator(this.page, BaixaDePropostaObjects.elValorPagoComparar)
      .innerText()
    this.valorPagoComparar = this.valorPagoComparar.trim();
    requireConfigured(this.valorPagoComparar, 'Valor Pago Calculado');
    return this.valorPagoComparar;
  }
  async confimarBtnBaixaParcela() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnBaixaParcela() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async alertClicarOkConfirmarBaixaParcela(acao = () => this.confimarBtnBaixaParcela()) {
    await alertCheck(this.page, BaixaDePropostaObjects.alertTextBaixaParcelaSucesso, acao);
    await this.page.waitForTimeout(1000)
  }
}
