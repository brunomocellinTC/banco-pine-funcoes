import { execFile } from 'node:child_process';
import { existsSync, readFileSync, unlinkSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { promisify } from 'node:util';
import { test } from '@playwright/test';
import { requireConfigured } from '../Scripts/environment';
import { type FluxoData } from '../Scripts/fluxoData';
import { lerData } from '../Scripts/dates';
import { TIMEOUT_BASE } from '../Scripts/timeouts';

export type ResultadoInicializacao = { data: string; codigoBackoffice: string; stdout: string; stderr: string };

export class InicializacaoSistemaWorkflow {
  constructor(private readonly dados: FluxoData['inicializacao']) { }

  async executar(data: string, validar: (resultado: ResultadoInicializacao) => Promise<void>) {
    if (!this.dados.executar) throw new Error('Inicialização por comando desativada; configure inicializacao.executar.');
    lerData(data);
    const diretorio = resolve(requireConfigured(this.dados.diretorio, 'diretório da inicialização'));
    const executavel = resolve(diretorio, requireConfigured(this.dados.executavel, 'executável da inicialização'));
    if (dirname(executavel) !== diretorio || basename(executavel) !== this.dados.executavel) {
      throw new Error('O executável deve estar diretamente no diretório de inicialização configurado.');
    }
    const erro = resolve(diretorio, 'FIERRO.txt');
    return test.step('Inicialização do sistema por comando', async () => {
      // Limpa somente o arquivo de erro conhecido, no diretório configurado.
      if (this.dados.limparErroAnterior && existsSync(erro)) unlinkSync(erro);
      const { stdout, stderr } = await promisify(execFile)(executavel, [
        'INICIA', 'CODBACK=' + requireConfigured(this.dados.codigoBackoffice, 'código do sistema'), 'DTINICIA=' + data,
      ], { cwd: diretorio, timeout: TIMEOUT_BASE, windowsHide: true });
      if (existsSync(erro) && readFileSync(erro, 'utf8').trim()) {
        throw new Error('Inicialização gerou FIERRO.txt: ' + readFileSync(erro, 'utf8'));
      }
      const resultado = { data, codigoBackoffice: this.dados.codigoBackoffice, stdout, stderr };
      await validar(resultado);
      return resultado;
    });
  }
}
