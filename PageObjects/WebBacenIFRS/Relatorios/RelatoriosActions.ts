import { type Page } from '@playwright/test';
import { RelatoriosObjects } from './RelatoriosObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions';


export class RelatoriosActions {


  constructor(private readonly page: Page) { }
  // Page - Web Bacen IFRS
  async escolherDropdownIntegracoes() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownTextIntegracoes, exact: true }).hover();
  }

  // Relatorio 3040
  async escolherDropdownRelatorio3040() {
    await this.page.getByRole('link', { name: RelatoriosObjects.dropdownTextIntegracoes, exact: true }).hover();
  }

  // Modal - Pesquisar Empresa
  async pesquisarBtnEmpresa() {
    await click(this.page, RelatoriosObjects.btnPesquisar);
  }
  async clicarIdEmpresa() {
    await click(this.page, this.page.locator(RelatoriosObjects.tabelaPesquisa)
      .getByRole('link', { name: RelatoriosObjects.textIdEmpresa, exact: true }));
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
  async clicarIdProduto() {
    await click(this.page, this.page.locator(RelatoriosObjects.tabelaPesquisa)
      .getByRole('link', { name: RelatoriosObjects.textIdProduto, exact: true }));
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

