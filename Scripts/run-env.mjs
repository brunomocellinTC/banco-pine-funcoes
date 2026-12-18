import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const confirmar = process.argv.includes('--confirmar');
const args = process.argv.slice(2).filter(arg => arg !== '--confirmar');
if (args.includes('-')) {
  throw new Error('Argumento "-" isolado não é permitido: ele pode selecionar todos os testes. Para repassar opções pelo npm, use "--" (dois hífens).');
}
const require = createRequire(import.meta.url);
const result = spawnSync(process.execPath, [require.resolve('@playwright/test/cli'), 'test', ...args], {
  cwd: fileURLToPath(new URL('..', import.meta.url)),
  stdio: 'inherit',
  env: { ...process.env, FUNCOES_MODO: confirmar ? 'completo' : 'previa' },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
