import { expect } from '@playwright/test';
import { ConsultaBaixaDeParcelaObjects as BackofficeObjects } from '../../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelasObjects';

// Substitua os placeholders no Objects antes de usar a comparação.
export function validarDadosParcela(
  dados: { tipo: string; movimento: string },
  esperado: { tipo: string; movimento: string } = {
    tipo: BackofficeObjects.textTipoParcela,
    movimento: BackofficeObjects.textMovimentoParcela,
  },
) {
  expect(dados.tipo).toBe(esperado.tipo);
  expect(dados.movimento).toBe(esperado.movimento);
}
