import { expect, test, type Page } from '@playwright/test';
import { ButtonsObjects } from '../../PageObjects/Buttons/ButtonsObjects';
import { HomeObjects } from '../../PageObjects/Home/HomeObjects';
import { CadastroPropostaObjects as PropostaObjects } from '../../PageObjects/Proposta/CadastroProposta/CadastroPropostaObjects';
import { ConsultaPropostaObjects } from '../../PageObjects/Proposta/ConsultaProposta/ConsultaPropostaObjects';
import { getLocator } from '../../Scripts/actions';
import { type EnvironmentData } from '../../Scripts/environment';
import { type DadosProposta } from '../../Scripts/fluxoData';
import { type AberturaPropostaWorkflow, type ValidacoesProposta } from '../../Workflows/03-AberturaPropostaWorkflow';
import { type ValidacoesConsultaProposta } from '../../Workflows/04-ConsultarPropostaWorkflow';
import { numeroBR } from './FluxoValidacoes';

export function criarValidacoesProposta(workflow: AberturaPropostaWorkflow, data: EnvironmentData, dados?: DadosProposta): ValidacoesProposta {
  const confirmarDisponivel = async (pagina: Page) => {
    await expect(getLocator(pagina, ButtonsObjects.btnConfirmar)).toBeVisible();
    await expect(getLocator(pagina, ButtonsObjects.btnConfirmar)).toBeEnabled();
  };
  const titulo = async (pagina: Page, texto: RegExp) => {
    await expect(pagina.getByText(texto).first()).toBeVisible();
  };
  const opcao = async (pagina: Page, seletor: string, texto: string) => {
    await expect(getLocator(pagina, seletor).locator('option:checked')).toHaveText(texto);
  };
  const conferirCondicoes = async (pagina: Page) => {
    await test.step('Conferir data-base, porte, cálculo, moeda, quantidade, prazo e taxa', async () => {
      await expect(getLocator(pagina, PropostaObjects.inputDataBase)).toHaveValue(workflow.dataBase);
      await opcao(pagina, PropostaObjects.dropdownPorteDaEmpresa, dados?.porte ?? PropostaObjects.optionMedia);
      await expect(getLocator(pagina, PropostaObjects.dropdownTipoDeCalculo)).toHaveValue(dados?.tipoCalculo ?? PropostaObjects.valueTipoDeCalculo);
      await opcao(pagina, PropostaObjects.dropdownIndexMoeda, dados?.indexMoeda ?? PropostaObjects.optionIndexMoeda);
      await expect(getLocator(pagina, PropostaObjects.qtdParcelas)).toHaveValue(dados?.quantidadeParcelas ?? PropostaObjects.textQtdParcelas);
      await expect.poll(async () => Number(await getLocator(pagina, PropostaObjects.prazo1Vencimento).inputValue()))
        .toBeGreaterThanOrEqual(Number(dados?.prazo ?? PropostaObjects.textPrazo1Vencimento));
      await expect.poll(async () => numeroBR(await getLocator(pagina, PropostaObjects.taxaAaPercent).inputValue()),
        { message: 'Taxa anual corresponde à informada, após os cálculos e postbacks' })
        .toBe(numeroBR(dados?.taxa ?? PropostaObjects.textTaxaAaPercent));
    });
  };
  
  return {
    login: async pagina => {
      await expect(pagina).toHaveURL(url => url.pathname.toLowerCase() === data.home.path.toLowerCase());
      await expect(getLocator(pagina, HomeObjects.usuario)).toHaveText(data.login.usuario, { ignoreCase: true });
      await expect(getLocator(pagina, HomeObjects.linkProposta)).toBeVisible();
    },
    modulo: async pagina => {
      await expect(pagina.getByRole('button', { name: PropostaObjects.dropdownTextProposta, exact: true })).toBeVisible();
    },
    cadastro: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toBeVisible();
      await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toBeEnabled();
    },
    produto: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toHaveValue(dados?.produto ?? PropostaObjects.valueProdutoCapitalGiro);
    },
    dadosBasicos: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.codigoCliente)).toBeVisible();
      await expect(getLocator(pagina, PropostaObjects.valorDaOperacao)).toBeEditable();
    },
    pesquisaCliente: async pagina => {
      const cliente = pagina.frameLocator(PropostaObjects.pesquisaClienteFrame).locator(PropostaObjects.codigoCliente51);
      await expect(cliente).toBeVisible();
      await expect(cliente).toHaveText(/\b51\b/);
      await expect(cliente, 'Resultado exato do cliente no modal').toHaveCount(1);
    },
    clienteSelecionado: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.pesquisaClienteFrame), 'Modal do cliente fechado após seleção').toBeHidden();
      await expect.poll(async () => {
        const valor = await getLocator(pagina, PropostaObjects.valorDaOperacao).inputValue();
        return Number(valor.replace(/\./g, '').replace(',', '.'));
      }).toBe(Number(dados?.valorOperacao ?? PropostaObjects.textValorDaOperacao));
      await confirmarDisponivel(pagina);
    },
    condicoes: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.dropdownPorteDaEmpresa)).toBeVisible();
      await expect(getLocator(pagina, PropostaObjects.dropdownTipoDeCalculo)).toBeEnabled();
    },
    condicoesPreenchidas: async pagina => {
      await conferirCondicoes(pagina);
    },
    fluxoParcelas: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.btnValidarFluxoDeParcelas)).toBeVisible();
      await expect(getLocator(pagina, PropostaObjects.btnValidarFluxoDeParcelas)).toBeEnabled();
    },
    fluxoValidado: async pagina => {
      await confirmarDisponivel(pagina);
    },
    condicoesAtualizadas: async pagina => {
      await titulo(pagina, /fluxo de parcelas atualizado/i);
      await conferirCondicoes(pagina);
      await expect(getLocator(pagina, PropostaObjects.dropdownTipoDeCalculo)).toBeVisible();
      await confirmarDisponivel(pagina);
    },
    numeroOperacao: async pagina => {
      expect(workflow.numeroDaOperacao).not.toBe('');
      await expect(getLocator(pagina, PropostaObjects.numeroDaOperação)).toHaveValue(workflow.numeroDaOperacao);
      await confirmarDisponivel(pagina);
    },
    recebimento: async pagina => {
      await titulo(pagina, /forma de recebimento das parcelas/i);
      await confirmarDisponivel(pagina);
    },
    eventos: async pagina => {
      await titulo(pagina, /cadastro de eventos/i);
      await confirmarDisponivel(pagina);
    },
    liberacao: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.dropdownCodBancoAgenciaConta)).toBeVisible();
      await expect(getLocator(pagina, PropostaObjects.dropdownCodBancoAgenciaConta)).toBeEnabled();
    },
    contaIncluida: async pagina => {
      const linha = getLocator(pagina, PropostaObjects.tabelaLiberacao).getByRole('row')
        .filter({ has: pagina.getByRole('link', { name: 'Alterar', exact: true }) })
        .filter({ has: pagina.getByRole('link', { name: 'Excluir', exact: true }) });
      await expect(linha).toHaveCount(1);
      await expect(linha.getByRole('link', { name: 'Alterar', exact: true })).toBeVisible();
      await expect(linha.getByRole('link', { name: 'Excluir', exact: true })).toBeVisible();
      await confirmarDisponivel(pagina);
    },
    analiseCredito: async pagina => {
      await expect(getLocator(pagina, ButtonsObjects.btnAprova)).toBeVisible();
      await expect(getLocator(pagina, ButtonsObjects.btnAprova)).toBeEnabled();
    },
    propostaCriada: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.elMensagemSucesso))
        .toHaveText(PropostaObjects.textMensagemSucesso.replace('{numero}', workflow.numeroDaOperacao));
      await expect(getLocator(pagina, PropostaObjects.btnFecharOperacaoIntegrada)).toBeVisible();
    },
    propostaConcluida: async pagina => {
      await expect(getLocator(pagina, PropostaObjects.btnFecharOperacaoIntegrada)).not.toBeVisible();
    },
  };
}

