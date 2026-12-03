import { type Page } from '@playwright/test';
import { RelatoriosObjects } from './RelatoriosObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate } from '../../../Scripts/actions';


export class RelatoriosActions {


  constructor(private readonly page: Page) { }
  // Page - Web Bacen IFRS
  async escolherDropdownIntegracoes() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownTextIntegracoes, exact: true }).hover();
  }

  // Relatorio 3040
  async escolherDropdownRelatorio3040() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownText3040, exact: true }).hover();
  }
  async escolherDropdownGerarInformacao() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownTextGerarInformacao, exact: true }).click();
  }

  // Relatorio 3044
  async escolherDropdownRelatorio3044() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownText3044, exact: true }).hover();
  }
  async preencherDataFinal(data: string = RelatoriosObjects.textDataFinal) {
    await fillDate(this.page, RelatoriosObjects.inputDataFinal, data)
  }

  // Relatorio 3050
  async escolherDropdownRelatorio3050() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownText3050, exact: true }).hover();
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
    await click(this.page, RelatoriosObjects.btnPesquisar);
  }
  async clicarIdEmpresa(empresa: string = RelatoriosObjects.textIdEmpresa) {
    await click(this.page, this.page.locator(RelatoriosObjects.tabelaPesquisa)
      .getByRole('link', { name: empresa, exact: true }));
  }
  async cancelarBtnEmpresa() {
    await click(this.page, RelatoriosObjects.btnCancelar);
  }
  async fecharBtnEmpresa() {
    await click(this.page, RelatoriosObjects.btnFechar);
  }

  // Modal - Pesquisar Produto
  async pesquisarBtnProduto() {
    await click(this.page, RelatoriosObjects.btnPesquisar);
  }
  async clicarIdProduto(produto: string = RelatoriosObjects.textIdProduto) {
    await click(this.page, this.page.locator(RelatoriosObjects.tabelaPesquisa)
      .getByRole('link', { name: produto, exact: true }));
  }
  async preencherProduto000(produto: string = RelatoriosObjects.textCodigoProduto) {
    await fill(this.page, RelatoriosObjects.inputCodigoProduto, produto)
  }
  async cancelarBtnProduto() {
    await click(this.page, RelatoriosObjects.btnCancelar);
  }
  async fecharBtnProduto() {
    await click(this.page, RelatoriosObjects.btnFechar);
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

