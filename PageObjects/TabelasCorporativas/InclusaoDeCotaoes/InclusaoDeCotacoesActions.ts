import { expect, type Page } from '@playwright/test';
import { InclusaoDeCotacoesObjects } from './InclusaoDeCotacoesObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { execArgv } from 'process';

export class TabelasCorporativasActions {
  constructor(private readonly page: Page) { }

  // Page - Inclusao de Cotacaoes
  async clicarCodIndexador() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.codIndexador, 'InclusaoDeCotacoesObjects.codIndexador'))
      .click();
  }
  // Modal - Pesquisa Cod Indexador
  async cancelarBtnCodIndexador() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnCancelar, 'InclusaoDeCotacoesObjects.btnCancelar'))
      .click();
  }
  async fecharBtnCodIndexador() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnFechar, 'InclusaoDeCotacoesObjects.btnFechar'))
      .click();
  }
  async pesquisarBtnCodIndexador() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnPesquisar, 'InclusaoDeCotacoesObjects.btnPesquisarCodIndexador'))
      .click();
  }
  async clicarNextPageCodIndexador() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.nextPageCodIndexador, 'InclusaoDeCotacoesObjects.nextPageCodIndexador'))
      .click();
  }
  async clicarUSCodIndexador() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.usCodIndexador, 'InclusaoDeCotacoesObjects.usCodIndexador'))
      .click();
  }
  // Page - Inclusao de Cotacaoes
  async confirmarBtnInclusaoCotacoes() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnConfirmar, 'InclusaoDeCotacoesObjects.btnConfirmar'))
      .click();
  }
  async cancelarBtnInclusaoCotacoes() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnCancelar, 'InclusaoDeCotacoesObjects.btnCancelar'))
      .click();
  }
  async voltarBtnInclusaoCotacoes() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnVoltar, 'InclusaoDeCotacoesObjects.btnVoltar'))
      .click();
  }

  // Modal - Cadastro de Cotacoes
  async cancelarBtnCadastroCotacao() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnCancelar, 'InclusaoDeCotacoesObjects.btnCancelar'))
      .click();
  }
  async voltarBtnCadastroCotacao() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnVoltar, 'InclusaoDeCotacoesObjects.btnVoltar'))
      .click();
  }
  async preencherTaxaIndiceCotacao() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.taxaIndice, 'InclusaoDeCotacoesObjects.taxaIndice'))
      .fill(InclusaoDeCotacoesObjects.valorTaxaIndice);
  }
  async confirmarBtnCadastroCotacao() {
    await this.page
      .locator(requireConfigured(InclusaoDeCotacoesObjects.btnConfirmar, 'InclusaoDeCotacoesObjects.btnConfirmar'))
      .click();
  }
  async alertClicarOkCotacaoIncluida() {
    this.page.once('dialog', async (dialog) => {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe(InclusaoDeCotacoesObjects.textAlertCotacaoincluida);
      await dialog.accept();
    });

    await this.page.getByText('OK', { exact: true }).click();

  }

}
