import { test, type Page } from '@playwright/test';
import { RelatoriosActions } from '../PageObjects/WebBacenIFRS/Relatorios/RelatoriosActions';

export type TipoRelatorio = '3040' | '3044' | '3050';
export type EtapaRelatorio = 'menu' | 'data' | 'empresa' | 'produto' | 'processamento';
export type ValidacoesRelatorio = Record<EtapaRelatorio, (page: Page) => Promise<void>>;

export class RelatorioWorkflow {
  constructor(private readonly page: Page) { }

  async executar(tipo: TipoRelatorio, dados: { data: string; empresa: string; produto: string; codigoProduto: string }, validar: ValidacoesRelatorio) {
    const acoes = new RelatoriosActions(this.page);
    await test.step('01 - Abrir geração do relatório ' + tipo, async () => {
      await acoes.escolherDropdownIntegracoes();
      const abrir = {
        '3040': () => acoes.escolherDropdownRelatorio3040(),
        '3044': () => acoes.escolherDropdownRelatorio3044(),
        '3050': () => acoes.escolherDropdownRelatorio3050(),
      };
      await abrir[tipo]();
      await acoes.escolherDropdownGerarInformacao();
      await validar.menu(this.page);
    });
    await test.step('02 - Informar data do relatório ' + tipo, async () => {
      if (tipo === '3040') await acoes.preencherDataReferencia(dados.data);
      else await acoes.preencherDataFinal(dados.data);
      await validar.data(this.page);
    });
    await test.step('03 - Pesquisar e selecionar empresa', async () => {
      await acoes.clicarPesquisaEmpresa();
      await acoes.pesquisarBtnEmpresa();
      await acoes.clicarIdEmpresa(dados.empresa);
      await validar.empresa(this.page);
    });
    await test.step('04 - Pesquisar produto e informar código final', async () => {
      await acoes.clicarPesquisaProduto();
      await acoes.pesquisarBtnProduto();
      await acoes.clicarIdProduto(dados.produto);
      await acoes.preencherProduto000(dados.codigoProduto);
      await validar.produto(this.page);
    });
    await test.step('05 - Gerar relatório ' + tipo + ' e conferir conclusão', async () => {
      await acoes.confirmarBtnGerarRelatorio3040();
      await validar.processamento(this.page);
    });
    return { page: this.page, tipo, data: dados.data, empresa: dados.empresa, produto: dados.codigoProduto };
  }
}
