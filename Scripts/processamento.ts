import { expect, test, errors, type Dialog, type Page } from '@playwright/test';
import { isPlaceholder } from './environment';

export type ConfirmacaoProcessamento = { seletorOk?: string };

// O listener existe somente durante este envio. Não interfere nos alerts já validados das outras Actions.
export async function confirmarProcessamento(page: Page, acao: () => Promise<unknown>, dados: ConfirmacaoProcessamento = {}) {
  return test.step('Confirmar processamento e aceitar os OKs apresentados', async step => {
    const confirmacoes: Array<{ tipo: string; texto: string }> = [];
    const pendentes: Promise<void>[] = [];
    const aceitar = (dialog: Dialog) => {
      confirmacoes.push({ tipo: dialog.type(), texto: dialog.message() });
      pendentes.push(dialog.accept());
    };
    page.on('dialog', aceitar);
    try {
      await acao();
      // Se conhecido, o seletor exato é obrigatório. Sem ele, procura apenas um OK em um modal visível.
      const configurado = !isPlaceholder(dados.seletorOk ?? '');
      const ok = configurado ? page.locator(dados.seletorOk!)
        : page.locator('[role="dialog"]:visible, .modal:visible, .ui-dialog:visible')
          .getByRole('button', { name: /^(ok|sim|confirmar|continuar)$/i });
      for (let indice = 0; indice < 3; indice++) {
        try {
          await ok.waitFor({ state: 'visible', timeout: configurado && indice === 0 ? undefined : 2000 });
        } catch (erro) {
          if (!(erro instanceof errors.TimeoutError)) throw erro;
          if (configurado && indice === 0) throw erro;
          break;
        }
        confirmacoes.push({ tipo: 'modal HTML', texto: (await ok.innerText()).trim() });
        const botao = await ok.elementHandle();
        await ok.click();
        // Não repete o clique se o mesmo modal permanecer aberto.
        await botao?.waitForElementState('hidden');
      }
      await Promise.all(pendentes);
      await step.attach('confirmacoes-do-envio', {
        body: Buffer.from(JSON.stringify({ comandoEnviado: true, confirmacoes }, null, 2)), contentType: 'application/json',
      });
      return { enviado: true as const, confirmacoes };
    } finally {
      page.off('dialog', aceitar);
      await Promise.all(pendentes);
    }
  });
}

// Ausência de mapeamento não impede o envio, mas também não comprova o término do processamento.
export async function conferirConclusaoOpcional(page: Page, seletor: string, texto: string) {
  if (isPlaceholder(seletor) || isPlaceholder(texto)) {
    const motivo = 'Conclusão do processamento não verificada: configure seletor de status e textoSucesso.';
    test.info().annotations.push({ type: 'pendente', description: motivo });
    await test.step.skip('Validar - ' + motivo, async () => { });
    return false;
  }
  await test.step('Validar - status de conclusão do processamento', async () => {
    await expect(page.locator(seletor)).toHaveText(texto);
  });
  return true;
}

export const confirmarExecucaoIsolada = process.env.FUNCOES_MODO === 'completo';
