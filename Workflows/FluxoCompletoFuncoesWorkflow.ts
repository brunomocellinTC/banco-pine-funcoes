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
import { ObterRelatoriosWorkflow, type TipoRelatorio, type ValidacoesRelatorio, type DadosRelatorio, type ValidacoesPreviaRelatorio } from './15-17-ObterRelatoriosWorkflow';
import { ConsultarBaixaAutomaticaWorkflow, type ValidacoesConsultaBaixaAutomatica } from './08-ConsultarBaixaAutomaticaWorkflow';
import { DarBaixaAutomaticaPropostaWorkflow, type ValidacoesBaixaAutomatica } from './07-DarBaixaAutomaticaPropostaWorkflow';
import { AberturaContabilWorkflow, type ValidacoesAberturaContabil } from './13-AberturaContabilWorkflow';
import { type DadosPreviaBaixaAutomatica } from '../Scripts/fluxoData';
import { obterDadosPreviaE2E } from '../Scripts/dadosPreviaE2E';
import { criarContextoE2E, dadosSemPagina, registrarParametro, type EtapaE2E } from '../Scripts/contextoE2E';
import { ConsultaPropostaObjects } from '../PageObjects/Proposta/ConsultaProposta/ConsultaPropostaObjects';
import { ConferirPreFechamentoWorkflow } from './10-ConferirPreFechamentoWorkflow';
import { ConferirFechamentoWorkflow } from './12-ConferirFechamentoWorkflow';
import { ultimoDiaDoMes } from '../Scripts/dates';

