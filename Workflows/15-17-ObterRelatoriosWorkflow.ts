import { test, type Page } from '@playwright/test';
import { RelatoriosActions } from '../PageObjects/WebBacenIFRS/Relatorios/RelatoriosActions';
import { RelatoriosObjects } from '../PageObjects/WebBacenIFRS/Relatorios/RelatoriosObjects';
import { getLocator, readText } from '../Scripts/actions';
import { normalizarData } from '../Scripts/dates';
import { confirmarProcessamento, conferirConclusaoOpcional, type ConfirmacaoProcessamento } from '../Scripts/processamento';

export type TipoRelatorio = '3040' | '3044' | '3050';
export type EtapaRelatorio = 'menu' | 'data' | 'empresa' | 'produto' | 'processamento';
export type ValidacoesRelatorio = Record<EtapaRelatorio, (page: Page) => Promise<void>>;
export type ValidacoesPreviaRelatorio = Pick<ValidacoesRelatorio, 'menu' | 'data' | 'empresa' | 'produto'>;
export type DadosRelatorio = { data: string; dataInicial?: string; empresa: string; produto: string; codigoProduto?: string };

export class ObterRelatoriosWorkflow {
  constructor(private readonly page: Page) { }

  async preparar(tipo: TipoRelatorio, dados: DadosRelatorio, validar: ValidacoesPreviaRelatorio) {
    const acoes = new RelatoriosActions(this.page);
    await test.step('01 - Abrir geração do relatório ' + tipo, async () => {
      await acoes.escolherDropdownIntegracoes();
      const abrir = {
        '3040': () => acoes.escolherDropdownRelatorio3040(),
        '3044': () => acoes.escolherDropdownRelatorio3044(),
        '3050': () => acoes.escolherDropdownRelatorio3050(),
      };
      await abrir[tipo]();
      await acoes.escolherDropdownGerarInformacao(tipo);
      await validar.menu(this.page);
    });
    await test.step('02 - Informar data do relatório ' + tipo, async () => {
      if (tipo === '3040') {
        if (await getLocator(this.page, RelatoriosObjects.inputDataReferencia).isEditable()) await acoes.preencherDataReferencia(dados.data);
      }
      else if (tipo === '3044') {
        if (dados.dataInicial) await acoes.preencherDataInicial(dados.dataInicial);
        if (await getLocator(this.page, RelatoriosObjects.inputDataFinal).isEditable()) await acoes.preencherDataFinal(dados.data);
      } else {
        if (await getLocator(this.page, RelatoriosObjects.inputInicioReferencia).isEditable()) await acoes.preencherInicioReferencia(dados.dataInicial ?? dados.data);
        if (await getLocator(this.page, RelatoriosObjects.inputFimReferencia).isEditable()) await acoes.preencherFimReferencia(dados.data);
      }
      await validar.data(this.page);
    });
    await test.step('03 - Pesquisar e selecionar empresa', async () => {
      await acoes.clicarPesquisaEmpresa();
      await acoes.pesquisarBtnEmpresa();
      await acoes.clicarIdEmpresa(dados.empresa);
      await validar.empresa(this.page);
    });
    await test.step('04 - Pesquisar e selecionar produto', async () => {
      await acoes.clicarPesquisaProduto();
      await acoes.pesquisarBtnProduto();
      await acoes.clicarIdProduto(dados.produto);
      if (dados.codigoProduto !== undefined) await acoes.preencherProduto000(dados.codigoProduto);
      await validar.produto(this.page);
    });
    const campoData = tipo === '3040' ? RelatoriosObjects.inputDataReferencia
      : tipo === '3044' ? RelatoriosObjects.inputDataFinal : RelatoriosObjects.inputFimReferencia;
    const dataInicial = tipo === '3040' ? undefined : normalizarData(await readText(this.page,
      tipo === '3044' ? RelatoriosObjects.inputDataInicial : RelatoriosObjects.inputInicioReferencia));
    return { page: this.page, tipo, data: normalizarData(await readText(this.page, campoData)), dataInicial,
      empresa: await readText(this.page, RelatoriosObjects.inputCodigoEmpresa),
      produto: await readText(this.page, RelatoriosObjects.inputCodigoProduto) };
  }

  async prepararEmSequencia(cenarios: Array<{ tipo: TipoRelatorio; dados: DadosRelatorio }>, validar: (tipo: TipoRelatorio, dados: DadosRelatorio) => ValidacoesPreviaRelatorio) {
    for (const { tipo, dados } of cenarios) {
      await test.step('Prévia do relatório ' + tipo + ', sem confirmar', async () => {
        await this.preparar(tipo, dados, validar(tipo, dados));
        await test.step('05 - Voltar ao menu de Integrações', async () => {
          await new RelatoriosActions(this.page).voltarBtnGerarRelatorio3040();
        });
      });
    }
    return { page: this.page };
  }

  async executar(tipo: TipoRelatorio, dados: DadosRelatorio, validar: ValidacoesRelatorio) {
    const resultado = await this.preparar(tipo, dados, validar);
    const acoes = new RelatoriosActions(this.page);
    await test.step('05 - Gerar relatório ' + tipo + ' e conferir conclusão', async () => {
      await acoes.confirmarBtnGerarRelatorio3040();
      await validar.processamento(this.page);
    });
    return resultado;
  }

  async confirmar(tipo: TipoRelatorio, dados: DadosRelatorio, validar: ValidacoesPreviaRelatorio,
    processamento: ConfirmacaoProcessamento & { textoSucesso: string }) {
    const resultado = await this.preparar(tipo, dados, validar);
    const envio = await confirmarProcessamento(this.page, () => new RelatoriosActions(this.page).confirmarBtnGerarRelatorio3040(), processamento);
    const conclusaoVerificada = await conferirConclusaoOpcional(this.page, RelatoriosObjects.elStatusProcessamento, processamento.textoSucesso);
    return { ...resultado, ...envio, conclusaoVerificada };
  }
}
