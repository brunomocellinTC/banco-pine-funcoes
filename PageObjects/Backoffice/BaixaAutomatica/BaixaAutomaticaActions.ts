import { type Page } from '@playwright/test';
import { BaixaAutomaticaObjects } from './BaixaAutomaticaObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, getScope, readText } from '../../../Scripts/actions';
import { normalizarData } from '../../../Scripts/dates';


export class BaixaDePropostaActions {

  constructor(private readonly page: Page) { }
  private numeroProposta = ''
  private valorPagoComparar = ''

  // Page - Backoffice
  async escolherTipoAtivo(ativo: string = BaixaAutomaticaObjects.optionBackoffice) {
    await selectDropdown(this.page, BaixaAutomaticaObjects.dropdowBackoffice, { label: ativo });
  }
  async escolherDropdownLancamentos() {
    await this.page.getByRole('button', { name: BaixaAutomaticaObjects.textDropdownLancamento.trim(), exact: true }).hover();
  }
  async clicarBaixaDeProposta() {
    await click(this.page, BaixaAutomaticaObjects.optionBaixaAutomatica);
  }

  // Page - Baixa de Parcelas Automática
  async preencherDataInicial(data: string = BaixaAutomaticaObjects.textDataInicial) {
    await fillDate(this.page, BaixaAutomaticaObjects.inputDataInicial, data)
  }
  async preencherDataFinal(data: string = BaixaAutomaticaObjects.textDataFinal) {
    await fillDate(this.page, BaixaAutomaticaObjects.inputDataFinal, data)
  }
  async preencherDataDeLancamento(data: string = BaixaAutomaticaObjects.textDataLancamento) {
    await fillDate(this.page, BaixaAutomaticaObjects.inputDataLancamento, data)
  }
  async escolherTipoDeOrigem() {
    await selectDropdown(this.page, BaixaAutomaticaObjects.dropdownTipoDeOrigem, { label: BaixaAutomaticaObjects.optionText1Agenda });
  }
  async clicarAgencia() {
    await click(this.page, BaixaAutomaticaObjects.elAgencia);
  }

  // Modal - Pesquisa Agencia
  async clicarCheckCodigoOrigem() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoOrigem).locator(BaixaAutomaticaObjects.checkCodigo).check();
  }
  async preencherCodigoOrigem(codigo: string = BaixaAutomaticaObjects.textCodigoOrigem) {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoOrigem).locator(BaixaAutomaticaObjects.inputCodigo).fill(codigo)
  }
  async pesquisarBtnPesquisaCodigoOrigem() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoOrigem).locator(ButtonsObjects.btnPesquisar).click();
  }
  async clicarIdCodigoOrigem(codigo: string = BaixaAutomaticaObjects.textCodigoOrigem) {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoOrigem).getByRole('link', { name: codigo, exact: true }).click();
  }
  async cancelarBtnPesquisaCodigoOrigem() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoOrigem).locator(ButtonsObjects.btnCancelar).click();
  }
  async fecharBtnPesquisaCodigoOrigem() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoOrigem).locator(ButtonsObjects.btnFechar).click();
  }

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  async pesquisarBtnBuscarParcelas() {
    await click(this.page, BaixaAutomaticaObjects.btnBuscarParcelas);
  }
  obterParcelaABaixar(numeroProposta: string, parcela: string) {
    return this.page.locator(BaixaAutomaticaObjects.tabelaParcelas).locator('tr')
      .filter({ has: this.page.getByRole('cell', { name: numeroProposta, exact: true }) })
      .filter({ has: this.page.getByRole('cell', { name: parcela, exact: true }) });
  }
  async marcarParcelaABaixar(numeroProposta: string, parcela: string) {
    await this.obterParcelaABaixar(numeroProposta, parcela).locator(BaixaAutomaticaObjects.checkParcela).check();
  }
  async clicarIDCodigoHistoricoFinanceiro() {
    await click(this.page, BaixaAutomaticaObjects.elHistoricoFinanceiroCodigo);
  }

  // Modal - Pequisa Codigo Historico Financeiro
  async clicarCheckCodigoHistoricoFinanceiro() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoHistoricoFinanceiro).locator(BaixaAutomaticaObjects.checkCodigo).check();
  }
  async preencherCodigoHistoricoFinanceiro(codigo: string = BaixaAutomaticaObjects.textCodigoHistoricoFinanceiro) {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoHistoricoFinanceiro).locator(BaixaAutomaticaObjects.inputCodigo).fill(codigo)
  }
  async pesquisarBtnPesquisaCodigoHistoricoFinanceiro() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoHistoricoFinanceiro).locator(ButtonsObjects.btnPesquisar).click();
  }
  async clicarIdCodigoHistoricoFinanceiro(codigo: string = BaixaAutomaticaObjects.textCodigoHistoricoFinanceiro) {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoHistoricoFinanceiro).getByRole('link', { name: codigo, exact: true }).click();
  }
  async cancelarBtnPesquisaCodigoHistoricoFinanceiro() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoHistoricoFinanceiro).locator(ButtonsObjects.btnCancelar).click();
  }
  async fecharBtnPesquisaCodigoHistoricoFinanceiro() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoHistoricoFinanceiro).locator(ButtonsObjects.btnFechar).click();
  }

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  async clicarIDCodigoLocalRecebimento() {
    await click(this.page, BaixaAutomaticaObjects.elPesquisaLocalRecebimento);
  }

  // Modal - Pequisa Codigo Local de Recebimento
  async clicarCheckCodigoLocalRecebimento() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoLocalRecebimento).locator(BaixaAutomaticaObjects.checkCodigo).check();
  }
  async preencherCodigoLocalRecebimento(codigo: string = BaixaAutomaticaObjects.textCodigoLocalRecebimento) {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoLocalRecebimento).locator(BaixaAutomaticaObjects.inputCodigo).fill(codigo)
  }
  async pesquisarBtnPesquisaCodigoLocalRecebimento() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoLocalRecebimento).locator(ButtonsObjects.btnPesquisar).click();
  }
  async clicarIdCodigoLocalRecebimento(codigo: string = BaixaAutomaticaObjects.textCodigoLocalRecebimento) {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoLocalRecebimento).getByRole('link', { name: codigo, exact: true }).click();
  }
  async cancelarBtnPesquisaCodigoLocalRecebimento() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoLocalRecebimento).locator(ButtonsObjects.btnCancelar).click();
  }
  async fecharBtnPesquisaCodigoLocalRecebimento() {
    await getScope(this.page, BaixaAutomaticaObjects.frameCodigoLocalRecebimento).locator(ButtonsObjects.btnFechar).click();
  }

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  async confirmarBtnBaixaAutomaticaParcelas() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnBaixaAutomaticaParcelas() {
    await click(this.page, BaixaAutomaticaObjects.btnVoltar);
  }
  async alertClicarOkDarBaixaAutomaticaParcela(acao = () => this.confirmarBtnBaixaAutomaticaParcelas()) {
    await alertCheck(this.page, BaixaAutomaticaObjects.alertTextConfirmarBaixaAutomaticaParcelas, acao);
    await this.page.waitForTimeout(1000)
  }
}
