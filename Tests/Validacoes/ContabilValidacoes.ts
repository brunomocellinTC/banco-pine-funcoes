import { expect } from '@playwright/test';
import { PreFechamentoObjects as Pre } from '../../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects as Fechamento } from '../../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { getLocator } from '../../Scripts/actions';
import { type ValidacoesPreFechamento } from '../../Workflows/09-RealizarPreFechamentoWorkflow';
import { type ValidacoesFechamento } from '../../Workflows/11-RealizarFechamentoWorkflow';
import { conferirConfiguracaoStatus, validarStatus, validarUltimaData, validarDataCampo } from './FluxoValidacoes';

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
