import { test, type Page } from '@playwright/test';
import { type EnvironmentData, requireConfigured } from '../Scripts/environment';
import { type FluxoData, type DadosBaixa, type DadosConsultaBaixaAutomatica, obterDatasRelatorios, obterDadosConsultaBaixaAutomatica } from '../Scripts/fluxoData';
import { type ContextoExecucao, type RegistroBaixa, associarProposta } from '../Scripts/contextoFluxo';
import { HomeWorkflow } from './HomeWorkflow';
import { ContextoSistemaWorkflow } from './ContextoSistemaWorkflow';
import { InicializarTaxasWorkflow, type ValidacoesCotacao } from './01-InicializarTaxasWorkflow';
import { InicializacaoSistemaWorkflow, type ResultadoInicializacao } from './02-InicializacaoSistemaWorkflow';
import { AberturaPropostaWorkflow, type ValidacoesProposta } from './03-AberturaPropostaWorkflow';
import { ConsultarPropostaWorkflow, type ValidacoesConsultaProposta } from './04-ConsultarPropostaWorkflow';
import { DarBaixaPropostaWorkflow, type ValidacoesBaixa } from './05-DarBaixaPropostaWorkflow';
import { ConsultarBaixaPropostaWorkflow, type ValidacoesConsultaBaixa } from './06-ConsultarBaixaPropostaWorkflow';
import { RealizarPreFechamentoWorkflow, type ValidacoesPreFechamento } from './09-RealizarPreFechamentoWorkflow';
import { RealizarFechamentoWorkflow, type ValidacoesFechamento } from './11-RealizarFechamentoWorkflow';
import { EnviarCargaBacenWorkflow, type ValidacoesCargaBacen } from './14-EnviarCargaBacenWorkflow';
import { ObterRelatoriosWorkflow, type TipoRelatorio, type ValidacoesRelatorio } from './15-17-ObterRelatoriosWorkflow';
import { ConsultarBaixaAutomaticaWorkflow, type ValidacoesConsultaBaixaAutomatica } from './08-ConsultarBaixaAutomaticaWorkflow';

export type ValidacoesFluxoFuncoes = {
  cotacao: ValidacoesCotacao;
  inicializacao: (resultado: ResultadoInicializacao) => Promise<void>;
  sistema: (page: Page) => Promise<void>;
  proposta: (workflow: AberturaPropostaWorkflow) => ValidacoesProposta;
  consultaProposta: (numero: string) => ValidacoesConsultaProposta;
  baixa: (numero: string, dados: DadosBaixa, dataLiquidacao: string) => ValidacoesBaixa;
  consultaBaixa: (numero: string, dados: DadosBaixa, baixa: RegistroBaixa) => ValidacoesConsultaBaixa;
  consultaBaixaAutomatica: (dados: DadosConsultaBaixaAutomatica) => ValidacoesConsultaBaixaAutomatica;
  preFechamento: (data: string) => ValidacoesPreFechamento;
  fechamento: (data: string) => ValidacoesFechamento;
  cargaBacen: (data: string) => ValidacoesCargaBacen;
  relatorio: (tipo: TipoRelatorio, data: string) => ValidacoesRelatorio;
};

export class FluxoCompletoFuncoesWorkflow {
  constructor(private readonly portal: Page, private readonly ambiente: EnvironmentData, private readonly fluxo: FluxoData) { }

