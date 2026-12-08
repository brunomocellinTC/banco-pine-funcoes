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
  async preencherDataInicial() {
    await fill(this.page, BaixaAutomaticaObjects.inputDataInicial, BaixaAutomaticaObjects.textDataInicial)
  }
  async preencherDataFinal() {
    await fill(this.page, BaixaAutomaticaObjects.inputDataFinal, BaixaAutomaticaObjects.textDataFinal)
  }
  async preencherDataDeLancamento() {
    await fill(this.page, BaixaAutomaticaObjects.inputDataLancamento, BaixaAutomaticaObjects.textDataLancamento)
  }
  async escolherTipoDeOrigem() {
    await selectDropdown(this.page, BaixaAutomaticaObjects.dropdownTipoDeOrigem, { label: BaixaAutomaticaObjects.optionText1Agenda });
  }
  async clicarAgencia() {
    await click(this.page, BaixaAutomaticaObjects.elAgencia);
  }

  // Modal - Pesquisa Agencia
  async clicarCheckCodigoOrigem() {
    await click(this.page, BaixaAutomaticaObjects.checkCodigo);
  }
  async preencherCodigoOrigem() {
    await fill(this.page, BaixaAutomaticaObjects.inputCodigo, BaixaAutomaticaObjects.textCodigoOrigem)
  }
  async pesquisarBtnPesquisaCodigoOrigem() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async clicarIdCodigoOrigem() {
    await click(this.page, BaixaAutomaticaObjects.idCodigoOrigem000019);
  }
  async cancelarBtnPesquisaCodigoOrigem() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnPesquisaCodigoOrigem() {
    await click(this.page, ButtonsObjects.btnFechar);
  }

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  async pesquisarBtnBuscarParcelas() {
    await click(this.page, BaixaAutomaticaObjects.btnBuscarParcelas);
  }
  async marcarParcelaABaixar() {
    await click(this.page, BaixaAutomaticaObjects.checkParcelaABaixar);
  }
  async clicarIDCodigoHistoricoFinanceiro() {
    await click(this.page, BaixaAutomaticaObjects.idCodigoHistoricoFinanceiro);
  }

  // Modal - Pequisa Codigo Historico Financeiro
  async clicarCheckCodigoHistoricoFinanceiro() {
    await click(this.page, BaixaAutomaticaObjects.checkCodigo);
  }
  async preencherCodigoHistoricoFinanceiro() {
    await fill(this.page, BaixaAutomaticaObjects.inputCodigo, BaixaAutomaticaObjects.textCodigoHistoricoFinanceiro)
  }
  async pesquisarBtnPesquisaCodigoHistoricoFinanceiro() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async clicarIdCodigoHistoricoFinanceiro() {
    await click(this.page, BaixaAutomaticaObjects.idCodigoHistoricoFinanceiro);
  }
  async cancelarBtnPesquisaCodigoHistoricoFinanceiro() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnPesquisaCodigoHistoricoFinanceiro() {
    await click(this.page, ButtonsObjects.btnFechar);
  }

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  async clicarIDCodigoLocalRecebimento() {
    await click(this.page, BaixaAutomaticaObjects.idCodigoHistoricoFinanceiro);
  }

  // Modal - Pequisa Codigo Local de Recebimento
  async clicarCheckCodigoLocalRecebimento() {
    await click(this.page, BaixaAutomaticaObjects.checkCodigo);
  }
  async preencherCodigoLocalRecebimento() {
    await fill(this.page, BaixaAutomaticaObjects.inputCodigo, BaixaAutomaticaObjects.textCodigoLocalRecebimento)
  }
  async pesquisarBtnPesquisaCodigoLocalRecebimento() {
    await click(this.page, ButtonsObjects.btnPesquisar);
  }
  async clicarIdCodigoLocalRecebimento() {
    await click(this.page, BaixaAutomaticaObjects.idCodigoLocalRecebimento);
  }
  async cancelarBtnPesquisaCodigoLocalRecebimento() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
  async fecharBtnPesquisaCodigoLocalRecebimento() {
    await click(this.page, ButtonsObjects.btnFechar);
  }

  // Page - Baixa de Parcelas Automática - Backoffice: Corporate Ativo
  async confirmarBtnBaixaAutomaticaParcelas() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnBaixaAutomaticaParcelas() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async alertClicarOkDarBaixaAutomaticaParcela(acao = () => this.confirmarBtnBaixaAutomaticaParcelas()) {
    await alertCheck(this.page, BaixaAutomaticaObjects.alertTextConfirmarBaixaAutomaticaParcelas, acao);
    await this.page.waitForTimeout(1000)
  }
}
