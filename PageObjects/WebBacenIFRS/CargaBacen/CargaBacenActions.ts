import { type Page } from '@playwright/test';
import { CargaBacenObjects } from './CargaBacenObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab, fillDate } from '../../../Scripts/actions';


export class CargaBacenActions {


  constructor(private readonly page: Page) { }
  // Page - Web Bacen IFRS
  async escolherDropdownProcessamento() {
    await this.page.getByRole('link', { name: CargaBacenObjects.dropdownTextProcessamento, exact: true }).hover();
  }
  async escolherDropdownCargaBacen() {
    await this.page.getByRole('link', { name: CargaBacenObjects.dropdownTextCargaBacen, exact: true }).hover();
  }
  async escolherDropdownProcessar() {
    await this.page.getByRole('link', { name: CargaBacenObjects.dropdownTextProcessar, exact: true }).click();
  }

  // Page - Carga Bacen
  async preencherDataReferencia(data: string) {
    await fillDate(this.page, CargaBacenObjects.inputDataReferencia, data);
  }
  async escolherCargaMensal() {
    await this.page.locator(CargaBacenObjects.checkOpcaoCargaMensal).check();
  }
  async clicarOkRequisicao() {
    await click(this.page, CargaBacenObjects.btnOkRequisicao);
  }
  async obterDatasUltimaCarga() {
    const datas: Record<string, string> = {};
    for (const sistema of await this.page.locator(CargaBacenObjects.checkSistemasSelecionados).all()) {
      const codigo = await sistema.getAttribute('value');
      const texto = await sistema.evaluate(elemento => elemento.closest('label')?.textContent || '');
      const data = texto.match(/\d{2}\/\d{2}\/\d{4}/)?.[0];
      if (codigo && data) datas[codigo] = data;
    }
    return datas;
  }

  async checarTodosMenosAntecipacaoDeRecebiveis() {
    const sistemas = this.page.locator(CargaBacenObjects.checkSistemasSelecionados);
    await sistemas.first().waitFor({ state: 'visible' });
    for (const sistema of await sistemas.all()) {
      await sistema.setChecked(await sistema.getAttribute('value') !== '800');
    }
  }
  async exportarLogBtnCargaBacen() {
    await click(this.page, ButtonsObjects.btnExportarLog);
  }
  async confimarBtnCargaBacen() {
    await click(this.page, ButtonsObjects.btnConfirmar);
  }
  async voltarBtnCargaBacen() {
    await click(this.page, ButtonsObjects.btnVoltar);
  }
  async cancelarBtnCargaBacen() {
    await click(this.page, ButtonsObjects.btnCancelar);
  }
}

