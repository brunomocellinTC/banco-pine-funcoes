import { expect, type Locator, type Page } from '@playwright/test';
import { requireConfigured } from './environment';
import { TIMEOUT_BASE } from './timeouts';
import { paraInputData } from './dates';

type Target = string | Locator;
type SelectOption = Parameters<Locator['selectOption']>[0];

// Deixe o seletor vazio para modal na própria página; informe o iframe quando existir.
export function getScope(page: Page, frameSelector = '') {
  return frameSelector ? page.frameLocator(frameSelector) : page;
}

export async function readText(page: Page, target: Target) {
  const campo = getLocator(page, target);
  const input = await campo.evaluate(elemento => elemento.matches('input, textarea, select'));
  return (input ? await campo.inputValue() : await campo.innerText()).trim();
}

export async function fillDate(page: Page, target: Target, value: string) {
  const campo = getLocator(page, target);
  await campo.fill(paraInputData(value, await campo.getAttribute('type')));
  await campo.press('Tab');
}

// Aceita tanto um seletor do Objects quanto um Locator com filtros já aplicados.
export function getLocator(page: Page, target: Target): Locator {
  return typeof target === 'string'
    ? page.locator(requireConfigured(target, 'seletor'))
    : target;
}

export async function click(page: Page, target: Target) {
  await getLocator(page, target).click();
}

export async function fill(page: Page, target: Target, value: string) {
  await getLocator(page, target).fill(value);
}

// Para campos ASP.NET que disparam __doPostBack ao sair com Tab.
export async function fillWithPost(page: Page, target: Target, value: string) {
  const campo = getLocator(page, target);
  const aguardarAtualizacao = () => page.waitForFunction(
    '() => !window.Sys?.WebForms?.PageRequestManager?.getInstance()?.get_isInAsyncPostBack()',
    undefined, { timeout: TIMEOUT_BASE },
  );
  await aguardarAtualizacao();
  await campo.click();
  await aguardarAtualizacao();
  await campo.fill(value);
  const nome = requireConfigured(await campo.getAttribute('name') || '', 'name do campo com postback');
  const [resposta] = await Promise.all([
    page.waitForResponse(response => {
      const request = response.request();
      return request.method() === 'POST'
        && new URLSearchParams(request.postData() || '').get('__EVENTTARGET') === nome;
    }, { timeout: TIMEOUT_BASE }),
    campo.press('Tab'),
  ]);
  await resposta.finished();
  await aguardarAtualizacao();
}

// Para select nativo: aceita string, { label }, { value }, { index } e listas.
export async function selectDropdown(page: Page, target: Target, option: SelectOption) {
  return getLocator(page, target).selectOption(option);
}

export async function pressTab(page: Page, target: Target) {
  await getLocator(page, target).press('Tab')
}

// Passe a ação que dispara o alert; o listener precisa existir antes do clique.
export async function alertCheck(page: Page, message: string, action: () => Promise<unknown>) {
  const alert = page.waitForEvent('dialog', { timeout: TIMEOUT_BASE }).then(async dialog => {
    try {
      expect(dialog.type()).toBe('alert');
      expect(dialog.message()).toBe(message);
    } finally {
      // Mesmo com mensagem divergente, libera a página e mantém a falha da validação.
      await dialog.accept();
    }
  });

  await Promise.all([alert, Promise.resolve().then(action)]);
}
