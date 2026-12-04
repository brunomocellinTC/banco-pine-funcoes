import { test, type Page } from '@playwright/test';
import { BaixaDePropostaActions } from '../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaActions';
import { type DadosBaixa } from '../Scripts/fluxoData';

export type EtapaBaixa = 'menu' | 'tipo' | 'codigoFinanceiro' | 'pesquisaOperacao' | 'operacao' | 'parcela' | 'recebimento' | 'calculo' | 'baixa';
export type ValidacoesBaixa = Record<EtapaBaixa, (page: Page) => Promise<void>>;

export class BaixaPropostaWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  async executar(numeroProposta: string, dataLiquidacao: string, dados: DadosBaixa, validar: ValidacoesBaixa) {
    const baixa = new BaixaDePropostaActions(this.page);
    const etapa = async (nome: EtapaBaixa, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };
    await etapa('menu', '01 - Abrir baixa de parcelas', async () => {
      await baixa.escolherTipoAtivo(this.ativo);
      await baixa.escolherDropdownLancamentos();
      await baixa.clicarBaixaDeProposta();
    });
    await etapa('tipo', '02 - Selecionar tipo de baixa', () => baixa.escolherTipoDeBaixa(dados.tipo));
    await etapa('codigoFinanceiro', '03 - Pesquisar e selecionar código financeiro', async () => {
      await baixa.clicarCodigoFinanceiro();
      await baixa.pesquisarBtnCodigoFinanceiro();
      await baixa.clicarCodigoFinanceiro001();
    });
    await etapa('pesquisaOperacao', '04 - Pesquisar proposta criada', async () => {
      await baixa.clicarNumeroOperacao();
      await baixa.escolherCheckNumeroProposta();
      await baixa.preencherNumeroProposta(numeroProposta);
      await baixa.pesquisarBtnNumeroProposta();
    });
    await etapa('operacao', '05 - Selecionar operação encontrada', () => baixa.clicarResultadoNumeroProposta());
    await etapa('parcela', '06 - Informar parcela e data de liquidação', async () => {
      await baixa.preencherNumeroParcela(dados.parcela);
      await baixa.preencherDataLiquidacao(dataLiquidacao);
    });
    await etapa('recebimento', '07 - Selecionar recebimento', async () => {
      await baixa.clicarRecebimento();
      await baixa.preencherRecebimentoNumero();
      await baixa.pesquisarBtnRecebimentoNumero();
      await baixa.clicarRecebimentoNumero();
    });
    await etapa('calculo', '08 - Preencher valor pago e calcular', async () => {
      await baixa.preencherValorPago(dados.valorPago);
      await baixa.calcularBtnBaixaParcela();
    });
    const valorPagoComparar = await baixa.obterValorPagoComparar();
    const dataLiquidacaoCapturada = await baixa.obterDataLiquidacao();
    await etapa('baixa', '09 - Confirmar baixa e conferir alerta', () => baixa.alertClicarOkConfirmarBaixaParcela());
    return { page: this.page, numeroProposta, parcela: dados.parcela, controle: dados.controle,
      tipo: dados.tipo, valorPagoComparar, dataLiquidacao: dataLiquidacaoCapturada };
  }
}
