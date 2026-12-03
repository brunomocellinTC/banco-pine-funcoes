import { test, type Page } from '@playwright/test';
import { type EnvironmentData, requireConfigured } from '../Scripts/environment';
import { type FluxoData, type DadosBaixa, obterDatasFluxo } from '../Scripts/fluxoData';
import { HomeWorkflow } from './HomeWorkflow';
import { CotacaoWorkflow, type ValidacoesCotacao } from './CotacaoWorkflow';
import { InicializacaoSistemaWorkflow, type ResultadoInicializacao } from './InicializacaoSistemaWorkflow';
import { PropostaWorkflow, type ValidacoesProposta } from './PropostaWorkflow';
import { ConsultaPropostaWorkflow, type ValidacoesConsultaProposta } from './ConsultaPropostaWorkflow';
import { BaixaPropostaWorkflow, type ValidacoesBaixa } from './BaixaPropostaWorkflow';
import { ConsultaBaixaWorkflow, type ValidacoesConsultaBaixa } from './ConsultaBaixaWorkflow';
import { PreFechamentoWorkflow, type ValidacoesPreFechamento } from './PreFechamentoWorkflow';
import { FechamentoWorkflow, type ValidacoesFechamento } from './FechamentoWorkflow';
import { CargaBacenWorkflow, type ValidacoesCargaBacen } from './CargaBacenWorkflow';
import { RelatorioWorkflow, type TipoRelatorio, type ValidacoesRelatorio } from './RelatorioWorkflow';
import { WebCorporateContabilIFRSActions } from '../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';

export type ValidacoesFluxoFuncoes = {
  cotacao: ValidacoesCotacao;
  inicializacao: (resultado: ResultadoInicializacao) => Promise<void>;
  sistema: (page: Page) => Promise<void>;
  proposta: (workflow: PropostaWorkflow) => ValidacoesProposta;
  consultaProposta: (numero: string) => ValidacoesConsultaProposta;
  baixa: (numero: string, dados: DadosBaixa) => ValidacoesBaixa;
  consultaBaixa: (numero: string, dados: DadosBaixa) => ValidacoesConsultaBaixa;
  preFechamento?: ValidacoesPreFechamento;
  fechamento?: ValidacoesFechamento;
  cargaBacen?: ValidacoesCargaBacen;
  relatorio: (tipo: TipoRelatorio, data: string) => ValidacoesRelatorio;
};

export class FluxoFuncoesWorkflow {
  constructor(private readonly portal: Page, private readonly ambiente: EnvironmentData, private readonly fluxo: FluxoData) { }

  async executar(validar: ValidacoesFluxoFuncoes) {
    const datas = obterDatasFluxo(this.fluxo);
    const home = new HomeWorkflow(this.portal, this.ambiente);
    let numeroProposta = this.fluxo.numeroProposta;
    const baixas = [];
    const relatorios = [];
    if (this.fluxo.executar.cotacao) {
      await test.step('Inicializar taxa', async () => {
        const page = await home.acessarModulo('tabelas');
        await new CotacaoWorkflow(page).executar(this.fluxo.cotacao, validar.cotacao);
      });
    }
    if (this.fluxo.inicializacao.executar) {
      await new InicializacaoSistemaWorkflow(this.fluxo.inicializacao).executar(datas.inicializacao, validar.inicializacao);
    } else {
      test.info().annotations.push({ type: 'precondicao', description: 'Inicialização por CMD desativada: sistema deve estar previamente inicializado em ' + datas.inicializacao });
    }
    if (this.fluxo.executar.proposta || this.fluxo.executar.baixa || this.fluxo.executar.preFechamento || this.fluxo.executar.fechamento) {
      await test.step('Conferir data de inicialização no sistema', async () => {
        const page = await home.acessarModulo('contabil');
        await new WebCorporateContabilIFRSActions(page).selecionarAtivo(this.fluxo.backoffice.ativo);
        await validar.sistema(page);
      });
    }
    if (this.fluxo.executar.proposta) {
      await this.portal.goto(new URL(this.ambiente.home.path, this.ambiente.baseURL).href);
      const proposta = new PropostaWorkflow(this.portal, this.ambiente, this.fluxo.proposta);
      const criada = await test.step('Cadastrar e aprovar proposta',
        () => proposta.executarAteAprovar(validar.proposta(proposta), { fazerLogin: false }));
      numeroProposta = criada.numeroDaOperacao;
      await test.step('Consultar proposta criada',
        () => new ConsultaPropostaWorkflow(criada.page).executar(numeroProposta, validar.consultaProposta(numeroProposta)));
    }
    if (this.fluxo.executar.baixa) {
      requireConfigured(numeroProposta, 'número da proposta para a baixa');
      for (const dados of this.fluxo.baixas) {
        const resultado = await test.step('Baixar parcela ' + dados.parcela + ' - ' + dados.tipo, async () => {
          const page = await home.acessarModulo('backoffice');
          return new BaixaPropostaWorkflow(page, this.fluxo.backoffice.ativo).executar(numeroProposta, datas.liquidacao, dados, validar.baixa(numeroProposta, dados));
        });
        const consulta = await test.step('Consultar baixa da parcela ' + dados.parcela,
          () => new ConsultaBaixaWorkflow(resultado.page, this.fluxo.backoffice.ativo, this.fluxo.backoffice.moduloConsulta).executar(numeroProposta, dados.parcela, dados.controle, validar.consultaBaixa(numeroProposta, dados)));
        baixas.push({ ...resultado, consulta });
      }
    }
    if (this.fluxo.executar.preFechamento) {
      const validacoes = validar.preFechamento;
      if (!validacoes) throw new Error('Forneça as validações do pré-fechamento.');
      await test.step('Realizar e conferir pré-fechamento', async () => {
        const page = await home.acessarModulo('contabil');
        await new PreFechamentoWorkflow(page, this.fluxo.backoffice.ativo).executar(datas.preFechamento, validacoes);
      });
    }
    if (this.fluxo.executar.fechamento) {
      const validacoes = validar.fechamento;
      if (!validacoes) throw new Error('Forneça as validações do fechamento.');
      await test.step('Realizar e conferir fechamento', async () => {
        const page = await home.acessarModulo('contabil');
        await new FechamentoWorkflow(page, this.fluxo.backoffice.ativo).executar(datas.fechamento, validacoes);
      });
    }
    if (this.fluxo.executar.cargaBacen) {
      const validacoes = validar.cargaBacen;
      if (!validacoes) throw new Error('Forneça as validações da carga Bacen.');
      await test.step('Enviar e conferir Carga Bacen', async () => {
        const page = await home.acessarModulo('bacen');
        await new CargaBacenWorkflow(page).executar(datas.cargaBacen, validacoes);
      });
    }
    for (const tipo of this.fluxo.executar.relatorios) {
      const data = datas[('relatorio' + tipo) as 'relatorio3040' | 'relatorio3044' | 'relatorio3050'];
      const resultado = await test.step('Obter relatório ' + tipo, async () => {
        const page = await home.acessarModulo('bacen');
        return new RelatorioWorkflow(page).executar(tipo, { ...this.fluxo.relatorios, data }, validar.relatorio(tipo, data));
      });
      relatorios.push(resultado);
    }
    return { numeroProposta, datas, baixas, relatorios,
      pendencias: ['Dar baixa automática', 'Consultar baixa automática', 'Abertura contábil'] };
  }
}
