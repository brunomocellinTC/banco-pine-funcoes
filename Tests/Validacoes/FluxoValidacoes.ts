import { expect, test, type Page } from '@playwright/test';
import { getLocator, readText } from '../../Scripts/actions';
import { requireConfigured } from '../../Scripts/environment';
import { paraInputData, normalizarData, lerData } from '../../Scripts/dates';

export function numeroBR(valor: string): number {
  return Number(valor.replace(/\s|R\$|%/g, '').replace(/\./g, '').replace(',', '.'));
}

export async function validarDataCampo(page: Page, seletor: string, data: string) {
  const campo = getLocator(page, seletor);
  await expect(campo).toHaveValue(paraInputData(data, await campo.getAttribute('type')));
}

export async function conferirDataExibida(page: Page, seletor: string, nome: string, aceitarVazia = false) {
  const campo = getLocator(page, seletor);
  await expect(campo, nome + ': campo único').toHaveCount(1);
  await expect(campo, nome + ': campo visível').toBeVisible();
  const campoEntrada = await campo.evaluate(elemento => elemento.matches('input, textarea, select'));
  const valorInput = campoEntrada ? await campo.inputValue() : await readText(page, seletor);
  const valor = normalizarData(valorInput.trim());
  if (valor || !aceitarVazia) expect(() => lerData(valor), nome + ': data existente no calendário').not.toThrow();
  return { nome, seletor, valor, valorInput, editavel: campoEntrada && await campo.isEditable() };
}

export async function conferirComandoPrevia(page: Page, seletor: string, nome: string) {
  const comando = getLocator(page, seletor);
  const presente = await comando.count() > 0;
  if (presente) await expect(comando, nome + ': comando único na tela').toHaveCount(1);
  const visivel = presente && await comando.isVisible();
  const habilitado = visivel && await comando.isEnabled();
  if (!habilitado) await test.step.skip('Conferir disponibilidade de ' + nome + ' (' +
    (!presente ? 'não existe nesta tela' : !visivel ? 'não está visível' : 'está desabilitado') + '; prévia sem clicar)', async () => { });
  return { nome, seletor, presente, visivel, habilitado };
}

export async function validarDataCampoPrevia(page: Page, seletor: string, data: string, nome = 'Data') {
  return test.step('Conferir ' + nome + ' e a condição do campo', async step => {
    const campo = getLocator(page, seletor);
    await expect(campo, nome + ': campo visível').toBeVisible();
    const editavel = await campo.isEditable();
    if (editavel) await validarDataCampo(page, seletor, data);
    const capturada = await conferirDataExibida(page, seletor, nome, !editavel);
    if (!editavel) await test.step.skip('Comparar ' + nome + ' com ' + data + ' (campo bloqueado; mantido valor da tela)', async () => { });
    if (!capturada.valor) await test.step.skip('Validar preenchimento de ' + nome + ' (campo bloqueado e vazio)', async () => { });
    await step.attach('data-conferida', {
      body: Buffer.from(JSON.stringify({ ...capturada, solicitada: data,
        comparacao: editavel ? 'valor configurado conferido' : 'pendente: campo bloqueado',
      }, null, 2)), contentType: 'application/json',
    });
    return capturada;
  });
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
