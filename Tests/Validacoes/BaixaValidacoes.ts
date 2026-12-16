import { expect, test, type Page } from '@playwright/test';
import { BaixaDePropostaObjects as Objects } from '../../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaObjects';
import { ConsultaBaixaDeParcelaObjects as Consulta } from '../../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelasObjects';
import { getLocator, getScope } from '../../Scripts/actions';
import { isPlaceholder } from '../../Scripts/environment';
import { type DadosBaixa } from '../../Scripts/fluxoData';
import { type ValidacoesBaixa } from '../../Workflows/05-DarBaixaPropostaWorkflow';
import { type ValidacoesConsultaBaixa } from '../../Workflows/06-ConsultarBaixaPropostaWorkflow';
import { validarDadosParcela } from './BackofficeValidacoes';
import { numeroBR, validarDataCampo } from './FluxoValidacoes';
import { BaixaDePropostaActions } from '../../PageObjects/Backoffice/BaixaDeProposta/BaixaDePropostaActions';
import { type ValidacoesPreviaBaixa } from '../../Workflows/05-DarBaixaPropostaWorkflow';

type LinhaCalculo = { nome: string; parcela: string; pago: string; desconto: string; saldo: string };

function centavos(valor: string): number {
  if (!valor.trim()) return 0;
  expect(valor, 'Valor monetário da tabela de cálculo').toMatch(/^-?(?:\d{1,3}(?:\.\d{3})+|\d+),\d{2}$/);
  return Math.round(numeroBR(valor) * 100);
}

export function validarTabelaCalculo(linhas: LinhaCalculo[], valorPago: string) {
  const total = linhas.find(linha => linha.nome === 'Total');
  expect(linhas.filter(linha => linha.nome === 'Total'), 'Uma única linha Total no cálculo').toHaveLength(1);
  expect(total, 'Linha Total da tabela de cálculo').toBeDefined();
  expect(centavos(total!.parcela), 'Valor total da parcela').toBeGreaterThan(0);
  expect(centavos(total!.pago), 'Total pago deve corresponder ao valor informado').toBe(Math.round(numeroBR(valorPago) * 100));
  for (const linha of linhas) {
    expect(centavos(linha.pago) + centavos(linha.desconto) + centavos(linha.saldo),
      'Pago + desconto + saldo da linha ' + linha.nome).toBe(centavos(linha.parcela));
  }
  const componentes = linhas.filter(linha => linha.nome !== 'Total' && linha.nome !== 'Total Curva');
  expect(componentes.some(linha => linha.nome === 'Principal'), 'Componente Principal da tabela').toBe(true);
  for (const coluna of ['parcela', 'pago', 'desconto', 'saldo'] as const) {
    expect(componentes.reduce((soma, linha) => soma + centavos(linha[coluna]), 0),
      'Soma dos componentes da coluna ' + coluna).toBe(centavos(total![coluna]));
  }
}

export function criarValidacoesPreviaBaixa(numero: string, data: string, dados: DadosBaixa): ValidacoesPreviaBaixa {
  const validar = criarValidacoesBaixa(numero, data, dados);
  const conferirIdentificacao = async (page: Page) => test.step('Conferir identificação da baixa preservada após os postbacks', async () => {
    await expect(getLocator(page, Objects.inputNumeroOperacao), 'Número da operação preservado').toHaveValue(numero);
    await expect(getLocator(page, Objects.inputCodigoFinanceiro), 'Código financeiro preservado').toHaveValue('001');
    await expect(getLocator(page, Objects.dropdownTipoDeBaixa).locator('option:checked'), 'Tipo de baixa preservado').toHaveText(dados.tipo);
    await expect(getLocator(page, Objects.inputParcela), 'Parcela preservada').toHaveValue(dados.parcela);
    await validarDataCampo(page, Objects.inputDataLiquidacao, data);
  });
  return {
    ...validar,
    codigoFinanceiro: async page => {
      await expect(getLocator(page, Objects.inputCodigoFinanceiro)).toHaveValue('001');
      await expect(page.locator(Objects.frameCodigoFinanceiro), 'Modal do código financeiro fechado').toBeHidden();
    },
    operacao: async page => {
      await validar.operacao(page);
      await expect(getLocator(page, Objects.inputNumeroOperacao)).toHaveValue(numero);
      await expect(page.locator(Objects.frameNumeroOperacao), 'Modal da operação fechado').toBeHidden();
    },
    recebimento: async page => {
      await validar.recebimento(page);
      await expect(getLocator(page, Objects.inputRecebimento)).toHaveValue(Objects.textRecebimentoNumero);
      await expect(page.locator(Objects.frameRecebimento), 'Modal do recebimento fechado').toBeHidden();
      await conferirIdentificacao(page);
    },
    calculo: async (page, valorPago = dados.valorPago) => {
      await conferirIdentificacao(page);
      await expect(getLocator(page, Objects.inputRecebimento), 'Recebimento preservado após calcular').toHaveValue(Objects.textRecebimentoNumero);
      await expect.poll(async () => numeroBR(await getLocator(page, Objects.inputValorPago).inputValue()),
        { message: 'Valor pago preservado no campo após calcular' }).toBe(numeroBR(valorPago));
      await validar.calculo(page);
      await expect.poll(async () => numeroBR(await getLocator(page, Objects.elTotalPago).innerText())).toBe(numeroBR(valorPago));
      const linhas = await new BaixaDePropostaActions(page).obterTabelaCalculo();
      validarTabelaCalculo(linhas, valorPago);
      const total = linhas.find(linha => linha.nome === 'Total')!;
      await expect.poll(async () => centavos(await getLocator(page, Objects.elVariacao).innerText()) + centavos(total.saldo)).toBe(0);
    },
  };
}

