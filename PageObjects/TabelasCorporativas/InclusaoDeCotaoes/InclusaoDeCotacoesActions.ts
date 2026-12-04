import { type Page } from '@playwright/test';
import { InclusaoDeCotacoesObjects } from './InclusaoDeCotacoesObjects';
import { type EnvironmentData } from '../../../Scripts/environment';
import { execArgv } from 'process';
import { click, fill, alertCheck, getScope } from '../../../Scripts/actions';

export class TabelasCorporativasActions {
  constructor(private readonly page: Page) { }

  // Page - Inclusao de Cotacaoes
  async clicarCodIndexador() {
    await click(this.page, InclusaoDeCotacoesObjects.codIndexador);
  }
  // Modal - Pesquisa Cod Indexador
  async cancelarBtnCodIndexador() {
    await click(this.page, getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .locator(InclusaoDeCotacoesObjects.btnCancelar));
  }
  async fecharBtnCodIndexador() {
    await click(this.page, getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .locator(InclusaoDeCotacoesObjects.btnFechar));
  }
  async preencherCodIndexador(codigo: string) {
    await fill(this.page, getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .locator(InclusaoDeCotacoesObjects.inputPesquisaIndexador), codigo);
  }
  async pesquisarBtnCodIndexador() {
    await getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .locator(InclusaoDeCotacoesObjects.btnPesquisar).click();
  }
  async escolherCodIndexador(codigo: string) {
    await getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .getByRole('link', { name: codigo, exact: true }).click();
  }
  async clicarNextPageCodIndexador() {
    await click(this.page, getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .locator(InclusaoDeCotacoesObjects.nextPageCodIndexador));
  }
  async clicarUSCodIndexador() {
    await click(this.page, getScope(this.page, InclusaoDeCotacoesObjects.framePesquisaIndexador)
      .locator(InclusaoDeCotacoesObjects.usCodIndexador));
  }
  // Page - Inclusao de Cotacaoes
  async confirmarBtnInclusaoCotacoes() {
    await click(this.page, InclusaoDeCotacoesObjects.btnConfirmar);
  }
  async cancelarBtnInclusaoCotacoes() {
    await click(this.page, InclusaoDeCotacoesObjects.btnCancelar);
  }
  async voltarBtnInclusaoCotacoes() {
    await click(this.page, InclusaoDeCotacoesObjects.btnVoltar);
  }

  // Modal - Cadastro de Cotacoes
  async cancelarBtnCadastroCotacao() {
    await click(this.page, InclusaoDeCotacoesObjects.btnCancelar);
  }
  async voltarBtnCadastroCotacao() {
    await click(this.page, InclusaoDeCotacoesObjects.btnVoltar);
  }
  async preencherTaxaIndiceCotacao(taxa: string = InclusaoDeCotacoesObjects.valorTaxaIndice) {
    await fill(this.page, InclusaoDeCotacoesObjects.taxaIndice, taxa);
  }
  async confirmarBtnCadastroCotacao() {
    await click(this.page, InclusaoDeCotacoesObjects.btnConfirmar);
  }
  async alertClicarOkCotacaoIncluida(acao = () => this.confirmarBtnCadastroCotacao()) {
    await alertCheck(this.page, InclusaoDeCotacoesObjects.textAlertCotacaoincluida, acao);
  }

}
