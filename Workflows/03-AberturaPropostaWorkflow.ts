import { test, type Page } from '@playwright/test';
import { HomeActions } from '../PageObjects/Home/HomeActions';
import { HomeWorkflow } from './HomeWorkflow';
import { LoginActions } from '../PageObjects/Login/LoginActions';
import { CadastroPropostaActions as PropostaActions } from '../PageObjects/Proposta/CadastroProposta/CadastroPropostaActions';
import { CadastroPropostaObjects as PropostaObjects } from '../PageObjects/Proposta/CadastroProposta/CadastroPropostaObjects';
import { getLocator } from '../Scripts/actions';
import { type EnvironmentData } from '../Scripts/environment';
import { TIMEOUT_BASE } from '../Scripts/timeouts';
import { type DadosProposta } from '../Scripts/fluxoData';

export type EtapaProposta =
  | 'login' | 'modulo' | 'cadastro' | 'produto' | 'dadosBasicos'
  | 'pesquisaCliente' | 'clienteSelecionado' | 'condicoes' | 'condicoesPreenchidas'
  | 'fluxoParcelas' | 'fluxoValidado' | 'condicoesAtualizadas' | 'numeroOperacao'
  | 'recebimento' | 'eventos' | 'liberacao' | 'contaIncluida' | 'analiseCredito';

export type ValidacoesProposta = Record<EtapaProposta, (page: Page) => Promise<void>>;

export class AberturaPropostaWorkflow {
  private proposta: PropostaActions;
  numeroDaOperacao = '';
  parametros = { produto: '', tipoCalculo: '', indexMoeda: '', quantidadeParcelas: '' };

  constructor(private page: Page, private readonly data: EnvironmentData, private readonly dados?: DadosProposta) {
    this.proposta = new PropostaActions(page);
  }

  private async acessarModulo() {
    await new HomeWorkflow(this.page, this.data).voltarParaHome();
    // O portal pode abrir o módulo na mesma aba ou em uma nova janela.
    const origem = this.page;
    let timer: ReturnType<typeof setTimeout>;
    let onPopup: (page: Page) => void;
    const popup = new Promise<Page>((resolve, reject) => {
      onPopup = resolve;
      origem.once('popup', onPopup);
      timer = setTimeout(() => reject(new Error('O módulo Proposta não abriu em uma nova janela.')), TIMEOUT_BASE);
    });
    const mesmaAba = origem.getByRole('button', { name: PropostaObjects.dropdownTextProposta, exact: true })
      .waitFor({ state: 'visible', timeout: TIMEOUT_BASE }).then(() => origem);
    const destino = Promise.any([mesmaAba, popup]);
    // Registra também rejeição caso o clique falhe antes de aguardar o destino.
    void destino.catch(() => { });
    try {
      await new HomeActions(origem).acessarProposta();
      this.page = await destino;
      this.proposta = new PropostaActions(this.page);
    } finally {
      clearTimeout(timer!);
      origem.off('popup', onPopup!);
    }
  }

