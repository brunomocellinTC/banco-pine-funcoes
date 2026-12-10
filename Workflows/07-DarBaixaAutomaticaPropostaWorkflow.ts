import { test, type Page } from '@playwright/test';
import { BaixaDePropostaActions as BaixaAutomaticaActions } from '../PageObjects/Backoffice/BaixaAutomatica/BaixaAutomaticaActions';
import { type DadosPreviaBaixaAutomatica } from '../Scripts/fluxoData';
import { readText } from '../Scripts/actions';
import { normalizarData } from '../Scripts/dates';
import { BaixaAutomaticaObjects } from '../PageObjects/Backoffice/BaixaAutomatica/BaixaAutomaticaObjects';

export type EtapaBaixaAutomatica = 'menu' | 'datas' | 'origem' | 'pesquisaParcelas' | 'parcela' | 'historico' | 'recebimento' | 'previa';
export type ValidacoesBaixaAutomatica = Record<EtapaBaixaAutomatica, (page: Page) => Promise<void>>;

export class DarBaixaAutomaticaPropostaWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  async preparar(dados: DadosPreviaBaixaAutomatica, validar: ValidacoesBaixaAutomatica) {
    const baixa = new BaixaAutomaticaActions(this.page);
    const etapa = async (nome: EtapaBaixaAutomatica, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };
    await etapa('menu', '01 - Abrir baixa de parcelas automática', async () => {
      await baixa.escolherTipoAtivo(this.ativo);
      await baixa.escolherDropdownLancamentos();
      await baixa.clicarBaixaDeProposta();
    });
    await etapa('datas', '02 - Informar datas e selecionar origem Agência', async () => {
      await baixa.preencherDataInicial(dados.dataInicial);
      await baixa.preencherDataFinal(dados.dataFinal);
      await baixa.preencherDataDeLancamento(dados.dataLancamento);
      await baixa.escolherTipoDeOrigem();
    });
    await etapa('origem', '03 - Pesquisar e selecionar agência pelo código de origem', async () => {
      await baixa.clicarAgencia();
      await baixa.clicarCheckCodigoOrigem();
      await baixa.preencherCodigoOrigem(dados.codigoOrigem);
      await baixa.pesquisarBtnPesquisaCodigoOrigem();
      await baixa.clicarIdCodigoOrigem(dados.codigoOrigem);
    });
    await etapa('pesquisaParcelas', '04 - Buscar parcelas', () => baixa.pesquisarBtnBuscarParcelas());
    await etapa('parcela', '05 - Marcar parcela ' + dados.parcela + ' da proposta ' + dados.numeroProposta,
      () => baixa.marcarParcelaABaixar(dados.numeroProposta, dados.parcela));
    await etapa('historico', '06 - Pesquisar e selecionar código do histórico financeiro', async () => {
      await baixa.clicarIDCodigoHistoricoFinanceiro();
      await baixa.clicarCheckCodigoHistoricoFinanceiro();
      await baixa.preencherCodigoHistoricoFinanceiro(dados.codigoHistoricoFinanceiro);
      await baixa.pesquisarBtnPesquisaCodigoHistoricoFinanceiro();
      await baixa.clicarIdCodigoHistoricoFinanceiro(dados.codigoHistoricoFinanceiro);
    });
    await etapa('recebimento', '07 - Pesquisar e selecionar local de recebimento', async () => {
      await baixa.clicarIDCodigoLocalRecebimento();
      await baixa.clicarCheckCodigoLocalRecebimento();
      await baixa.preencherCodigoLocalRecebimento(dados.codigoLocalRecebimento);
      await baixa.pesquisarBtnPesquisaCodigoLocalRecebimento();
      await baixa.clicarIdCodigoLocalRecebimento(dados.codigoLocalRecebimento);
    });
    await test.step('08 - Conferir prévia sem clicar em Confirmar', () => validar.previa(this.page));
    return { page: this.page, numeroProposta: dados.numeroProposta, parcela: dados.parcela,
      dataInicial: normalizarData(await readText(this.page, BaixaAutomaticaObjects.inputDataInicial)),
      dataFinal: normalizarData(await readText(this.page, BaixaAutomaticaObjects.inputDataFinal)),
      dataLancamento: normalizarData(await readText(this.page, BaixaAutomaticaObjects.inputDataLancamento)),
      codigoHistoricoFinanceiro: await readText(this.page, BaixaAutomaticaObjects.inputCodigoHistoricoFinanceiroSelecionado),
    };
  }
}
