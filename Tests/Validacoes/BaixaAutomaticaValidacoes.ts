import { expect, type Page } from '@playwright/test';
import { BaixaAutomaticaObjects } from '../../PageObjects/Backoffice/BaixaAutomatica/BaixaAutomaticaObjects';
import { BaixaDePropostaActions as BaixaAutomaticaActions } from '../../PageObjects/Backoffice/BaixaAutomatica/BaixaAutomaticaActions';
import { ButtonsObjects } from '../../PageObjects/Buttons/ButtonsObjects';
import { type DadosPreviaBaixaAutomatica } from '../../Scripts/fluxoData';
import { type ValidacoesBaixaAutomatica } from '../../Workflows/07-DarBaixaAutomaticaPropostaWorkflow';
import { validarDataCampo } from './FluxoValidacoes';

export function criarValidacoesPreviaBaixaAutomatica(dados: DadosPreviaBaixaAutomatica): ValidacoesBaixaAutomatica {
  const validarDatas = async (page: Page) => {
    await validarDataCampo(page, BaixaAutomaticaObjects.inputDataInicial, dados.dataInicial);
    await validarDataCampo(page, BaixaAutomaticaObjects.inputDataFinal, dados.dataFinal);
    await validarDataCampo(page, BaixaAutomaticaObjects.inputDataLancamento, dados.dataLancamento);
    await expect(page.locator(BaixaAutomaticaObjects.dropdownTipoDeOrigem)).toHaveValue('1');
  };
  const validarOrigem = async (page: Page) => {
    await expect(page.locator(BaixaAutomaticaObjects.inputCodigoOrigemSelecionado)).toHaveValue(dados.codigoOrigem);
  };
  const validarHistorico = async (page: Page) => {
    await expect(page.locator(BaixaAutomaticaObjects.inputCodigoHistoricoFinanceiroSelecionado)).toHaveValue(dados.codigoHistoricoFinanceiro);
  };
  const validarRecebimento = async (page: Page) => {
    await expect(page.locator(BaixaAutomaticaObjects.elCodigoLocalRecebimento)).toHaveValue(dados.codigoLocalRecebimento);
  };
  const validarParcela = async (page: Page) => {
    const linha = new BaixaAutomaticaActions(page).obterParcelaABaixar(dados.numeroProposta, dados.parcela);
    await expect(linha).toHaveCount(1);
    await expect(linha.locator(BaixaAutomaticaObjects.checkParcela)).toBeChecked();
    // Garante que somente a parcela da proposta escolhida ficou marcada.
    await expect(page.locator(BaixaAutomaticaObjects.tabelaParcelas).locator(BaixaAutomaticaObjects.checkParcela + ':checked')).toHaveCount(1);
  };
  return {
    menu: async page => {
      await expect(page).toHaveURL(url => url.pathname === BaixaAutomaticaObjects.pathBaixaAutomatica);
    },
    datas: validarDatas,
    origem: validarOrigem,
    pesquisaParcelas: async page => {
      const linha = new BaixaAutomaticaActions(page).obterParcelaABaixar(dados.numeroProposta, dados.parcela);
      await expect(linha.locator(BaixaAutomaticaObjects.checkParcela)).toBeEnabled();
    },
    parcela: validarParcela,
    historico: validarHistorico,
    recebimento: validarRecebimento,
    previa: async page => {
      await validarDatas(page);
      await validarOrigem(page);
      await validarParcela(page);
      await validarHistorico(page);
      await validarRecebimento(page);
      await expect(page.locator(ButtonsObjects.btnConfirmar)).toBeVisible();
    },
  };
}
