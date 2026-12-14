import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const [environment = 'homologacao', ...args] = process.argv.slice(2);
if (!/^[a-z0-9]+(?:[-_][a-z0-9]+)*$/i.test(environment)) {
  throw new Error('Nome de ambiente inválido. Use letras, números, hífen ou sublinhado.');
}
if (args.includes('-')) {
  throw new Error('Argumento "-" isolado não é permitido: ele pode selecionar todos os testes. Para repassar opções pelo npm, use "--" (dois hífens).');
}
const require = createRequire(import.meta.url);
const result = spawnSync(process.execPath, [require.resolve('@playwright/test/cli'), 'test', ...args], {
  cwd: fileURLToPath(new URL('..', import.meta.url)),
  stdio: 'inherit',
  env: { ...process.env, ENV: environment },
});
if (result.error) throw result.error;
process.exit(result.status ?? 1);