export type ValidacoesPreviaFluxoFuncoes = {
  cotacao: ValidacoesCotacao;
  sistema: (page: Page) => Promise<void>;
  proposta: (workflow: AberturaPropostaWorkflow) => ValidacoesProposta;
  consultaProposta: (numero: string) => ValidacoesConsultaProposta;
  baixa: (numero: string, dados: DadosBaixa, data: string) => ValidacoesBaixa;
  consultaBaixa: (numero: string, dados: DadosBaixa) => ValidacoesConsultaBaixa;
  baixaAutomatica: (dados: DadosPreviaBaixaAutomatica) => ValidacoesBaixaAutomatica;
  consultaBaixaAutomatica: (dados: DadosConsultaBaixaAutomatica) => ValidacoesConsultaBaixaAutomatica;
  preFechamento: (dados: { data: string; ultimaData: string }) => (page: Page, data: string) => Promise<void>;
  conferirPreFechamento: (data: string) => (page: Page) => Promise<void>;
  fechamento: (dados: { data: string; ultimaData: string }) => (page: Page, data: string) => Promise<void>;
  conferirFechamento: (data: string) => (page: Page) => Promise<void>;
  aberturaContabil: (data: string) => ValidacoesAberturaContabil;
  cargaBacen: (data: string) => Pick<ValidacoesCargaBacen, 'menu' | 'dados'>;
  relatorio: (tipo: TipoRelatorio, dados: DadosRelatorio) => ValidacoesPreviaRelatorio;
  encadeamento: {
    inicializacao: (situacao: string | undefined) => Promise<void>;
    proposta: (numero: string) => Promise<void>;
    consultaProposta: (numeroLido: string, numeroEsperado: string) => Promise<void>;
    baixa: (resultado: { numeroProposta: string; confirmada: boolean }, numeroEsperado: string) => Promise<void>;
    baixas: (quantidade: number) => Promise<void>;
    consultaBaixa: (numeroLido: string, numeroEsperado: string) => Promise<void>;
    baixaAutomatica: (numeroLido: string, numeroEsperado: string) => Promise<void>;
    relatorios: (quantidade: number, quantidadeEsperada: number) => Promise<void>;
  };
};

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
  readonly contextoE2E = criarContextoE2E();
  constructor(private readonly portal: Page, private readonly ambiente: EnvironmentData, private readonly fluxo: FluxoData) { }

  private async etapa<T>(etapa: string, descricao: string, entradas: unknown, acao: () => Promise<T>): Promise<T> {
    const registro: EtapaE2E = { etapa, descricao, entradas, situacao: 'em execução' };
    this.contextoE2E.etapas.push(registro);
    return test.step(etapa.split('-')[0] + ' - ' + descricao, async () => {
      try {
        const resultado = await acao();
        registro.saidas = dadosSemPagina(resultado);
        registro.situacao = 'concluída';
        return resultado;
      } catch (erro) {
        registro.situacao = 'falhou';
        registro.erro = erro instanceof Error ? erro.message : String(erro);
        throw erro;
      }
    });
  }

  private async ignorar(etapa: string, descricao: string) {
    this.contextoE2E.etapas.push({ etapa, descricao, situacao: 'ignorada', entradas: {} });
    await test.step.skip(etapa.split('-')[0] + ' - ' + descricao, async () => { });
  }

  // Cotação, proposta e baixas manuais confirmam suas gravações; os demais fluxos mantêm a prévia.
  async executar(validar: ValidacoesPreviaFluxoFuncoes) {
    const home = new HomeWorkflow(this.portal, this.ambiente, true);
    const dados = obterDadosPreviaE2E(this.fluxo);
    const parametro = (etapa: string, nome: string, usado: string | undefined, referencia: string | undefined, origem: string) =>
      registrarParametro(this.contextoE2E, etapa, nome, usado, referencia, origem);
    if (this.fluxo.executar.cotacao) {
      await this.etapa('01', 'Inicializar taxa', this.fluxo.cotacao, async () => {
        const page = await home.acessarModulo('tabelas', { refazerLogin: false });
        return new InicializarTaxasWorkflow(page).executar(this.fluxo.cotacao, validar.cotacao);
      });
    } else await this.ignorar('01', 'Inicializar taxa (desativado na configuração)');
    const { sistema } = await this.etapa('02-WEB', 'Capturar o sistema já inicializado na interface', {}, async () => {
      // Esta run nunca executa CMD, mesmo que o JSON local tenha inicializacao.executar=true.
      await this.ignorar('02-CMD', 'Inicialização por CMD fora desta execução');
      await validar.encadeamento.inicializacao(this.contextoE2E.etapas.find(etapa => etapa.etapa === '02-CMD')?.situacao);
      return new ContextoSistemaWorkflow(this.portal, this.ambiente, this.fluxo, true).capturar(validar.sistema);
    });
    let numeroProposta = '';
    if (this.fluxo.executar.proposta) {
      const dadosProposta = { ...this.fluxo.proposta };
      const criada = await this.etapa('03', 'Abertura e aprovação de proposta', dadosProposta, async () => {
        await home.voltarParaHome();
        const workflow = new AberturaPropostaWorkflow(this.portal, this.ambiente, dadosProposta);
        const criada = await workflow.executarAteAprovar(validar.proposta(workflow), { fazerLogin: false });
        await validar.encadeamento.proposta(criada.numeroDaOperacao);
        return criada;
      });
      numeroProposta = requireConfigured(criada.numeroDaOperacao, 'número capturado da proposta criada');
      associarProposta(sistema, numeroProposta);
      parametro('03', 'DataBase', criada.parametros.dataBase, dadosProposta.dataBase,
        'proposta.dataBase configurada no JSON e usada no cadastro');
      parametro('03', 'Produto', criada.parametros.produto, this.fluxo.proposta.produto, 'Produto lido no cadastro');
      parametro('03', 'TipoCalculo', criada.parametros.tipoCalculo, this.fluxo.proposta.tipoCalculo, 'Tipo de cálculo lido nas condições');
      parametro('03', 'Index/Moeda', criada.parametros.indexMoeda, this.fluxo.proposta.indexMoeda, 'Opção lida nas condições');
      const consulta = await this.etapa('04', 'Consultar a proposta criada', { numeroProposta }, async () => {
        const page = await home.acessarModulo('proposta');
        const consulta = await new ConsultarPropostaWorkflow(page).executar(numeroProposta, validar.consultaProposta(numeroProposta));
        await validar.encadeamento.consultaProposta(consulta.numeroDaProposta, numeroProposta);
        return consulta;
      });
      parametro('04', 'NumeroOperacao', consulta.numeroDaProposta, numeroProposta, '03.numeroDaOperacao; substitui o número fixo do teste isolado');
      parametro('04', 'SituacaoProposta', consulta.situacaoProposta, ConsultaPropostaObjects.situacaProposta[2], 'Situação esperada no mesmo Objects usado pelo individual');
    } else {
      await this.ignorar('03', 'Abertura e aprovação de proposta (desativado na configuração)');
      await this.ignorar('04', 'Consultar a proposta criada (cadastro desativado)');
    }
    const baixas: Array<Awaited<ReturnType<DarBaixaPropostaWorkflow['executar']>>> = [];
    const consultasBaixa: Array<Awaited<ReturnType<ConsultarBaixaPropostaWorkflow['executar']>>> = [];
    if (this.fluxo.executar.baixa) {
      numeroProposta = requireConfigured(numeroProposta || this.fluxo.numeroProposta, 'proposta existente quando o cadastro estiver desabilitado');
      const proposta = associarProposta(sistema, numeroProposta);
      parametro('05', 'DataLiquidacao', dados.baixa.dataLiquidacao, sistema.dataInicializacao, '02-WEB.dataInicializacao; valor dos individuais mantido para comparação');
      await this.etapa('05', 'Confirmar quatro baixas, com novo login para cada parcela',
        { numeroProposta, dataLiquidacao: dados.baixa.dataLiquidacao, cenarios: this.fluxo.baixas }, async () => {
          for (const cenario of this.fluxo.baixas) {
            const resultado = await test.step('Baixar parcela ' + cenario.parcela + ' - ' + cenario.tipo, async () => {
              const page = await home.acessarModulo('backoffice');
              const baixa = await new DarBaixaPropostaWorkflow(page, sistema.ativo).executar(numeroProposta, dados.baixa.dataLiquidacao,
                cenario, validar.baixa(numeroProposta, cenario, dados.baixa.dataLiquidacao));
              await validar.encadeamento.baixa(baixa, numeroProposta);
              return baixa;
            });
            baixas.push(resultado);
            proposta.baixas.push({ dados: cenario, parcela: resultado.parcela, controle: resultado.controle,
              tipo: resultado.tipo, valorPago: resultado.valorPago, valorPagoComparar: resultado.valorPagoComparar, dataLiquidacao: resultado.dataLiquidacao, confirmada: resultado.confirmada });
            parametro('05/' + resultado.parcela, 'NumeroOperacao', resultado.numeroProposta, numeroProposta, '03.numeroDaOperacao');
            parametro('05/' + resultado.parcela, 'DataLiquidacaoCapturada', resultado.dataLiquidacao, dados.baixa.dataLiquidacao, 'Campo lido após calcular a parcela');
            parametro('05/' + resultado.parcela, 'ConfirmacaoBaixa', 'confirmada', 'confirmada', 'Clique em Confirmar e alerta de sucesso validados');
          }
          await validar.encadeamento.baixas(baixas.length);
          return baixas;
        });
      // Mantém a consulta da primeira parcela como no individual; opção para ampliar depois.
      const cenarios = this.fluxo.e2e?.consultarTodasParcelas ? this.fluxo.baixas : this.fluxo.baixas.slice(0, 1);
      await this.etapa('06', 'Consultar as parcelas da mesma proposta', { numeroProposta, parcelas: cenarios.map(cenario => cenario.parcela) }, async () => {
        for (const cenario of cenarios) {
          await test.step('Consultar parcela ' + cenario.parcela + ' / controle ' + cenario.controle, async () => {
            const page = await home.acessarModulo('backoffice');
            const consulta = await new ConsultarBaixaPropostaWorkflow(page, sistema.ativo, this.fluxo.backoffice.moduloConsulta)
              .executar(numeroProposta, cenario.parcela, cenario.controle, validar.consultaBaixa(numeroProposta, cenario));
            consultasBaixa.push(consulta);
            await validar.encadeamento.consultaBaixa(consulta.numeroProposta, numeroProposta);
            parametro('06/' + cenario.parcela, 'NumeroOperacao', consulta.numeroProposta, numeroProposta, '03.numeroDaOperacao');
            parametro('06/' + cenario.parcela, 'Movimento', consulta.movimento || undefined,
              baixas.find(baixa => baixa.parcela === cenario.parcela)?.dataLiquidacao, '05.dataLiquidacao capturada na baixa confirmada');
            parametro('06/' + cenario.parcela, 'Tipo', consulta.tipo || undefined, undefined, 'Capturar o estado real por tipo de baixa antes de habilitar a comparação');
          });
        }
        return { consultas: consultasBaixa.map(({ page, ...consulta }) => consulta) };
      });
    } else {
      await this.ignorar('05', 'Dar baixa em proposta (desativado na configuração)');
      await this.ignorar('06', 'Consultar baixa de proposta (baixas desativadas)');
    }
    let baixaAutomatica: Awaited<ReturnType<DarBaixaAutomaticaPropostaWorkflow['preparar']>> | undefined;
    if (this.fluxo.e2e?.baixaAutomatica === true) {
      numeroProposta = requireConfigured(numeroProposta || this.fluxo.numeroProposta, 'proposta para baixa automática');
      const entrada = { ...dados.baixaAutomatica, numeroProposta };
      parametro('07', 'VencInicial', entrada.dataInicial, undefined, 'Falta capturar vencimentos efetivos da proposta; mantido o individual');
      parametro('07', 'VencFinal', entrada.dataFinal, undefined, 'Falta capturar vencimentos efetivos da proposta; mantido o individual');
      baixaAutomatica = await this.etapa('07', 'Preparar baixa automática, sem confirmar', entrada, async () => {
        const page = await home.acessarModulo('backoffice');
        const baixa = await new DarBaixaAutomaticaPropostaWorkflow(page, sistema.ativo).preparar(entrada, validar.baixaAutomatica(entrada));
        await validar.encadeamento.baixaAutomatica(baixa.numeroProposta, numeroProposta);
        return baixa;
      });
      parametro('07', 'NumeroOperacao', baixaAutomatica.numeroProposta, numeroProposta, '03.numeroDaOperacao; substitui o número fixo do individual');
      parametro('07', 'VencLancamento', baixaAutomatica.dataLancamento, baixas[0]?.dataLiquidacao, '05.dataLiquidacao efetiva da primeira parcela');
      parametro('07', 'CodigoHistFinanceiro', baixaAutomatica.codigoHistoricoFinanceiro, entrada.codigoHistoricoFinanceiro, 'Código realmente selecionado na prévia automática');
    } else {
      await this.ignorar('07', 'Baixa automática desativada na configuração');
    }
    let consultaBaixaAutomatica: Awaited<ReturnType<ConsultarBaixaAutomaticaWorkflow['executar']>> | undefined;
    if (this.fluxo.executar.consultaBaixaAutomatica) {
      const entrada = dados.consultaBaixaAutomatica;
      parametro('08', 'DataInicializacaoDiaria', entrada.data, sistema.dataInicializacao, '02-WEB.dataInicializacao');
      parametro('08', 'DataInicialFiltro', entrada.dataInicial, baixaAutomatica?.dataLancamento, '07.dataLancamento capturada; período individual mantido');
      parametro('08', 'DataFinalFiltro', entrada.dataFinal, baixaAutomatica?.dataFinal, '07.dataFinal capturada; prévia não gera registro de aprovação');
      consultaBaixaAutomatica = await this.etapa('08', 'Consultar baixa automática, sem aprovar', entrada, async () => {
        const page = await home.acessarModulo('duploControle');
        return new ConsultarBaixaAutomaticaWorkflow(page).executar(entrada, validar.consultaBaixaAutomatica(entrada));
      });
    } else {
      await this.ignorar('08', 'Consulta da baixa automática desativada na configuração');
    }
    let ultimoPreFechamento: string | undefined;
    if (this.fluxo.executar.preFechamento) {
      const previa = await this.etapa('09', 'Pré-fechamento com os dados individuais, sem confirmar', dados.preFechamento, async () => {
        const page = await home.acessarModulo('contabil');
        const workflow = new RealizarPreFechamentoWorkflow(page, sistema.ativo);
        return workflow.preparar(validar.preFechamento(dados.preFechamento), dados.preFechamento.data);
      });
      parametro('09', 'DataPreFechamento', previa.data, dados.preFechamento.data, 'Data configurada para a prévia; sem confirmar');
      const conferencia = await this.etapa('10', 'Novo login e conferência do último pré-fechamento', { data: previa.ultimaDataAnterior }, async () => {
        const page = await home.acessarModulo('contabil');
        return new ConferirPreFechamentoWorkflow(page, sistema.ativo).executar(previa.ultimaDataAnterior,
          validar.conferirPreFechamento(previa.ultimaDataAnterior), false);
      });
      ultimoPreFechamento = conferencia.ultimaData;
      parametro('10', 'DataUltimoPreFechamento', conferencia.ultimaData, previa.ultimaDataAnterior,
        'Última data capturada antes da prévia; permanece igual sem confirmar');
    } else {
      await this.ignorar('09', 'Pré-fechamento desativado na configuração');
      await this.ignorar('10', 'Conferir pré-fechamento (prévia desativada)');
    }
    let ultimoFechamento: string | undefined;
    if (this.fluxo.executar.fechamento) {
      const previa = await this.etapa('11', 'Fechamento com os dados individuais, sem confirmar', dados.fechamento, async () => {
        const page = await home.acessarModulo('contabil');
        const workflow = new RealizarFechamentoWorkflow(page, sistema.ativo);
        return workflow.preparar(validar.fechamento(dados.fechamento), dados.fechamento.data);
      });
      parametro('11', 'DataFechamento', previa.data, dados.fechamento.data, 'Data configurada para a prévia; sem confirmar');
      const conferencia = await this.etapa('12', 'Novo login e conferência do último fechamento', { data: previa.ultimaDataAnterior }, async () => {
        const page = await home.acessarModulo('contabil');
        return new ConferirFechamentoWorkflow(page, sistema.ativo).executar(previa.ultimaDataAnterior,
          validar.conferirFechamento(previa.ultimaDataAnterior), false);
      });
      ultimoFechamento = conferencia.ultimaData;
      parametro('12', 'DataUltimoFechamento', conferencia.ultimaData, previa.ultimaDataAnterior, 'Última data capturada antes da prévia; permanece igual sem confirmar');
    } else {
      await this.ignorar('11', 'Fechamento desativado na configuração');
      await this.ignorar('12', 'Conferir fechamento (prévia desativada)');
    }
    if (this.fluxo.e2e?.aberturaContabil === true) {
      const abertura = await this.etapa('13', 'Conferir abertura contábil, sem confirmar', dados.aberturaContabil, async () => {
        const page = await home.acessarModulo('contabil');
        return new AberturaContabilWorkflow(page, sistema.ativo).preparar(validar.aberturaContabil(dados.aberturaContabil.data));
      });
      parametro('13', 'DataAberturaContabil', abertura.data, ultimoFechamento, '12.ultimaData capturada do fechamento');
    } else {
      await this.ignorar('13', 'Abertura contábil desativada na configuração');
    }
    let carga: Awaited<ReturnType<EnviarCargaBacenWorkflow['preparar']>> | undefined;
    if (this.fluxo.executar.cargaBacen) {
      carga = await this.etapa('14', 'Preparar Carga Bacen mensal, sem confirmar', dados.cargaBacen, async () => {
        const page = await home.acessarModulo('bacen');
        return new EnviarCargaBacenWorkflow(page).preparar(dados.cargaBacen.dataReferencia, validar.cargaBacen(dados.cargaBacen.dataReferencia));
      });
      parametro('14', 'DataReferencia', carga.dataReferencia, dados.cargaBacen.dataReferencia,
        'Referência configurada para a prévia; último fechamento não é alterado nesta execução');
    } else await this.ignorar('14', 'Carga Bacen desativada na configuração');
    const relatorios: Array<Awaited<ReturnType<ObterRelatoriosWorkflow['preparar']>>> = [];
    for (const tipo of ['3040', '3044', '3050'] as TipoRelatorio[]) {
      const etapa = ({ '3040': '15', '3044': '16', '3050': '17' })[tipo];
      if (!this.fluxo.executar.relatorios.includes(tipo)) {
        await this.ignorar(etapa, 'Relatório ' + tipo + ' desativado na configuração');
        continue;
      }
      const entrada = dados.relatorio(tipo);
      const resultado = await this.etapa(etapa, 'Preparar relatório ' + tipo + ', sem confirmar', entrada, async () => {
        const page = await home.acessarModulo('bacen');
        const relatorio = await new ObterRelatoriosWorkflow(page).preparar(tipo, entrada, validar.relatorio(tipo, entrada));
        relatorios.push(relatorio);
        const quantidadeEsperada = this.fluxo.executar.relatorios.filter(item => item <= tipo).length;
        await validar.encadeamento.relatorios(relatorios.length, quantidadeEsperada);
        return relatorio;
      });
      parametro(etapa, 'DataReferencia/Final', resultado.data,
        tipo === '3040' && carga?.dataReferencia ? ultimoDiaDoMes(carga.dataReferencia) : carga?.dataReferencia,
        tipo === '3040' ? 'Último dia do mês da referência da carga; geração não confirmada' : '14.dataReferencia realmente lida; geração não confirmada');
      if (tipo !== '3040') parametro(etapa, 'DataInicioReferencia', resultado.dataInicial,
        tipo === '3050' ? carga?.dataReferencia : undefined, tipo === '3050' ? '14.dataReferencia capturada' : '3044: manter início individual 01/06/2026; definir a origem funcional');
    }
    return { numeroProposta, sistema, baixas, consultasBaixa, baixaAutomatica, consultaBaixaAutomatica,
      ultimoPreFechamento, ultimoFechamento, carga, relatorios, contexto: this.contextoE2E };
  }

  // Cadeia anterior de processamento, separada da prévia usada por test:fluxo-completo.
  async executarProcessamento(validar: ValidacoesFluxoFuncoes) {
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
      await home.voltarParaHome();
      const dadosProposta = { ...this.fluxo.proposta };
      const proposta = new AberturaPropostaWorkflow(this.portal, this.ambiente, dadosProposta);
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
            valorPago: resultado.valorPago, valorPagoComparar: resultado.valorPagoComparar, dataLiquidacao: resultado.dataLiquidacao,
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