export function criarValidacoesConsultaProposta(numeroDaProposta: string): ValidacoesConsultaProposta {
  return {
    consulta: async pagina => {
      await expect(getLocator(pagina, ConsultaPropostaObjects.btnLocalizar)).toBeVisible();
    },
    localizar: async pagina => {
      await expect(getLocator(pagina, ConsultaPropostaObjects.checkNumeroProspota)).toBeVisible();
      await expect(getLocator(pagina, ConsultaPropostaObjects.inputProcurarPor)).toBeEditable();
    },
    filtro: async pagina => {
      await expect(getLocator(pagina, ConsultaPropostaObjects.checkNumeroProspota)).toBeChecked();
      await expect(getLocator(pagina, ConsultaPropostaObjects.inputProcurarPor)).toHaveValue(numeroDaProposta);
    },
    resultado: async pagina => {
      await expect(getLocator(pagina, ConsultaPropostaObjects.idNumeroProspota), 'Resultado único para o número pesquisado').toHaveCount(1);
      await expect(getLocator(pagina, ConsultaPropostaObjects.idNumeroProspota)).toHaveText(numeroDaProposta);
    },
    proposta: async pagina => {
      await expect(getLocator(pagina, ConsultaPropostaObjects.elSituacaoProposta)).toBeVisible();
    },
    situacao: async pagina => {
      await expect(getLocator(pagina, ConsultaPropostaObjects.elSituacaoProposta)).toHaveText(ConsultaPropostaObjects.situacaProposta[2]);
    },
  };
}
