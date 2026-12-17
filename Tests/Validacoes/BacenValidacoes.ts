import { expect, test, type Page } from '@playwright/test';
import { CargaBacenObjects as Carga } from '../../PageObjects/WebBacenIFRS/CargaBacen/CargaBacenObjects';
import { RelatoriosObjects as Relatorio } from '../../PageObjects/WebBacenIFRS/Relatorios/RelatoriosObjects';
import { getLocator } from '../../Scripts/actions';
import { requireConfigured } from '../../Scripts/environment';
import { type FluxoData } from '../../Scripts/fluxoData';
import { type ValidacoesCargaBacen } from '../../Workflows/14-EnviarCargaBacenWorkflow';
import { type TipoRelatorio, type ValidacoesRelatorio, type DadosRelatorio, type ValidacoesPreviaRelatorio } from '../../Workflows/15-17-ObterRelatoriosWorkflow';
import { conferirConfiguracaoStatus, conferirDataExibida, conferirComandoPrevia, validarDataCampo, validarDataCampoPrevia, validarStatus } from './FluxoValidacoes';
import { lerData } from '../../Scripts/dates';

export function criarValidacoesPreviaCargaBacen(data: string, aceitarDataBloqueada = true): Pick<ValidacoesCargaBacen, 'menu' | 'dados'> {
  let codigosDisponiveis: string[] = [];
  return {
    menu: async page => {
      await test.step('Conferir tela, referência e comandos da Carga Bacen', async step => {
        await expect(page, 'Tela de processamento da Carga Bacen').toHaveURL(url => url.pathname.toLowerCase().includes('/processamento/cargabacen'));
        await expect(getLocator(page, Carga.inputDataReferencia)).toBeVisible();
        await expect(getLocator(page, Carga.checkOpcaoCargaMensal)).toBeVisible();
        if (aceitarDataBloqueada) {
          const confirmar = await conferirComandoPrevia(page, Carga.btnConfirmar, 'Confirmar');
          const voltar = await conferirComandoPrevia(page, Carga.btnVoltar, 'Voltar');
          await step.attach('comandos-da-previa', { body: Buffer.from(JSON.stringify({ confirmar, voltar }, null, 2)), contentType: 'application/json' });
        }
        const sistemas = getLocator(page, Carga.checkSistemasSelecionados);
        await expect(sistemas.first()).toBeVisible();
        codigosDisponiveis = await sistemas.evaluateAll(elementos => elementos.map(elemento => (elemento as HTMLInputElement).value).sort());
        expect(codigosDisponiveis, 'Antecipação está disponível para conferir sua exclusão').toContain('800');
        expect(new Set(codigosDisponiveis).size, 'Cada sistema possui um código único').toBe(codigosDisponiveis.length);
      });
    },
    dados: async page => {
      if (aceitarDataBloqueada) await validarDataCampoPrevia(page, Carga.inputDataReferencia, data, 'referência da Carga Bacen');
      else await validarDataCampo(page, Carga.inputDataReferencia, data);
      await test.step('Conferir Mensal e o conjunto exato de sistemas, exceto 800', async step => {
        await expect(getLocator(page, Carga.checkOpcaoCargaMensal)).toBeChecked();
        const sistemas = getLocator(page, Carga.checkSistemasSelecionados);
        const disponiveis = await sistemas.evaluateAll(elementos => elementos.map(elemento => (elemento as HTMLInputElement).value).sort());
        expect(disponiveis, 'Sistemas disponíveis preservados após selecionar Mensal').toEqual(codigosDisponiveis);
        const marcados = await sistemas.evaluateAll(elementos => elementos.filter(elemento => (elemento as HTMLInputElement).checked)
          .map(elemento => (elemento as HTMLInputElement).value).sort());
        expect(marcados, 'Todos os sistemas disponíveis, sem Antecipação').toEqual(codigosDisponiveis.filter(codigo => codigo !== '800'));
        const conferidos = [];
        for (const sistema of await sistemas.all()) {
          const codigo = await sistema.getAttribute('value');
          expect(codigo, 'Código do sistema').toMatch(/^\d{3}$/);
          if (codigo === '800') await expect(sistema, 'Antecipação desmarcada').not.toBeChecked();
          else await expect(sistema, 'Sistema ' + codigo + ' marcado').toBeChecked();
          const texto = (await sistema.evaluate(elemento => elemento.closest('label')?.textContent || '')).trim();
          expect(texto, 'Identificação do sistema ' + codigo).not.toBe('');
          const dataExibida = texto.match(/\d{2}\/\d{2}\/\d{4}/)?.[0];
          if (dataExibida) expect(() => lerData(dataExibida), 'Data exibida do sistema ' + codigo).not.toThrow();
          else await test.step.skip('Conferir data do sistema ' + codigo + ' (não exibida no rótulo)', async () => { });
          conferidos.push({ codigo, texto, dataExibida, marcado: await sistema.isChecked() });
        }
        await step.attach('sistemas-conferidos', { body: Buffer.from(JSON.stringify(conferidos, null, 2)), contentType: 'application/json' });
      });
      if (aceitarDataBloqueada) await test.step.skip('Validar processamento da carga (prévia sem envio)', async () => { });
    },
  };
}

export function criarValidacoesCargaBacen(data: string, dados: FluxoData['cargaBacen']): ValidacoesCargaBacen {
  conferirConfiguracaoStatus(Carga.elStatusProcessamento, dados.textoSucesso);
  requireConfigured(Carga.elConfirmacaoRequisicao, 'seletor da confirmação de requisição da carga');
  requireConfigured(Carga.btnOkRequisicao, 'seletor do Ok da requisição da carga');
  return {
    ...criarValidacoesPreviaCargaBacen(data, false),
    requisicao: async page => {
      await expect(getLocator(page, Carga.elConfirmacaoRequisicao)).toContainText(dados.alertaRequisicao);
    },
    processamento: async page => { await validarStatus(page, Carga.elStatusProcessamento, dados.textoSucesso); },
  };
}

