import { test } from '@playwright/test';

// Dá um nome de negócio ao grupo de expects, preservando os argumentos de cada validação.
export function comEtapasValidacao<T extends Record<string, (...args: never[]) => Promise<unknown>>>(
  validacoes: T, descricoes: Record<keyof T, string>,
): T {
  return Object.fromEntries(Object.entries(validacoes).map(([nome, validar]) => [nome,
    (...args: never[]) => test.step('Validar - ' + descricoes[nome], () => validar(...args)),
  ])) as T;
}
