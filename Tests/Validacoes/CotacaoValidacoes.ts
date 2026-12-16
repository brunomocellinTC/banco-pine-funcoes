import { expect } from '@playwright/test';
import { InclusaoDeCotacoesObjects as Objects } from '../../PageObjects/TabelasCorporativas/InclusaoDeCotaoes/InclusaoDeCotacoesObjects';
import { getLocator, getScope } from '../../Scripts/actions';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesCotacao } from '../../Workflows/01-InicializarTaxasWorkflow';
import { numeroBR } from './FluxoValidacoes';

export function criarValidacoesCotacao(dados: FluxoData['cotacao']): ValidacoesCotacao {
  return {
    menu: async page => { await expect(getLocator(page, Objects.codIndexador)).toBeVisible(); },
    pesquisa: async page => {
      await expect(getScope(page, Objects.framePesquisaIndexador).getByRole('link', { name: dados.indexador, exact: true })).toBeVisible();
      await expect(getScope(page, Objects.framePesquisaIndexador).getByRole('link', { name: dados.indexador, exact: true }), 'Indexador único no resultado').toHaveCount(1);
    },
    indexador: async page => {
      await expect(getLocator(page, Objects.textCodIndexador)).toHaveValue(dados.indexador);
      await expect(getLocator(page, Objects.framePesquisaIndexador), 'Modal do indexador fechado após seleção').toBeHidden();
    },
    cadastro: async page => { await expect(getLocator(page, Objects.taxaIndice)).toBeEditable(); },
    taxa: async page => {
      await expect.poll(async () => numeroBR(await getLocator(page, Objects.taxaIndice).inputValue())).toBe(numeroBR(dados.taxa));
    },
    inclusao: async page => { await expect(getLocator(page, Objects.codIndexador)).toBeVisible(); },
  };
}
