import { expect, type Locator, type Page } from '@playwright/test';
import { requireConfigured } from './environment';
import { TIMEOUT_BASE } from './timeouts';

type Target = string | Locator;
type SelectOption = Parameters<Locator['selectOption']>[0];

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
