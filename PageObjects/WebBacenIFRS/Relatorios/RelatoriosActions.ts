import { type Page } from '@playwright/test';
import { RelatoriosObjects } from './RelatoriosObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate, getScope } from '../../../Scripts/actions';


export class RelatoriosActions {


  constructor(private readonly page: Page) { }
  // Page - Web Bacen IFRS
  async escolherDropdownIntegracoes() {
    await this.page.getByRole('button', { name: RelatoriosObjects.dropdownTextIntegracoes, exact: true }).hover();
  }

  // Relatorio 3040
  async escolherDropdownRelatorio3040() {
    await this.page.getByRole('button', { name: RelatoriosObjects.dropdownText3040.trim(), exact: true }).hover();
  }
  async escolherDropdownGerarInformacao(tipo: '3040' | '3044' | '3050' = '3040') {
    await click(this.page, RelatoriosObjects.elGerarInformacao[tipo]);
  }

  // Relatorio 3044
  async escolherDropdownRelatorio3044() {
    await this.page.getByRole('button', { name: RelatoriosObjects.dropdownText3044.trim(), exact: true }).hover();
  }
  async preencherDataFinal(data: string = RelatoriosObjects.textDataFinal) {
    await fillDate(this.page, RelatoriosObjects.inputDataFinal, data)
  }
  async preencherDataInicial(data: string) {
    if (await this.page.locator(RelatoriosObjects.inputDataInicial).isEditable()) {
      await fillDate(this.page, RelatoriosObjects.inputDataInicial, data);
    }
  }

  // Relatorio 3050
  async escolherDropdownRelatorio3050() {
    await this.page.getByRole('button', { name: RelatoriosObjects.dropdownText3050.trim(), exact: true }).hover();
  }
  async preencherInicioReferencia(data: string) {
    await fillDate(this.page, RelatoriosObjects.inputInicioReferencia, data);
  }
  async preencherFimReferencia(data: string) {
    await fillDate(this.page, RelatoriosObjects.inputFimReferencia, data);
  }
  async preencherDataReferencia(data: string) {
    await fillDate(this.page, RelatoriosObjects.inputDataReferencia, data);
  }
  async clicarPesquisaEmpresa() {
    await click(this.page, RelatoriosObjects.elPesquisarEmpresa);
  }
  async clicarPesquisaProduto() {
    await click(this.page, RelatoriosObjects.elPesquisaProduto);
  }


  // Modal - Pesquisar Empresa
  async pesquisarBtnEmpresa() {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.btnPesquisar));
  }
  async clicarIdEmpresa(empresa: string = RelatoriosObjects.textIdEmpresa) {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.tabelaPesquisa)
      .getByRole('link', { name: empresa, exact: true }));
  }
  async cancelarBtnEmpresa() {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.btnCancelar));
  }
  async fecharBtnEmpresa() {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.btnFechar));
  }

  // Modal - Pesquisar Produto
  async pesquisarBtnProduto() {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.btnPesquisar));
  }
  async clicarIdProduto(produto: string = RelatoriosObjects.textIdProduto) {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.tabelaPesquisa)
      .getByRole('link', { name: produto, exact: true }));
  }
  async preencherProduto000(produto: string = RelatoriosObjects.textCodigoProduto) {
    await fill(this.page, RelatoriosObjects.inputCodigoProduto, produto)
  }
  async cancelarBtnProduto() {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.btnCancelar));
  }
  async fecharBtnProduto() {
    await click(this.page, getScope(this.page, RelatoriosObjects.framePesquisa).locator(RelatoriosObjects.btnFechar));
  }

  // Relatorio 3040
  async confirmarBtnGerarRelatorio3040() {
    await click(this.page, RelatoriosObjects.btnConfirmar);
  }
  async cancelarBtnGerarRelatorio3040() {
    await click(this.page, RelatoriosObjects.btnCancelar);
  }
  async voltarBtnGerarRelatorio3040() {
    await click(this.page, RelatoriosObjects.btnVoltar);
  }
  async exportarLogBtnGerarRelatorio3040() {
    await click(this.page, RelatoriosObjects.btnExportarLog);
  }


}