export function criarValidacoesPreviaRelatorio(tipo: TipoRelatorio, dados: DadosRelatorio, aceitarDatasBloqueadas = true): ValidacoesPreviaRelatorio {
  const campo = tipo === '3040' ? Relatorio.inputDataReferencia
    : tipo === '3044' ? Relatorio.inputDataFinal : Relatorio.inputFimReferencia;
  const campos: Array<{ seletor: string; data: string; nome: string }> = [
    { seletor: campo, data: dados.data, nome: tipo === '3040' ? 'data de referência' : 'data final' },
  ];
  if (tipo !== '3040') campos.unshift({ seletor: tipo === '3044' ? Relatorio.inputDataInicial : Relatorio.inputInicioReferencia,
    data: dados.dataInicial ?? dados.data, nome: 'data inicial' });
  let datasPreparadas: Awaited<ReturnType<typeof conferirDataExibida>>[] = [];
  const conferirPreservacao = async (page: Page, etapa: string) => {
    await test.step('Conferir datas preservadas após selecionar ' + etapa, async step => {
      expect(datasPreparadas.length, 'Datas capturadas antes de abrir os modais').toBe(campos.length);
      for (const capturada of datasPreparadas) {
        await expect(getLocator(page, capturada.seletor), capturada.nome + ' preservada após ' + etapa).toHaveValue(capturada.valorInput);
      }
      await step.attach('datas-preservadas', { body: Buffer.from(JSON.stringify(datasPreparadas, null, 2)), contentType: 'application/json' });
    });
  };
  return {
    menu: async page => {
      await expect(page, 'Tela específica do relatório ' + tipo).toHaveURL(url => url.pathname.toLowerCase().includes('geracaodoc' + tipo));
      if (aceitarDatasBloqueadas) await expect(getLocator(page, campo)).toBeVisible();
      else await expect(getLocator(page, campo)).toBeEditable();
      for (const item of campos) await expect(getLocator(page, item.seletor), item.nome + ' disponível').toBeVisible();
      // Os links de pesquisa são exigidos pelas Actions no momento de abrir cada modal.
      // Aqui ainda não houve seleção de empresa nem atualização dos campos dependentes.
      if (aceitarDatasBloqueadas) await test.step('Conferir comandos da prévia do relatório ' + tipo, async step => {
        const confirmar = await conferirComandoPrevia(page, Relatorio.btnConfirmar, 'Confirmar');
        const voltar = await conferirComandoPrevia(page, Relatorio.btnVoltar, 'Voltar');
        await step.attach('comandos-da-previa', { body: Buffer.from(JSON.stringify({ confirmar, voltar }, null, 2)), contentType: 'application/json' });
      });
    },
    data: async page => {
      datasPreparadas = [];
      for (const item of campos) {
        if (tipo !== '3044' || item.nome !== 'data inicial' || dados.dataInicial !== undefined) {
          if (aceitarDatasBloqueadas) await validarDataCampoPrevia(page, item.seletor, item.data, item.nome + ' do relatório ' + tipo);
          else await validarDataCampo(page, item.seletor, item.data);
        }
        datasPreparadas.push(await conferirDataExibida(page, item.seletor, item.nome, aceitarDatasBloqueadas));
      }
      if (tipo !== '3040') {
        if (datasPreparadas.every(item => item.editavel && item.valor)) {
          await test.step('Conferir intervalo informado: início não ultrapassa o fim', async () => {
            expect(lerData(datasPreparadas[0].valor).getTime(), 'Data inicial menor ou igual à final')
              .toBeLessThanOrEqual(lerData(datasPreparadas[1].valor).getTime());
          });
        } else await test.step.skip('Validar alinhamento do intervalo (há data bloqueada; valores da tela preservados)', async () => { });
      }
    },
    empresa: async page => {
      await expect(getLocator(page, Relatorio.inputCodigoEmpresa), 'Empresa escolhida no modal').toHaveValue(dados.empresa);
      await expect(page.locator(Relatorio.framePesquisa), 'Modal de empresa fechado após a seleção').toHaveCount(0);
      await conferirPreservacao(page, 'empresa');
    },
    produto: async page => {
      await expect(getLocator(page, Relatorio.inputCodigoProduto), 'Produto escolhido no modal').toHaveValue(dados.codigoProduto ?? dados.produto);
      await expect(page.locator(Relatorio.framePesquisa), 'Modal de produto fechado após a seleção').toHaveCount(0);
      await test.step('Conferir empresa preservada após selecionar produto', async () => {
        await expect(getLocator(page, Relatorio.inputCodigoEmpresa)).toHaveValue(dados.empresa);
      });
      await conferirPreservacao(page, 'produto');
      if (aceitarDatasBloqueadas) await test.step.skip('Validar geração do relatório ' + tipo + ' (prévia sem envio)', async () => { });
    },
  };
}

export function criarValidacoesRelatorio(tipo: TipoRelatorio, data: string, dados: FluxoData['relatorios']): ValidacoesRelatorio {
  conferirConfiguracaoStatus(Relatorio.elStatusProcessamento, dados[tipo].textoSucesso);
  requireConfigured(Relatorio.inputCodigoEmpresa, 'seletor do código da empresa no relatório');
  return {
    ...criarValidacoesPreviaRelatorio(tipo, { ...dados, data }, false),
    processamento: async page => { await validarStatus(page, Relatorio.elStatusProcessamento, dados[tipo].textoSucesso); },
  };
}