  async executar(validar: ValidacoesFluxoFuncoes) {
    const home = new HomeWorkflow(this.portal, this.ambiente);
    const captura = new ContextoSistemaWorkflow(this.portal, this.ambiente, this.fluxo);
    const contexto: ContextoExecucao = { sistemas: {} };
    let numeroProposta = '';
    const baixas: Array<Awaited<ReturnType<DarBaixaPropostaWorkflow['executar']>> & {
      consulta?: Awaited<ReturnType<ConsultarBaixaPropostaWorkflow['executar']>>;
    }> = [];
    const relatorios = [];
    let consultaBaixaAutomatica: Awaited<ReturnType<ConsultarBaixaAutomaticaWorkflow['executar']>> | undefined;
    if (this.fluxo.executar.cotacao) {
      await test.step('Inicializar taxa', async () => {
        const page = await home.acessarModulo('tabelas');
        await new InicializarTaxasWorkflow(page).executar(this.fluxo.cotacao, validar.cotacao);
      });
    }
    if (this.fluxo.inicializacao.executar) {
      await new InicializacaoSistemaWorkflow(this.fluxo.inicializacao).executar(
        requireConfigured(this.fluxo.dataInicializacao, 'data solicitada para inicialização por CMD'), validar.inicializacao);
    }
    // A referência vem da interface, inclusive quando a inicialização foi feita manualmente.
    const { sistema } = await captura.capturar(validar.sistema);
    contexto.sistemas[sistema.codigo] = sistema;

    if (this.fluxo.executar.proposta) {
      await this.portal.goto(new URL(this.ambiente.home.path, this.ambiente.baseURL).href);
      const proposta = new AberturaPropostaWorkflow(this.portal, this.ambiente, this.fluxo.proposta);
      const criada = await test.step('Cadastrar e aprovar proposta',
        () => proposta.executarAteAprovar(validar.proposta(proposta), { fazerLogin: false }));
      numeroProposta = criada.numeroDaOperacao;
      associarProposta(sistema, numeroProposta);
      await test.step('Consultar proposta criada',
        () => new ConsultarPropostaWorkflow(criada.page).executar(numeroProposta, validar.consultaProposta(numeroProposta)));
    }
    if (this.fluxo.executar.baixa) {
      numeroProposta = requireConfigured(numeroProposta || this.fluxo.numeroProposta, 'número da proposta para a baixa');
      const proposta = associarProposta(sistema, numeroProposta);
      await test.step('Executar todas as baixas da proposta ' + numeroProposta, async () => {
        for (const dados of this.fluxo.baixas) {
          const resultado = await test.step('Baixar parcela ' + dados.parcela + ' - ' + dados.tipo, async () => {
            const page = await home.acessarModulo('backoffice');
            return new DarBaixaPropostaWorkflow(page, sistema.ativo).executar(numeroProposta, sistema.datas.liquidacao, dados,
              validar.baixa(numeroProposta, dados, sistema.datas.liquidacao));
          });
          baixas.push(resultado);
          proposta.baixas.push({
            dados, parcela: resultado.parcela, controle: resultado.controle, tipo: resultado.tipo,
            valorPagoComparar: resultado.valorPagoComparar, dataLiquidacao: resultado.dataLiquidacao,
          });
        }
      });
      await test.step('Conferir todas as baixas da proposta ' + numeroProposta, async () => {
        for (let indice = 0; indice < proposta.baixas.length; indice++) {
          const registro = proposta.baixas[indice];
          const consulta = await test.step('Consultar parcela ' + registro.parcela + '/' + registro.controle, async () => {
            const page = await home.acessarModulo('backoffice');
            return new ConsultarBaixaPropostaWorkflow(page, sistema.ativo, this.fluxo.backoffice.moduloConsulta).executar(
              numeroProposta, registro.parcela, registro.controle, validar.consultaBaixa(numeroProposta, registro.dados, registro));
          });
          registro.consulta = { parcela: consulta.parcela, controle: consulta.controle, tipo: consulta.tipo, movimento: consulta.movimento };
          baixas[indice].consulta = consulta;
        }
      });
    }
    if (this.fluxo.executar.consultaBaixaAutomatica) {
      await test.step('Consultar baixa automática no Duplo Controle, sem aprovar', async () => {
        // No fluxo conectado, a referência vem da baixa capturada ou da inicialização; não do mock isolado.
        const referencia = baixas.at(-1)?.dataLiquidacao ?? sistema.dataInicializacao;
        const dados = obterDadosConsultaBaixaAutomatica(referencia, this.fluxo.consultaBaixaAutomatica?.previa?.roteiro);
        const page = await home.acessarModulo('duploControle');
        consultaBaixaAutomatica = await new ConsultarBaixaAutomaticaWorkflow(page).executar(dados, validar.consultaBaixaAutomatica(dados));
        sistema.consultaBaixaAutomatica = {
          numeroProposta: numeroProposta || undefined, dataReferencia: referencia,
          dataInicial: consultaBaixaAutomatica.dataInicial, dataFinal: consultaBaixaAutomatica.dataFinal,
          roteiro: consultaBaixaAutomatica.roteiro, resultado: consultaBaixaAutomatica.resultado,
        };
      });
    }
    if (this.fluxo.executar.preFechamento) {
      await test.step('Realizar e conferir pré-fechamento', async () => {
        const data = sistema.datas.preFechamento;
        const page = await home.acessarModulo('contabil');
        const resultado = await new RealizarPreFechamentoWorkflow(page, sistema.ativo).executar(data, validar.preFechamento(data));
        sistema.preFechamento = { dataSolicitada: data, ultimaData: resultado.ultimaData };
      });
    }
    if (this.fluxo.executar.fechamento) {
      await test.step('Realizar e conferir fechamento', async () => {
        const data = sistema.preFechamento?.ultimaData ?? sistema.datas.fechamento;
        const page = await home.acessarModulo('contabil');
        const resultado = await new RealizarFechamentoWorkflow(page, sistema.ativo).executar(data, validar.fechamento(data));
        sistema.fechamento = { dataSolicitada: data, ultimaData: resultado.ultimaData };
      });
    }
    if ((this.fluxo.executar.cargaBacen || this.fluxo.executar.relatorios.length) && !sistema.fechamento) {
      // Em execução parcial, consulta a data já fechada; não presume que o D-1 foi processado.
      await captura.capturarUltimoFechamento(sistema);
    }
    if (this.fluxo.executar.cargaBacen) {
      await test.step('Enviar e conferir Carga Bacen', async () => {
        const data = requireConfigured(sistema.fechamento?.ultimaData ?? '', 'última data de fechamento capturada');
        const page = await home.acessarModulo('bacen');
        const resultado = await new EnviarCargaBacenWorkflow(page).executar(data, validar.cargaBacen(data));
        sistema.cargaBacen = { dataReferencia: resultado.dataReferencia, ultimasCargas: resultado.ultimasCargas };
      });
    }
    for (const tipo of this.fluxo.executar.relatorios) {
      const referencia = requireConfigured(sistema.cargaBacen?.dataReferencia ?? sistema.fechamento?.ultimaData ?? '',
        'referência capturada da carga ou do fechamento');
      const datas = obterDatasRelatorios(referencia);
      const data = datas[('relatorio' + tipo) as keyof typeof datas];
      const resultado = await test.step('Obter relatório ' + tipo, async () => {
        const page = await home.acessarModulo('bacen');
        return new ObterRelatoriosWorkflow(page).executar(tipo, { ...this.fluxo.relatorios, data }, validar.relatorio(tipo, data));
      });
      relatorios.push(resultado);
    }
    return { numeroProposta, datas: sistema.datas, contexto, sistema, baixas, consultaBaixaAutomatica, relatorios,
      pendencias: ['Confirmar baixa automática', 'Análise/aprovação da baixa automática e status Integrado', 'Abertura contábil'] };
  }
}
