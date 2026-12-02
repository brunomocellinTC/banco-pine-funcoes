import { expect } from '@playwright/test';
import { BackofficeObjects } from '../../PageObjects/Backoffice/BackofficeObjects';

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