  async executarAteAprovar(validar: ValidacoesProposta, opcoes = { fazerLogin: true }) {
    const etapa = async (nome: EtapaProposta, descricao: string, acao: () => Promise<unknown>) => {
      await test.step(descricao, async () => {
        await acao();
        await validar[nome](this.page);
      });
    };

    if (opcoes.fazerLogin) await etapa('login', '01 - Login e home', async () => {
      const login = new LoginActions(this.page);
      await login.abrirLogin(this.data);
      await login.preencherUsuario(this.data.login.usuario);
      await login.preencherSenha(this.data.login.senha);
      await login.clicarOk();
    });

    await etapa('modulo', '02 - Acessar Proposta', () => this.acessarModulo());

    await etapa('cadastro', '03 - Abrir Cadastro de Proposta', async () => {
      await this.proposta.clicarPropostaDropdown();
      await this.proposta.clicarCadastraProposta();
    });

    await etapa('produto', '04 - Selecionar produto', () => this.proposta.escolherProduto(this.dados?.produto));
    this.parametros.produto = await getLocator(this.page, PropostaObjects.dropdownProduto).inputValue();

    await etapa('dadosBasicos', '05 - Abrir Dados Básicos da Proposta',
      () => this.proposta.confirmarBtnCadastroProposta());

    await etapa('pesquisaCliente', '06 - Pesquisar cliente', async () => {
      await this.proposta.clicarCodigoCliente();
      await this.proposta.pesquisarBtnPesquisaCodigoCliente();
    });

    await etapa('clienteSelecionado', '07 - Selecionar cliente e preencher valor', async () => {
      await this.proposta.clicarCodigoCliente51();
      await this.proposta.preencherValorDaOperacao(this.dados?.valorOperacao);
    });

    await etapa('condicoes', '08 - Abrir Condições da Operação',
      () => this.proposta.confirmarBtnDadosBasicosDaProposta());

    await etapa('condicoesPreenchidas', '09 - Preencher Condições da Operação', async () => {
      await this.proposta.escolherPorteDaEmpresa(this.dados?.porte);
      await this.proposta.escolherTipoDeCalculo(this.dados?.tipoCalculo);
      await this.proposta.preencherQtdParcelas(this.dados?.quantidadeParcelas);
      await this.proposta.preencherPrazo1Vencimento(this.dados?.prazo);
      await this.proposta.escolherIndexMoeda(this.dados?.indexMoeda);
      await this.proposta.preencherTaxaJurosAa(this.dados?.taxa);
      await this.proposta.alertClicarOkAtualizarFluxoDeParcelas();
    });

    await etapa('fluxoParcelas', '10 - Abrir Fluxo de Parcelas', async () => await this.proposta.clicarBtnFluxoDeParcelas());

    await etapa('fluxoValidado', '11 - Validar Fluxo de Parcelas', async () => await this.proposta.clicarBtnValidarFluxoDeParcelas());

    await etapa('condicoesAtualizadas', '12 - Retornar às Condições com fluxo validado', async () => this.proposta.confirmarBtnFluxoParcelas());
    this.parametros.tipoCalculo = await getLocator(this.page, PropostaObjects.dropdownTipoDeCalculo).inputValue();
    this.parametros.indexMoeda = (await getLocator(this.page, PropostaObjects.dropdownIndexMoeda).locator('option:checked').innerText()).trim();
    this.parametros.quantidadeParcelas = await getLocator(this.page, PropostaObjects.qtdParcelas).inputValue();

    await etapa('numeroOperacao', '13 - Informar número da operação', async () => {
      await this.proposta.confirmarBtnCondicoesDaOperacao();
      this.numeroDaOperacao = await this.proposta.obterNumeroDaOperacao();
      await this.proposta.preecherNumeroDaOperacao();
    });

    await etapa('recebimento', '14 - Forma de Recebimento das Parcelas',
      () => this.proposta.confirmarBtnNumeroDaOperacao());

    await etapa('eventos', '15 - Cadastro de Eventos',
      () => this.proposta.confirmarBtnFormaDeRecebimentoDasParcelas());

    await etapa('liberacao', '16 - Liberação de Crédito',
      () => this.proposta.confirmarBtnCadastroDeEventos());

    await etapa('contaIncluida', '17 - Selecionar e incluir conta', async () => {
      await this.proposta.escolherCodBancoAgenciaConta(this.dados?.conta);
      await this.proposta.clicarIncluirBtnConta();
    });

    await etapa('analiseCredito', '18 - Aprovar proposta', async () => {
      await this.proposta.clicarElNomeBanco();
      await this.proposta.confirmarBtnLiberacaoCredito();
      await this.proposta.alertClicarOkAprovaAnaliseDeCredito();
    });

    return { page: this.page, numeroDaOperacao: this.numeroDaOperacao, parametros: { ...this.parametros } };
  }
}
