import { expect, test, type Page } from '@playwright/test';
import { ButtonsObjects } from '../PageObjects/Buttons/ButtonsObjects';
import { HomeObjects } from '../PageObjects/Home/HomeObjects';
import { LoginObjects } from '../PageObjects/Login/LoginObjects';
import { PropostaObjects } from '../PageObjects/Proposta/PropostaObjects';
import { getLocator } from '../Scripts/actions';
import { getEnvironmentData, isPlaceholder } from '../Scripts/environment';
import { PropostaWorkflow, type ValidacoesProposta } from '../Workflows/PropostaWorkflow';

const data = getEnvironmentData();

test.describe('Proposta', () => {
  test.skip(
    [data.login.usuario, data.login.senha, ...Object.values(LoginObjects)].some(isPlaceholder),
    'Preencha os seletores de LoginObjects e as credenciais do ambiente.',
  );

  test('Cadastrar proposta até Análise de Crédito, sem aprovar', { tag: ['@proposta', '@e2e'] }, async ({ page }) => {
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
        await expect(getLocator(pagina, PropostaObjects.dropdownElCadastrarProposta)).toBeAttached();
      },
      cadastro: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toBeVisible();
        await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toBeEnabled();
        await confirmarDisponivel(pagina);
      },
      produto: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.dropdownProduto)).toHaveValue(PropostaObjects.valueProdutoCapitalGiro);
        await opcao(pagina, PropostaObjects.dropdownProduto, PropostaObjects.produtoCapitalGiro);
      },
      dadosBasicos: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.codigoCliente)).toBeVisible();
        await expect(getLocator(pagina, PropostaObjects.valorDaOperacao)).toBeEditable();
      },
      pesquisaCliente: async pagina => {
        await expect(getLocator(pagina, PropostaObjects.codigoCliente51)).toBeVisible();
        await expect(getLocator(pagina, PropostaObjects.codigoCliente51)).toHaveText(/\b51\b/);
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
        await expect(getLocator(pagina, PropostaObjects.data1Vencimento)).not.toHaveValue('');
        await expect(getLocator(pagina, PropostaObjects.data1Vencimento)).not.toHaveValue('D+5');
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
        const partes = PropostaObjects.optionCodBancoAgenciaConta.split(' - ');
        const conta = new RegExp(partes.join('[\\s\\S]*'));
        await expect(pagina.getByRole('row').filter({ hasText: conta })
          .filter({ hasNot: pagina.locator('select') }).first()).toBeVisible();
        await confirmarDisponivel(pagina);
      },
      analiseCredito: async pagina => {
        await expect(getLocator(pagina, ButtonsObjects.btnAprova)).toBeVisible();
        await expect(getLocator(pagina, ButtonsObjects.btnAprova)).toBeEnabled();
        await expect(getLocator(pagina, ButtonsObjects.btnAprova)).toHaveText(/aprova/i);
      },
    };

    const resultado = await workflow.executarAteAprovar(validar);
    expect(resultado.numeroDaOperacao).not.toBe('');
  });
});
