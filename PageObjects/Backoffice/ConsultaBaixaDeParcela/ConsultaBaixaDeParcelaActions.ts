import { type Page } from '@playwright/test';
import { ConsultaBaixaDeParcelaObjects } from './ConsultaBaixaDeParcelasObjects';
import { ButtonsObjects } from '../../Buttons/ButtonsObjects';
import { requireConfigured, type EnvironmentData } from '../../../Scripts/environment';
import { selectDropdown, click, fill, alertCheck, getLocator, pressTab } from '../../../Scripts/actions';


export class ConsultaBaixaDeParcelaActions {

  constructor(private readonly page: Page) { }

  private numeroProposta = ''
  private valorPagoComparar = ''
  // Page - Backoffice - Consulta de Baixa de Proposta
  async escolherDropdownConsultas() {
    await this.page.getByRole('button', { name: ConsultaBaixaDeParcelaObjects.textDropdownConsultas, exact: true }).hover();
  }
  async escolherDropdownConsultaDeCobranca() {
    await this.page.getByRole('link', { name: ConsultaBaixaDeParcelaObjects.textDropdownConsultaDeCobrancas, exact: true }).click();
  }

  // Page - Consulta de Cobrança
  async escolherTipoPesquisa() {
    await selectDropdown(this.page, ConsultaBaixaDeParcelaObjects.dropdownTipoPesquisa, { label: ConsultaBaixaDeParcelaObjects.optionTextTipoNumeroOperacao });
  }
  async preencherConteudo(numeroProposta: string = this.numeroProposta) {
    this.numeroProposta = requireConfigured(numeroProposta, 'número da proposta para consultar a baixa');
    await fill(this.page, ConsultaBaixaDeParcelaObjects.inputConteudo, this.numeroProposta)
  }
  async escolherModulo(modulo: string = ConsultaBaixaDeParcelaObjects.optionsModulo[0]) {
    await selectDropdown(this.page, ConsultaBaixaDeParcelaObjects.dropdownModulo, { label: modulo });
  }
  async escolherPesquisaDeContratos(pesquisa: string = ConsultaBaixaDeParcelaObjects.optionsPesquisaDeContratos[0]) {
    await selectDropdown(this.page, ConsultaBaixaDeParcelaObjects.dropdownPesquisaDeContratos, { label: pesquisa });
  }
  async pesquisarBtnConsultaCobranca() {
    await click(this.page, ConsultaBaixaDeParcelaObjects.btnPesquisar);
  }
  async clicarIdOperacao() {
    await click(this.page, getLocator(this.page, ConsultaBaixaDeParcelaObjects.tabelaOperacoes)
      .getByRole('link', { name: this.numeroProposta, exact: true }));
  }
  async clicarParcelasSideBar() {
    await click(this.page, ConsultaBaixaDeParcelaObjects.elParcelasSideBar);
  }

  // Page - Consulta de Cobrança - Parcelas
  async obterDadosParcela(
    parcela: string = ConsultaBaixaDeParcelaObjects.textInputParcela[0],
    controle: string = ConsultaBaixaDeParcelaObjects.textControleParcela,
  ) {
    const numeroParcela = parcela.padStart(3, '0');
    const numeroControle = controle.padStart(2, '0');
    const linha = getLocator(this.page, ConsultaBaixaDeParcelaObjects.tabelaParcelas).getByRole('row')
      .filter({
        has: this.page.locator(ConsultaBaixaDeParcelaObjects.colunaParcela)
          .filter({ hasText: new RegExp('^\\s*' + numeroParcela + '\\s*$') })
      })
      .filter({
        has: this.page.locator(ConsultaBaixaDeParcelaObjects.colunaControle)
          .filter({ hasText: new RegExp('^\\s*' + numeroControle + '\\s*$') })
      });
    const tipo = (await linha.locator(ConsultaBaixaDeParcelaObjects.colunaTipo).innerText()).trim();
    const movimento = (await linha.locator(ConsultaBaixaDeParcelaObjects.colunaMovimento).innerText()).trim();
    return { parcela: numeroParcela, controle: numeroControle, tipo, movimento };
  }

}
