import { test, type Page } from '@playwright/test';
import { BaixaDePropostaActions } from '../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaActions';
import { BaixaDePropostaObjects } from '../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaObjects';
import { type DadosBaixa } from '../Scripts/fluxoData';

export type EtapaBaixa = 'menu' | 'tipo' | 'codigoFinanceiro' | 'pesquisaOperacao' | 'operacao' | 'parcela' | 'recebimento' | 'calculo' | 'baixa';
export type ValidacoesBaixa = Record<Exclude<EtapaBaixa, 'calculo'>, (page: Page) => Promise<void>> & {
  calculo: (page: Page, valorPago?: string) => Promise<void>;
};
export type ValidacoesPreviaBaixa = Omit<ValidacoesBaixa, 'baixa'>;

export class DarBaixaPropostaWorkflow {
  constructor(private readonly page: Page, private readonly ativo = 'Corporate Ativo') { }

  async preparar(numeroProposta: string, dataLiquidacao: string, dados: DadosBaixa, validar: ValidacoesPreviaBaixa) {
    const baixa = new BaixaDePropostaActions(this.page);
    const etapa = async (nome: Exclude<keyof ValidacoesPreviaBaixa, 'calculo'>, descricao: string, acao: () => Promise<unknown>) => {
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
    let valorPago = dados.valorPago;
    await test.step('08 - Preencher valor pago e calcular', async () => {
      if (dados.tipo === BaixaDePropostaObjects.optionsTipoDeBaixaArray[1]) {
        valorPago = await baixa.obterValorTotalParcela();
      }
      await baixa.preencherValorPago(valorPago);
      await baixa.calcularBtnBaixaParcela();
      await validar.calculo(this.page, valorPago);
    });
    const valorPagoComparar = await baixa.obterValorPagoComparar();
    const dataLiquidacaoCapturada = await baixa.obterDataLiquidacao();
    const tabelaCalculo = await baixa.obterTabelaCalculo();
    return { page: this.page, numeroProposta, parcela: dados.parcela, controle: dados.controle,
      tipo: dados.tipo, valorPago, valorPagoComparar, dataLiquidacao: dataLiquidacaoCapturada, tabelaCalculo };
  }

  async prepararEmSequencia(numeroProposta: string, dataLiquidacao: string, cenarios: DadosBaixa[], validar: (dados: DadosBaixa) => ValidacoesPreviaBaixa) {
    const resultados = [];
    for (const dados of cenarios) {
      const resultado = await test.step('Prévia da parcela ' + dados.parcela + ' - ' + dados.tipo + ', sem confirmar', async () => {
        const resultado = await this.preparar(numeroProposta, dataLiquidacao, dados, validar(dados));
        await test.step('09 - Voltar sem confirmar a baixa', async () => {
          await new BaixaDePropostaActions(this.page).voltarBtnBaixaParcela();
        });
        return resultado;
      });
      resultados.push(resultado);
    }
    return resultados;
  }

  async executar(numeroProposta: string, dataLiquidacao: string, dados: DadosBaixa, validar: ValidacoesBaixa) {
    const resultado = await this.preparar(numeroProposta, dataLiquidacao, dados, validar);
    await test.step('09 - Confirmar baixa e conferir alerta', async () => {
      await new BaixaDePropostaActions(this.page).alertClicarOkConfirmarBaixaParcela();
      await validar.baixa(this.page);
    });
    return { ...resultado, confirmada: true as const };
  }
}
