import { expect, test } from '@playwright/test';
import { type EnvironmentData } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesPreviaFluxoFuncoes } from '../../Workflows/FluxoCompletoFuncoesWorkflow';
import { criarValidacoesProposta, criarValidacoesConsultaProposta } from './PropostaValidacoes';
import { criarValidacoesCotacao } from './CotacaoValidacoes';
import { criarValidacoesBaixaConfirmada, criarValidacoesConsultaBaixa } from './BaixaValidacoes';
import { criarValidacoesPreviaBaixaAutomatica } from './BaixaAutomaticaValidacoes';
import { criarValidacoesConsultaBaixaAutomatica } from './ConsultaBaixaAutomaticaValidacoes';
import { criarValidacoesPreviaCargaBacen, criarValidacoesPreviaRelatorio } from './BacenValidacoes';
import { validarUltimaData } from './FluxoValidacoes';
import { WebCorporateContabilIFRSActions } from '../../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSActions';
import { PreFechamentoObjects as Pre } from '../../PageObjects/WebCorporateContabilIFRS/PreFechamento/PreFechamentoObjects';
import { FechamentoObjects as Fechamento } from '../../PageObjects/WebCorporateContabilIFRS/Fechamento/FechamentoObjects';
import { AberturaContabilObjects } from '../../PageObjects/WebCorporateContabilIFRS/aberturaContabil/AberturaContabilObjects';
import { comEtapasValidacao } from './etapasValidacao';
import { validarPreviaContabil, validarTelaContabil } from './ContabilValidacoes';
import { lerData } from '../../Scripts/dates';
import { WebCorporateContabilIFRSObjects } from '../../PageObjects/WebCorporateContabilIFRS/WebCorporateContabilIFRSObjects';

