import { readFileSync } from 'node:fs';

export type EnvironmentData = {
  baseURL: string;
  login: {
    path: string;
    usuario: string;
    senha: string;
  };
  home: {
    path: string;
    dropdown2: string;
  };
};

export function isPlaceholder(value: string): boolean {
  return !value?.trim() || value.includes('<PREENCHER');
}

export function requireConfigured(value: string, name: string): string {
  if (isPlaceholder(value)) throw new Error('Configure ' + name + ' antes de executar.');
  return value;
}

export function getEnvironmentData(): EnvironmentData {
  const file = new URL('../Data/data.json', import.meta.url);
  const data = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, '')) as EnvironmentData;
  return {
    baseURL: data.baseURL,
    login: {
      ...data.login,
      usuario: process.env.FUNCAO_USUARIO ?? data.login.usuario,
      senha: process.env.FUNCAO_SENHA ?? data.login.senha,
    },
    home: data.home,
  };
}
