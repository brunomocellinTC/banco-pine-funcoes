import { expect, test, type Page } from '@playwright/test';
import { ButtonsObjects } from '../PageObjects/Buttons/ButtonsObjects';
import { HomeObjects } from '../PageObjects/Home/HomeObjects';
import { LoginObjects } from '../PageObjects/Login/LoginObjects';
import { PropostaObjects } from '../PageObjects/Proposta/CadastroProposta/CadastroPropostaObjects.ts';
import { getLocator } from '../Scripts/actions';
import { getEnvironmentData, isPlaceholder } from '../Scripts/environment';
import { PropostaWorkflow, type ValidacoesProposta } from '../Workflows/PropostaWorkflow';
import { ConsultaPropostaWorkflow, type ValidacoesConsultaProposta } from '../Workflows/ConsultaPropostaWorkflow';

const data = getEnvironmentData();

test.describe('Proposta', () => {
  test.skip(
    [data.login.usuario, data.login.senha, ...Object.values(LoginObjects)].some(isPlaceholder),
    'Preencha os seletores de LoginObjects e as credenciais do ambiente.',
  );

  test('Cadastrar, aprovar e consultar a proposta criada', { tag: ['@proposta', '@e2e'] }, async ({ page }) => {
    // Várias telas: até 9 minutos no total, mantendo a espera de cada ponto em 3 minutos.
    test.slow();
    const workflow = new PropostaWorkflow(page, data);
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

    const validar: ValidacoesProposta = {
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
        await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toHaveValue(PropostaObjects.valueProdutoCapitalGiro);
      },
      dadosBasicos: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.codigoCliente)).toBeVisible();
        await expect(getLocator(pagina, PropostaObjects.valorDaOperacao)).toBeEditable();
      },
      pesquisaCliente: async pagina => {
        const cliente = pagina.frameLocator(PropostaObjects.pesquisaClienteFrame).locator(PropostaObjects.codigoCliente51);
        await expect(cliente).toBeVisible();
        await expect(cliente).toHaveText(/\b51\b/);
      },
      clienteSelecionado: async pagina => {
        await expect.poll(async () => {
          const valor = await getLocator(pagina, PropostaObjects.valorDaOperacao).inputValue();
          return Number(valor.replace(/\./g, '').replace(',', '.'));
        }).toBe(Number(PropostaObjects.textValorDaOperacao));
        await confirmarDisponivel(pagina);
      },
      condicoes: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.dropdownPorteDaEmpresa)).toBeVisible();
        await expect(getLocator(pagina, PropostaObjects.dropdownTipoDeCalculo)).toBeEnabled();
      },
      condicoesPreenchidas: async pagina => {
        await opcao(pagina, PropostaObjects.dropdownPorteDaEmpresa, PropostaObjects.optionMedia);
        await opcao(pagina, PropostaObjects.dropdownTipoDeCalculo, PropostaObjects.optionTipoDeCalculo);
        await opcao(pagina, PropostaObjects.dropdownIndexMoeda, PropostaObjects.optionIndexMoeda);
        await expect(getLocator(pagina, PropostaObjects.qtdParcelas)).toHaveValue(PropostaObjects.textQtdParcelas);
        await expect(getLocator(pagina, PropostaObjects.prazo1Vencimento)).toHaveValue(PropostaObjects.textPrazo1Vencimento);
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
        await expect(pagina.locator(PropostaObjects.dropdownProposta)
          .filter({ hasText: PropostaObjects.dropdownTextEsteira.trim() })).toBeVisible();
      },
    };

    const resultado = await test.step('Cadastro de proposta', () => workflow.executarAteAprovar(validar));
    expect(resultado.numeroDaOperacao).not.toBe('');

    const consulta = new ConsultaPropostaWorkflow(resultado.page);
    const validarConsulta: ValidacoesConsultaProposta = {
      consulta: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.btnLocalizar)).toBeVisible();
      },
      localizar: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.checkNumeroProspota)).toBeVisible();
        await expect(getLocator(pagina, PropostaObjects.inputProcurarPor)).toBeEditable();
      },
      filtro: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.checkNumeroProspota)).toBeChecked();
        await expect(getLocator(pagina, PropostaObjects.inputProcurarPor)).toHaveValue(resultado.numeroDaOperacao);
      },
      resultado: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.idNumeroProspota)).toHaveText(resultado.numeroDaOperacao);
      },
      proposta: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.elSituacaoProposta)).toBeVisible();
      },
      situacao: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.elSituacaoProposta)).toHaveText(PropostaObjects.situacaProposta[0]);
      },
    };

    const resultadoConsulta = await test.step('Consulta da proposta criada',
      () => consulta.executar(resultado.numeroDaOperacao, validarConsulta));
    expect(resultadoConsulta.numeroDaProposta).toBe(resultado.numeroDaOperacao);
    expect(resultadoConsulta.situacaoProposta).toBe(PropostaObjects.situacaProposta[0]);
  });
});
