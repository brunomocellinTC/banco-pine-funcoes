import { type Page } from '@playwright/test';
import { BaixaDePropostaObjects } from './BaixaDePropostaObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, getScope, readText, waitForPostback } from '../../../Scripts/actions';
import { normalizarData } from '../../../Scripts/dates';


export class BaixaDePropostaActions {

  constructor(private readonly page: Page) { }
  private numeroProposta = ''
  private valorPagoComparar = ''

  // Page - Backoffice
  async escolherTipoAtivo(ativo: string = BaixaDePropostaObjects.optionBackoffice) {
    await selectDropdown(this.page, BaixaDePropostaObjects.dropdowBackoffice, { label: ativo });
  }
  async escolherDropdownLancamentos() {
    await this.page.getByRole('button', { name: BaixaDePropostaObjects.textDropdownLancamento.trim(), exact: true }).hover();
  }
  async clicarBaixaDeProposta() {
    await click(this.page, BaixaDePropostaObjects.optionBaixaDeProposta);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async escolherTipoDeBaixa(tipo: string = BaixaDePropostaObjects.optionsTipoDeBaixaArray[0]) {
    await selectDropdown(this.page, BaixaDePropostaObjects.dropdownTipoDeBaixa, { label: tipo });
  }

  async clicarCodigoFinanceiro() {
    await click(this.page, BaixaDePropostaObjects.elCodigoFinanceiro);
  }

  // Modal - Pesquisa Codigo Financeiro
  async pesquisarBtnCodigoFinanceiro() {
    await getScope(this.page, BaixaDePropostaObjects.frameCodigoFinanceiro).locator(ButtonsObjects.btnPesquisar).click();
  }
  async cancelarBtnCodigoFinanceiro() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnCodigoFinanceiro() {
    await click(this.page, ButtonsObjects.btnFechar);
  }
  async clicarCodigoFinanceiro001() {
    await getScope(this.page, BaixaDePropostaObjects.frameCodigoFinanceiro).locator(BaixaDePropostaObjects.codFinanceiro001).click();
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async clicarNumeroOperacao() {
    await click(this.page, BaixaDePropostaObjects.elNumeroOperacao);
  }

  // Modal - Pesquisa Numero Operacao
  async escolherCheckNumeroProposta() {
    await getScope(this.page, BaixaDePropostaObjects.frameNumeroOperacao).locator(BaixaDePropostaObjects.checkNumeroProposta).check();
  }
  async preencherNumeroProposta(numeroProposta: string = this.numeroProposta) {
    this.numeroProposta = requireConfigured(numeroProposta, 'número da proposta na baixa');
    await getScope(this.page, BaixaDePropostaObjects.frameNumeroOperacao).locator(BaixaDePropostaObjects.inputNumeroPoposta).fill(this.numeroProposta)
  }
  async pesquisarBtnNumeroProposta() {
    await getScope(this.page, BaixaDePropostaObjects.frameNumeroOperacao).locator(ButtonsObjects.btnPesquisar).click();
  }
  async clicarResultadoNumeroProposta() {
    await getScope(this.page, BaixaDePropostaObjects.frameNumeroOperacao).locator(BaixaDePropostaObjects.clicarNumeroProposta).click();
  }
  async cancelarBtnNumeroProposta() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnNumeroProposta() {
    await click(this.page, ButtonsObjects.btnFechar);
  }

  // Page - Baixa de parcelas - Backoffice: Corporate Ativo
  async preencherNumeroParcela(parcela: string = BaixaDePropostaObjects.textInputParcela[0]) {
    await fill(this.page, BaixaDePropostaObjects.inputParcela, parcela)
    await pressTab(this.page, BaixaDePropostaObjects.inputParcela);
  }
  async preencherDataLiquidacao(data: string) {
    await fillDate(this.page, BaixaDePropostaObjects.inputDataLiquidacao, data)
  }
  async obterDataLiquidacao() {
    return normalizarData(await readText(this.page, BaixaDePropostaObjects.inputDataLiquidacao));
  }
  async clicarRecebimento() {
    await click(this.page, BaixaDePropostaObjects.elRecebimento);
  }

  // Modal - Pesquisar Recebimento
  async preencherRecebimentoNumero() {
    await getScope(this.page, BaixaDePropostaObjects.frameRecebimento).locator(BaixaDePropostaObjects.inputRecebimentoNumero).fill(BaixaDePropostaObjects.textRecebimentoNumero)
  }
  async pesquisarBtnRecebimentoNumero() {
    await getScope(this.page, BaixaDePropostaObjects.frameRecebimento).locator(ButtonsObjects.btnPesquisar).click();
  }
  async cancelarBtnRecebimentoNumero() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnRecebimentoNumero() {
    await click(this.page, ButtonsObjects.btnFechar);
  }
  async clicarRecebimentoNumero() {
    await getScope(this.page, BaixaDePropostaObjects.frameRecebimento).locator(BaixaDePropostaObjects.recebimentoNumero00001).click();
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async calcularBtnBaixaParcela() {
    await click(this.page, ButtonsObjects.btnCalcular);
  }
  async alertClicarOkCalcularBaixaParcela(acao = () => this.calcularBtnBaixaParcela()) {
    await alertCheck(this.page, BaixaDePropostaObjects.alertTextCalcularBaixaParcela, acao);
    await this.page.waitForTimeout(1000)
  }
  async preencherValorPago(valor: string = BaixaDePropostaObjects.textValorPago) {
    await fill(this.page, BaixaDePropostaObjects.inputValorPago, valor)
    await pressTab(this.page, BaixaDePropostaObjects.inputValorPago);
  }
  async obterValorTotalParcela() {
    await waitForPostback(this.page);
    const total = (await getLocator(this.page, BaixaDePropostaObjects.elTotalParcela).innerText()).trim();
    return requireConfigured(total, 'Total da parcela para baixa sem diferença').replace(/\./g, '');
  }
  async obterValorPagoComparar() {
    this.valorPagoComparar = await getLocator(this.page, BaixaDePropostaObjects.elValorPagoComparar)
      .innerText()
    this.valorPagoComparar = this.valorPagoComparar.trim();
    requireConfigured(this.valorPagoComparar, 'Valor Pago Calculado');
    return this.valorPagoComparar;
  }
  async obterTabelaCalculo() {
    return getLocator(this.page, BaixaDePropostaObjects.tabelaCalculo)
      .locator(BaixaDePropostaObjects.linhasTabelaCalculo).evaluateAll(linhas => linhas
        .map(linha => Array.from(linha.children).map(celula => (celula.querySelector('span')?.textContent || celula.textContent || '').trim()))
        .filter(celulas => celulas.length === 5 && celulas[0])
        .map(([nome, parcela, pago, desconto, saldo]) => ({ nome, parcela, pago, desconto, saldo })));
  }
  async confimarBtnBaixaParcela() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnBaixaParcela() {
    await click(this.page, BaixaDePropostaObjects.btnVoltar);
  }
  async alertClicarOkConfirmarBaixaParcela(acao = () => this.confimarBtnBaixaParcela()) {
    await alertCheck(this.page, BaixaDePropostaObjects.alertTextBaixaParcelaSucesso, acao);
    await this.page.waitForTimeout(1000)
  }
}