export function criarValidacoesPreviaFluxoFuncoes(ambiente: EnvironmentData, fluxo: FluxoData): ValidacoesPreviaFluxoFuncoes {
  // Reutiliza as validações dos individuais, sem exigir seletores de conclusão ainda vazios.
  return {
    cotacao: comEtapasValidacao(criarValidacoesCotacao(fluxo.cotacao), {
      menu: 'tela de inclusão de cotações disponível', pesquisa: 'indexador encontrado na pesquisa',
      indexador: 'código do indexador selecionado', cadastro: 'campo de taxa disponível',
      taxa: 'taxa informada na cotação', inclusao: 'retorno após inclusão da cotação',
    }),
    sistema: async page => test.step('Validar - data de inicialização do sistema selecionado', async () => {
      await expect(page.locator(WebCorporateContabilIFRSObjects.dropdownBackoffice).locator('option:checked'), 'Sistema usado nesta execução')
        .toHaveText(fluxo.backoffice.ativo);
      await expect.poll(() => new WebCorporateContabilIFRSActions(page).checarDtInicializacaoSistema()).toMatch(/^\d{2}\/\d{2}\/\d{4}$/);
      const capturada = await new WebCorporateContabilIFRSActions(page).checarDtInicializacaoSistema();
      expect(() => lerData(capturada), 'Data de inicialização existente no calendário').not.toThrow();
    }),
    proposta: workflow => comEtapasValidacao(criarValidacoesProposta(workflow, ambiente, fluxo.proposta), {
      login: 'sessão e usuário autenticado', modulo: 'menu Proposta disponível',
      cadastro: 'seleção de produto disponível', produto: 'produto selecionado',
      dadosBasicos: 'campos de cliente e valor disponíveis', pesquisaCliente: 'cliente 51 encontrado no modal',
      clienteSelecionado: 'valor da operação e botão Confirmar', condicoes: 'campos das condições disponíveis',
      condicoesPreenchidas: 'data-base, porte, cálculo, moeda, parcelas e prazo',
      fluxoParcelas: 'botão Validar Fluxo de Parcelas disponível', fluxoValidado: 'continuação disponível após validar parcelas',
      condicoesAtualizadas: 'fluxo atualizado e data-base preservada', numeroOperacao: 'número capturado e preenchido',
      recebimento: 'tela Forma de Recebimento', eventos: 'tela Cadastro de Eventos',
      liberacao: 'seleção de conta disponível', contaIncluida: 'conta incluída com Alterar e Excluir',
      analiseCredito: 'botão Aprovar disponível', propostaCriada: 'mensagem de sucesso da operação criada',
      propostaConcluida: 'confirmação da operação fechada',
    }),
    consultaProposta: numero => comEtapasValidacao(criarValidacoesConsultaProposta(numero), {
      consulta: 'consulta disponível', localizar: 'filtro de número disponível', filtro: 'número da proposta no filtro',
      resultado: 'proposta criada encontrada', proposta: 'situação disponível na consulta', situacao: 'situação Integrado',
    }),
    baixa: (numero, dados, data) => comEtapasValidacao(criarValidacoesBaixaConfirmada(numero, data, dados), {
      menu: 'tela de baixa disponível', tipo: 'tipo de baixa selecionado', codigoFinanceiro: 'código financeiro 001',
      pesquisaOperacao: 'proposta encontrada no modal', operacao: 'operação selecionada',
      parcela: 'parcela e data de liquidação', recebimento: 'local de recebimento selecionado',
      calculo: 'valor pago, componentes, desconto, saldo e variação da parcela', baixa: 'retorno após confirmação da baixa',
    }),
    consultaBaixa: (numero, dados) => comEtapasValidacao(criarValidacoesConsultaBaixa(numero, dados, fluxo.backoffice.moduloConsulta), {
      menu: 'consulta de cobrança disponível', filtro: 'operação e módulo no filtro', resultado: 'operação encontrada',
      parcelas: 'tabela de parcelas disponível', dados: 'parcela e controle; Tipo/Movimento conforme configuração de bypass',
    }),
    baixaAutomatica: dados => comEtapasValidacao(criarValidacoesPreviaBaixaAutomatica(dados), {
      menu: 'tela de baixa automática disponível', datas: 'datas e origem da baixa', origem: 'agência e origem selecionadas',
      pesquisaParcelas: 'parcela encontrada para a proposta', parcela: 'somente a parcela desejada marcada',
      historico: 'histórico financeiro selecionado', recebimento: 'local de recebimento selecionado',
      previa: 'prévia da baixa automática sem confirmar',
    }),
    consultaBaixaAutomatica: dados => comEtapasValidacao(criarValidacoesConsultaBaixaAutomatica(dados), {
      menu: 'consulta automática disponível', roteiro: 'categoria e roteiro selecionados',
      filtro: 'campos de período disponíveis', periodo: 'período, propostas e fases selecionados',
      resultado: 'resultado da pesquisa de baixa automática',
    }),
    preFechamento: dados => async page => test.step('Validar - data de pré-fechamento ou preservar a data bloqueada', async () => {
      await validarPreviaContabil(page, 'preFechamento', fluxo.backoffice.ativo, dados.data);
    }),
    conferirPreFechamento: data => page => test.step('Validar - último pré-fechamento permanece igual à captura anterior', async () => {
      await validarTelaContabil(page, 'preFechamento', fluxo.backoffice.ativo);
      await validarUltimaData(page, Pre.elDataUltimoPreFechamento, data);
    }),
    fechamento: dados => async page => test.step('Validar - data de fechamento ou preservar a data bloqueada', async () => {
      await validarPreviaContabil(page, 'fechamento', fluxo.backoffice.ativo, dados.data);
    }),
    conferirFechamento: data => page => test.step('Validar - último fechamento permanece igual à captura anterior', async () => {
      await validarTelaContabil(page, 'fechamento', fluxo.backoffice.ativo);
      await validarUltimaData(page, Fechamento.elDataUltimoFechamento, data);
    }),
    aberturaContabil: data => comEtapasValidacao({
      menu: async page => { await expect(page).toHaveURL(url => url.pathname === AberturaContabilObjects.pathAberturaContabil); },
      data: async (page, capturada) => { expect(capturada).toBe(data); },
    } satisfies ReturnType<ValidacoesPreviaFluxoFuncoes['aberturaContabil']>,
    { menu: 'tela de abertura contábil', data: 'data de abertura contábil' }),
    cargaBacen: data => comEtapasValidacao(criarValidacoesPreviaCargaBacen(data), {
      menu: 'tela de Carga Bacen disponível', dados: 'data de referência, Mensal e sistemas selecionados, exceto 800',
    }),
    relatorio: (tipo, dados) => comEtapasValidacao(criarValidacoesPreviaRelatorio(tipo, dados), {
      menu: 'tela do relatório ' + tipo, data: 'datas do relatório ' + tipo + ' ou preservar campos bloqueados',
      empresa: 'empresa ' + dados.empresa, produto: 'produto ' + dados.produto,
    }),
    encadeamento: comEtapasValidacao({
      inicializacao: async situacao => { expect(situacao, 'Inicialização por CMD não deve executar nesta run').toBe('ignorada'); },
      proposta: async numero => { expect(numero, 'Número da proposta criada capturado').not.toBe(''); },
      consultaProposta: async (numeroLido, numeroEsperado) => {
        expect(numeroLido, 'Consulta pertence à proposta criada').toBe(numeroEsperado);
      },
      baixa: async (resultado, numeroEsperado) => {
        expect(resultado.numeroProposta, 'Baixa pertence à proposta criada').toBe(numeroEsperado);
        expect(resultado.confirmada, 'Baixa confirmada após alerta de sucesso').toBe(true);
      },
      baixas: async quantidade => { expect(quantidade, 'Quantidade de baixas concluídas').toBe(fluxo.baixas.length); },
      consultaBaixa: async (numeroLido, numeroEsperado) => {
        expect(numeroLido, 'Consulta de baixa pertence à mesma proposta').toBe(numeroEsperado);
      },
      baixaAutomatica: async (numeroLido, numeroEsperado) => {
        expect(numeroLido, 'Baixa automática pertence à mesma proposta').toBe(numeroEsperado);
      },
      relatorios: async (quantidade, quantidadeEsperada) => {
        expect(quantidade, 'Quantidade de relatórios preparados até esta etapa').toBe(quantidadeEsperada);
      },
    } satisfies ValidacoesPreviaFluxoFuncoes['encadeamento'], {
      inicializacao: 'inicialização por CMD ignorada', proposta: 'número capturado para os próximos fluxos',
      consultaProposta: 'consulta vinculada à proposta criada', baixa: 'baixa confirmada na mesma proposta',
      baixas: 'todas as baixas previstas foram concluídas', consultaBaixa: 'consulta da baixa vinculada à proposta',
      baixaAutomatica: 'baixa automática vinculada à proposta', relatorios: 'quantidade de relatórios preparados',
    }),
  };
}