export function criarValidacoesBaixa(numero: string, data: string, dados: DadosBaixa): ValidacoesBaixa {
  return {
    menu: async page => { await expect(getLocator(page, Objects.dropdownTipoDeBaixa)).toBeEnabled(); },
    tipo: async page => {
      await expect(getLocator(page, Objects.dropdownTipoDeBaixa).locator('option:checked')).toHaveText(dados.tipo);
    },
    codigoFinanceiro: async page => { await expect(getLocator(page, Objects.elNumeroOperacao)).toBeVisible(); },
    pesquisaOperacao: async page => {
      await expect(getScope(page, Objects.frameNumeroOperacao).locator(Objects.clicarNumeroProposta)).toHaveText(numero);
    },
    operacao: async page => { await expect(getLocator(page, Objects.inputParcela)).toBeEditable(); },
    parcela: async page => {
      await expect(getLocator(page, Objects.inputParcela)).toHaveValue(dados.parcela);
      await validarDataCampo(page, Objects.inputDataLiquidacao, data);
    },
    recebimento: async page => { await expect(getLocator(page, Objects.inputValorPago)).toBeEditable(); },
    calculo: async page => {
      const campo = getLocator(page, Objects.elValorPagoComparar);
      await expect(campo).not.toHaveText('');
      await expect.poll(async () => Number.isFinite(numeroBR(await campo.innerText()))).toBe(true);
      const esperado = dados.valorPagoEsperado ?? '';
      if (!isPlaceholder(esperado)) {
        await expect.poll(async () => numeroBR(await campo.innerText())).toBe(numeroBR(esperado));
      }
    },
    baixa: async page => { await expect(getLocator(page, Objects.dropdowBackoffice)).toBeVisible(); },
  };
}

export function criarValidacoesBaixaConfirmada(numero: string, data: string, dados: DadosBaixa): ValidacoesBaixa {
  return {
    ...criarValidacoesPreviaBaixa(numero, data, dados),
    baixa: criarValidacoesBaixa(numero, data, dados).baixa,
  };
}

export function criarValidacoesConsultaBaixa(numero: string, dados: DadosBaixa, modulo = '009 - Corporate Ativo', baixa?: { dataLiquidacao: string }): ValidacoesConsultaBaixa {
  return {
    menu: async page => { await expect(getLocator(page, Consulta.inputConteudo)).toBeEditable(); },
    filtro: async page => {
      await expect(getLocator(page, Consulta.dropdownTipoPesquisa).locator('option:checked'), 'Pesquisa por Número de Operação')
        .toHaveText(Consulta.optionTextTipoNumeroOperacao);
      await expect(getLocator(page, Consulta.inputConteudo)).toHaveValue(numero);
      await expect(getLocator(page, Consulta.dropdownModulo).locator('option:checked')).toHaveText(modulo);
      await expect(getLocator(page, Consulta.dropdownPesquisaDeContratos).locator('option:checked')).toHaveText('Todos');
    },
    resultado: async page => {
      const operacao = getLocator(page, Consulta.tabelaOperacoes).getByRole('link', { name: numero, exact: true });
      await expect(operacao).toBeVisible();
      await expect(operacao, 'Uma única operação com o número exato pesquisado').toHaveCount(1);
      await expect(getLocator(page, Consulta.inputConteudo), 'Filtro preservado após pesquisar').toHaveValue(numero);
    },
    parcelas: async page => {
      await expect(getLocator(page, Consulta.tabelaParcelas)).toBeVisible();
      await test.step('Conferir linha exata de parcela e controle, mantendo bypass de Tipo/Movimento', async () => {
        const linha = getLocator(page, Consulta.tabelaParcelas).getByRole('row')
          .filter({ has: page.locator(Consulta.colunaParcela).filter({ hasText: new RegExp('^\\s*' + dados.parcela.padStart(3, '0') + '\\s*$') }) })
          .filter({ has: page.locator(Consulta.colunaControle).filter({ hasText: new RegExp('^\\s*' + dados.controle.padStart(2, '0') + '\\s*$') }) });
        await expect(linha, 'Parcela e controle identificam uma única linha').toHaveCount(1);
        await expect(linha.locator(Consulta.colunaTipo), 'Célula Tipo disponível para leitura').toHaveCount(1);
        await expect(linha.locator(Consulta.colunaMovimento), 'Célula Movimento disponível para leitura').toHaveCount(1);
      });
    },
    dados: async resultado => {
      expect(resultado.parcela).toBe(dados.parcela.padStart(3, '0'));
      expect(resultado.controle).toBe(dados.controle.padStart(2, '0'));
      const movimento = dados.movimentoEsperado;
      validarDadosParcela(resultado, {
        tipo: dados.tipoEsperado,
        movimento: movimento === undefined || movimento.includes('<PREENCHER') ? baixa?.dataLiquidacao : movimento,
      });
    },
  };
}
