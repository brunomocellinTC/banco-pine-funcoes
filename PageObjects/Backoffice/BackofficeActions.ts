import { type Page } from '@playwright/test';
import { BackofficeObjects } from './BackofficeObjects';
import { ButtonsObjects } from '../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../Scripts/actions';


export class HomeActions {

  constructor(private readonly page: Page) { }
  private numeroProposta = ''
  private valorPagoComparar = ''

  // Page - Backoffice
  async escolherTipoAtivo() {
    await selectDropdown(this.page, BackofficeObjects.dropdowBackoffice, { label: BackofficeObjects.optionBackoffice });
  }
  async escolherDropdownLancamentos() {
    await this.page.getByRole('link', { name: BackofficeObjects.textDropdownLancamento, exact: true }).hover();
  }
  async clicarBaixaDeProposta() {
    await click(this.page, BackofficeObjects.optionBaixaDeProposta);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async escolherTipoDeBaixa() {
    await selectDropdown(this.page, BackofficeObjects.dropdownTipoDeBaixa, { label: BackofficeObjects.optionsTipoDeBaixaArray[0] });
  }

  async clicarCodigoFinanceiro() {
    await click(this.page, BackofficeObjects.elCodigoFinanceiro);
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
    await click(this.page, BackofficeObjects.codFinanceiro001);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async clicarNumeroOperacao() {
    await click(this.page, BackofficeObjects.elNumeroOperacao);
  }

  // Modal - Pesquisa Numero Operacao
  async escolherCheckNumeroProposta() {
    await click(this.page, BackofficeObjects.checkNumeroProposta);
  }
  async preencherNumeroProposta() {
    await fill(this.page, BackofficeObjects.inputNumeroPoposta, this.numeroProposta)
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
    await fill(this.page, BackofficeObjects.inputParcela, BackofficeObjects.textInputParcela[0])
  }
  async preencherDataLiquidacao() {
    await fill(this.page, BackofficeObjects.inputDataLiquidacao, BackofficeObjects.textInputParcela[0])
  }
  async clicarRecebimento() {
    await click(this.page, BackofficeObjects.elRecebimento);
  }

  // Modal - Pesquisar Recebimento
  async preencherRecebimentoNumero() {
    await fill(this.page, BackofficeObjects.inputRecebimentoNumero, BackofficeObjects.textRecebimentoNumero)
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
    await click(this.page, BackofficeObjects.recebimentoNumero00001);
  }

  // Page - Baixa de Parcelas - Backoffice: Corporate Ativo
  async calcularBtnBaixaParcela() {
    await click(this.page, ButtonsObjects.btnCalcular);
  }
  async alertClicarOkCalcularBaixaParcela(acao = () => this.calcularBtnBaixaParcela()) {
    await alertCheck(this.page, BackofficeObjects.alertTextCalcularBaixaParcela, acao);
    await this.page.waitForTimeout(1000)
  }
  async preencherValorPago() {
    await fill(this.page, BackofficeObjects.inputValorPago, BackofficeObjects.textValorPago)
  }
  async obterValorPagoComparar() {
    this.valorPagoComparar = await getLocator(this.page, BackofficeObjects.elValorPagoComparar)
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
    await alertCheck(this.page, BackofficeObjects.alertTextBaixaParcelaSucesso, acao);
    await this.page.waitForTimeout(1000)
  }

  // Page - Backoffice - Consulta de Baixa de Proposta
  async escolherDropdownConsultas() {
    await this.page.getByRole('link', { name: BackofficeObjects.textDropdownConsultas, exact: true }).hover();
  }
  async escolherDropdownConsultaDeCobranca() {
    await this.page.getByRole('link', { name: BackofficeObjects.textDropdownConsultaDeCobrancas, exact: true }).click();
  }

  // Page - Consulta de Cobrança
  async escolherTipoPesquisa() {
    await selectDropdown(this.page, BackofficeObjects.dropdownTipoPesquisa, { label: BackofficeObjects.optionTextTipoNumeroOperacao });
  }
  async preencherConteudo() {
    await fill(this.page, BackofficeObjects.inputConteudo, this.numeroProposta)
  }
  async escolherModulo() {
    await selectDropdown(this.page, BackofficeObjects.dropdownModulo, { label: BackofficeObjects.optionsModulo[0] });
  }
  async escolherPesquisaDeContratos() {
    await selectDropdown(this.page, BackofficeObjects.dropdownPesquisaDeContratos, { label: BackofficeObjects.optionsPesquisaDeContratos[0] });
  }
  async clicarIdOperacao() {
    await click(this.page, BackofficeObjects.idPesquisaConsultaCobranca);
  }
  async clicarParcelasSideBar() {
    await click(this.page, BackofficeObjects.elParcelasSideBar);
  }

  // Page - Consulta de Cobrança - Parcelas
  async obterDadosParcela(
    parcela: string = BackofficeObjects.textInputParcela[0],
    controle: string = BackofficeObjects.textControleParcela,
  ) {
    const numeroParcela = parcela.padStart(3, '0');
    const numeroControle = controle.padStart(2, '0');
    const linha = getLocator(this.page, BackofficeObjects.tabelaParcelas).getByRole('row')
      .filter({ has: this.page.locator(BackofficeObjects.colunaParcela)
        .filter({ hasText: new RegExp('^\\s*' + numeroParcela + '\\s*$') }) })
      .filter({ has: this.page.locator(BackofficeObjects.colunaControle)
        .filter({ hasText: new RegExp('^\\s*' + numeroControle + '\\s*$') }) });
    const tipo = (await linha.locator(BackofficeObjects.colunaTipo).innerText()).trim();
    const movimento = (await linha.locator(BackofficeObjects.colunaMovimento).innerText()).trim();
    return { parcela: numeroParcela, controle: numeroControle, tipo, movimento };
  }

}

