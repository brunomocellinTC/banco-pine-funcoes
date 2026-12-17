import { expect, test, type Page } from '@playwright/test';
import { PreFechamentoObjects as Pre } from '../../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects as Fechamento } from '../../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { getLocator } from '../../Scripts/actions';
import { type ValidacoesPreFechamento } from '../../Workflows/09-RealizarPreFechamentoWorkflow';
import { type ValidacoesFechamento } from '../../Workflows/11-RealizarFechamentoWorkflow';
import { conferirConfiguracaoStatus, validarStatus, validarUltimaData, validarDataCampo, conferirDataExibida, validarDataCampoPrevia, conferirComandoPrevia } from './FluxoValidacoes';

export function criarValidacoesPreFechamento(data: string, sucesso: string): ValidacoesPreFechamento {
  conferirConfiguracaoStatus(Pre.elStatusProcessamento, sucesso);
  return {
    menu: async page => { await expect(getLocator(page, Pre.inputDataPreFechametno)).toBeEditable(); },
    data: async page => { await validarDataCampo(page, Pre.inputDataPreFechametno, data); },
    processamento: async page => { await validarStatus(page, Pre.elStatusProcessamento, sucesso); },
    conferencia: async page => { await validarUltimaData(page, Pre.elDataUltimoPreFechamento, data); },
  };
}

export function criarValidacoesFechamento(data: string, sucesso: string): ValidacoesFechamento {
  conferirConfiguracaoStatus(Fechamento.elStatusProcessamento, sucesso);
  return {
    menu: async page => { await expect(getLocator(page, Fechamento.inputDataFechametno)).toBeEditable(); },
    data: async page => { await validarDataCampo(page, Fechamento.inputDataFechametno, data); },
    processamento: async page => { await validarStatus(page, Fechamento.elStatusProcessamento, sucesso); },
    conferencia: async page => { await validarUltimaData(page, Fechamento.elDataUltimoFechamento, data); },
  };
}

type TelaContabil = 'preFechamento' | 'fechamento';

export async function validarTelaContabil(page: Page, tela: TelaContabil, ativo: string) {
  const objects = tela === 'preFechamento' ? Pre : Fechamento;
  const ultimaData = tela === 'preFechamento' ? Pre.elDataUltimoPreFechamento : Fechamento.elDataUltimoFechamento;
  const campoData = tela === 'preFechamento' ? Pre.inputDataPreFechametno : Fechamento.inputDataFechametno;
  await test.step('Conferir sistema selecionado, datas exibidas e comandos contábeis', async step => {
    // O seletor pertence ao menu principal e pode não existir no formulário contábil.
    const backoffice = page.locator('select' + objects.dropdownBackofficeAtivo);
    const seletorPresente = await backoffice.count() > 0;
    if (seletorPresente) await expect(backoffice.locator('option:checked'), 'Backoffice selecionado').toHaveText(ativo);
    else await test.step.skip('Conferir Backoffice no formulário (seletor disponível somente no menu principal)', async () => { });
    const anterior = await conferirDataExibida(page, ultimaData, 'última data processada');
    const atual = await conferirDataExibida(page, campoData, 'data da prévia', true);
    const confirmar = await conferirComandoPrevia(page, objects.btnConfirmar, 'Confirmar');
    const voltar = await conferirComandoPrevia(page, objects.btnVoltar, 'Voltar');
    await step.attach('datas-contabeis', {
      body: Buffer.from(JSON.stringify({ tela, ativo, seletorPresente, ultimaData: anterior, dataAtual: atual, comandos: { confirmar, voltar } }, null, 2)), contentType: 'application/json',
    });
  });
}

export async function validarPreviaContabil(page: Page, tela: TelaContabil, ativo: string, data: string) {
  await validarTelaContabil(page, tela, ativo);
  await validarDataCampoPrevia(page, tela === 'preFechamento' ? Pre.inputDataPreFechametno : Fechamento.inputDataFechametno,
    data, tela === 'preFechamento' ? 'data de pré-fechamento' : 'data de fechamento');
  await test.step.skip('Validar processamento contábil (prévia sem confirmar)', async () => { });
}
