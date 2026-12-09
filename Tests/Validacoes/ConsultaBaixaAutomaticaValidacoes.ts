import { expect } from '@playwright/test';
import { ConsultaBaixaAutomaticaObjects as Objects } from '../../PageObjects/DuploControle/ConsultaBaixaAutomaticaObjects';
import { type DadosConsultaBaixaAutomatica } from '../../Scripts/fluxoData';
import { type ValidacoesConsultaBaixaAutomatica } from '../../Workflows/08-ConsultarBaixaAutomaticaWorkflow';
import { validarDataCampo } from './FluxoValidacoes';

export function criarValidacoesConsultaBaixaAutomatica(dados: DadosConsultaBaixaAutomatica): ValidacoesConsultaBaixaAutomatica {
  return {
    menu: async page => {
      await expect(page).toHaveURL(url => url.pathname === Objects.pathConsulta);
      await expect(page.locator(Objects.dropdownCategoria)).toBeVisible();
    },
    roteiro: async page => {
      await expect(page.locator(Objects.dropdownCategoria)).toHaveValue(Objects.valueCategoria);
      await expect(page.locator(Objects.dropdownRoteiro)).toHaveValue(dados.roteiro);
    },
    filtro: async page => {
      await expect(page.locator(Objects.inputDataInicial)).toBeEditable();
      await expect(page.locator(Objects.inputDataFinal)).toBeEditable();
    },
    periodo: async page => {
      for (const seletor of Objects.checksPropostas) await expect(page.locator(seletor)).toBeChecked();
      await validarDataCampo(page, Objects.inputDataInicial, dados.dataInicial);
      await validarDataCampo(page, Objects.inputDataFinal, dados.dataFinal);
      await expect(page.locator(Objects.fasesSelecionadas).locator('option[value="1"]')).toHaveText(Objects.optionFases);
    },
    resultado: async page => {
      await expect(page).toHaveURL(url => url.pathname === Objects.pathConsulta);
      await expect(page.locator(Objects.dropdownRoteiro)).toHaveValue(dados.roteiro);
      await expect(page.locator(Objects.resultados)).toBeAttached();
      await expect(page.locator(Objects.btnAtualizar)).toBeVisible();
    },
  };
}
