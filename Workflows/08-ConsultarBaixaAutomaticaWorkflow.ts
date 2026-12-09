import { test, type Page } from '@playwright/test';
import { ConsultaBaixaAutomaticaActions } from '../PageObjects/DuploControle/ConsultaBaixaAutomaticaActions';
import { type DadosConsultaBaixaAutomatica } from '../Scripts/fluxoData';

export type ValidacoesConsultaBaixaAutomatica = Record<'menu' | 'roteiro' | 'filtro' | 'periodo' | 'resultado', (page: Page) => Promise<void>>;

export class ConsultarBaixaAutomaticaWorkflow {
  constructor(private readonly page: Page) { }

  async executar(dados: DadosConsultaBaixaAutomatica, validar: ValidacoesConsultaBaixaAutomatica) {
    const consulta = new ConsultaBaixaAutomaticaActions(this.page);
    const etapa = async (nome: keyof ValidacoesConsultaBaixaAutomatica, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };
    await etapa('menu', '01 - Acessar Duplo Controle e Aprovação / Consulta', async () => {
      await consulta.prepararInicializacaoDiaria(dados.data);
      await consulta.escolherDropdownEsteira();
      await consulta.clicarAprovacaoConsulta();
    });
    await etapa('roteiro', '02 - Selecionar Lançamento e roteiro da baixa', async () => {
      await consulta.escolherCatgeoria();
      await consulta.escolherRoteiro(dados.roteiro);
    });
    await etapa('filtro', '03 - Abrir opções de consulta', () => consulta.clicarBtnFiltro());
    await etapa('periodo', '04 - Marcar todos os status, informar período e selecionar Fase 1', async () => {
      await consulta.marcarTodosChecksPropostas();
      await consulta.preencherDataInicial(dados.dataInicial);
      await consulta.preencherDataFinal(dados.dataFinal);
      await consulta.garantirFaseSelecionada();
    });
    const periodo = await consulta.obterPeriodoConsulta();
    await etapa('resultado', '05 - Aplicar filtros e atualizar consulta, sem aprovar baixas', async () => {
      await consulta.confirmarFiltro();
      await consulta.atualizarConsulta();
    });
    const resultado = await consulta.obterResultadoConsulta();
    return { page: this.page, ...periodo, roteiro: dados.roteiro, resultado };
  }
}
