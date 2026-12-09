import { test, type Page } from '@playwright/test';
import { ConsultaBaixaDeParcelaActions } from '../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelaActions';
import { BaixaDePropostaActions } from '../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaActions';

export type DadosParcela = { parcela: string; controle: string; tipo: string; movimento: string };
export type EtapaConsultaBaixa = 'menu' | 'filtro' | 'resultado' | 'parcelas';
export type ValidacoesConsultaBaixa = Record<EtapaConsultaBaixa, (page: Page) => Promise<void>> & {
  dados: (dados: DadosParcela) => Promise<void>;
};

export class ConsultarBaixaPropostaWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo', private readonly moduloConsulta = '009 - Corporate Ativo') { }

  async executar(numeroProposta: string, parcela: string, controle: string, validar: ValidacoesConsultaBaixa) {
    const consulta = new ConsultaBaixaDeParcelaActions(this.page);
    const etapa = async (nome: EtapaConsultaBaixa, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };
    await etapa('menu', '01 - Abrir consulta de cobrança', async () => {
      await new BaixaDePropostaActions(this.page).escolherTipoAtivo(this.ativo);
      await consulta.escolherDropdownConsultas();
      await consulta.escolherDropdownConsultaDeCobranca();
    });
    await etapa('filtro', '02 - Filtrar pela operação criada', async () => {
      await consulta.escolherTipoPesquisa();
      await consulta.preencherConteudo(numeroProposta);
      await consulta.escolherModulo(this.moduloConsulta);
      await consulta.escolherPesquisaDeContratos('Todos');
    });
    await etapa('resultado', '03 - Pesquisar operação', () => consulta.pesquisarBtnConsultaCobranca());
    await etapa('parcelas', '04 - Abrir parcelas da operação', async () => {
      await consulta.clicarIdOperacao();
      await consulta.clicarParcelasSideBar();
    });
    const dados = await test.step('05 - Ler e validar Tipo e Movimento da parcela ' + parcela + '/' + controle, async () => {
      const dados = await consulta.obterDadosParcela(parcela, controle);
      await validar.dados(dados);
      return dados;
    });
    return { page: this.page, numeroProposta, ...dados };
  }
}
