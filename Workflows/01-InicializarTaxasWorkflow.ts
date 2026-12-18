import { test, type Page } from '@playwright/test';
import { TabelasCorporativasActions } from '../PageObjects/TabelasCorporativas/TabelasCorporativasActions';
import { TabelasCorporativasActions as InclusaoActions } from '../PageObjects/TabelasCorporativas/InclusaoDeCotaoes/InclusaoDeCotacoesActions';

export type EtapaCotacao = 'menu' | 'pesquisa' | 'indexador' | 'cadastro' | 'taxa' | 'inclusao';
export type ValidacoesCotacao = Record<EtapaCotacao, (page: Page) => Promise<void>>;

export class InicializarTaxasWorkflow {
  constructor(private readonly page: Page) { }

  async executar(dados: { indexador: string; taxa: string }, validar: ValidacoesCotacao, confirmar = false) {
    const tabelas = new TabelasCorporativasActions(this.page);
    const cotacao = new InclusaoActions(this.page);
    const etapa = async (nome: EtapaCotacao, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };
    await etapa('menu', '01 - Abrir inclusão de cotações', async () => {
      await tabelas.escolherAtivoDropdown();
      await tabelas.clicarOperacionalDropdown();
      await tabelas.clicarCotaçõesInDropdown();
      await tabelas.clicarIncluirInInDropdown();
    });
    await etapa('pesquisa', '02 - Pesquisar indexador', async () => {
      await cotacao.clicarCodIndexador();
      await cotacao.preencherCodIndexador();
      await cotacao.pesquisarBtnCodIndexador();
    });
    await etapa('indexador', '03 - Selecionar indexador', () => cotacao.escolherCodIndexador());
    await etapa('cadastro', '04 - Abrir cadastro da cotação', () => cotacao.confirmarBtnInclusaoCotacoes());
    await etapa('taxa', '05 - Informar taxa', () => cotacao.preencherTaxaIndiceCotacao(dados.taxa));
    // await etapa('inclusao', '06 - Confirmar cotação e conferir alerta', () => cotacao.alertClicarOkCotacaoIncluida());
    if (confirmar) await etapa('inclusao', '06 - Confirmar cotação e conferir alerta', () => cotacao.alertClicarOkCotacaoIncluida());
    return { page: this.page, indexador: dados.indexador, taxa: dados.taxa, confirmada: confirmar };
  }
}
