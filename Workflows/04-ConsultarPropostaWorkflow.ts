import { test, type Page } from '@playwright/test';
import { CadastroPropostaActions as PropostaActions } from '../PageObjects/Proposta/ConsultaProposta/ConsultaPropostaActions';
import { requireConfigured } from '../Scripts/environment';

export type EtapaConsultaProposta =
  | 'consulta' | 'localizar' | 'filtro' | 'resultado' | 'proposta' | 'situacao';

export type ValidacoesConsultaProposta = Record<EtapaConsultaProposta, (page: Page) => Promise<void>>;

export class ConsultarPropostaWorkflow {
  private proposta: PropostaActions;
  situacaoProposta = '';

  constructor(private readonly page: Page) {
    this.proposta = new PropostaActions(page);
  }

  async executar(numeroDaProposta: string, validar: ValidacoesConsultaProposta) {
    requireConfigured(numeroDaProposta, 'número da proposta para consulta');
    const etapa = async (nome: EtapaConsultaProposta, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };

    await etapa('consulta', '01 - Abrir Aprovação / Consulta de Proposta', async () => {
      await this.proposta.clicarEsteiraDropdown();
      await this.proposta.clicarAprovacaoConsultaProposta();
    });

    await etapa('localizar', '02 - Abrir Localizar', () => this.proposta.clicarBtnLocalizar());

    await etapa('filtro', '03 - Informar número da proposta criada', async () => {
      await this.proposta.clicarCheckNumeroProposta();
      await this.proposta.preencherNumeroDaProposta(numeroDaProposta);
    });

    await etapa('resultado', '04 - Pesquisar proposta', () => this.proposta.clicarBtnPesquisar());

    await etapa('proposta', '05 - Selecionar proposta encontrada', () => this.proposta.clicarIdNumeroProposta());

    await etapa('situacao', '06 - Consultar situação da proposta', async () => {
      this.situacaoProposta = await this.proposta.consultaSituacaoProposta();
    });

    return { page: this.page, numeroDaProposta, situacaoProposta: this.situacaoProposta };
  }
}
