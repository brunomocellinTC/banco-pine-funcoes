import { type Page } from '@playwright/test';
import { type EnvironmentData } from '../Scripts/environment';
import { type FluxoData } from '../Scripts/fluxoData';
import { FluxoFuncoesWorkflow } from './FluxoFuncoesWorkflow';

export class FluxoCompletoFuncoesWorkflow extends FluxoFuncoesWorkflow {
  constructor(portal: Page, ambiente: EnvironmentData, fluxo: FluxoData) {
    super(portal, ambiente, fluxo, 'completo');
  }
}
