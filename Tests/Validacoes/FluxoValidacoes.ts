import { expect, type Page } from '@playwright/test';
import { getLocator, readText } from '../../Scripts/actions';
import { requireConfigured } from '../../Scripts/environment';
import { paraInputData, normalizarData } from '../../Scripts/dates';

export function numeroBR(valor: string): number {
  return Number(valor.replace(/\s|R\$|%/g, '').replace(/\./g, '').replace(',', '.'));
}

export async function validarDataCampo(page: Page, seletor: string, data: string) {
  const campo = getLocator(page, seletor);
  await expect(campo).toHaveValue(paraInputData(data, await campo.getAttribute('type')));
}

export async function validarDataCampoPrevia(page: Page, seletor: string, data: string) {
  const campo = getLocator(page, seletor);
  await expect(campo).toBeVisible();
  if (await campo.isEditable()) await validarDataCampo(page, seletor, data);
}

export async function validarUltimaData(page: Page, seletor: string, data: string) {
  await expect.poll(async () => normalizarData(await readText(page, seletor))).toBe(data);
}

export function conferirConfiguracaoStatus(seletor: string, texto: string) {
  requireConfigured(seletor, 'seletor do status final no Objects');
  requireConfigured(texto, 'texto de sucesso nos dados do fluxo');
}

export async function validarStatus(page: Page, seletor: string, texto: string) {
  await expect(getLocator(page, seletor)).toHaveText(texto);
}
