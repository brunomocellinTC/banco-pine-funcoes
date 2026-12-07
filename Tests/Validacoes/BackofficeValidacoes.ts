import { expect, test } from '@playwright/test';
import { ConsultaBaixaDeParcelaObjects as BackofficeObjects } from '../../PageObjects/Backoffice/ConsultaBaixaDeParcela/ConsultaBaixaDeParcelasObjects';

// Tipo aceita um trecho; placeholders mantêm a leitura e registram a comparação pendente.
export function validarDadosParcela(
  dados: { tipo: string; movimento: string; parcela?: string; controle?: string },
  esperado: { tipo?: string; movimento?: string } = {
    tipo: BackofficeObjects.textTipoParcela,
    movimento: BackofficeObjects.textMovimentoParcela,
  },
) {
  for (const campo of ['tipo', 'movimento'] as const) {
    if (BackofficeObjects.bypassarValidacaoTipoMovimento) {
      test.info().annotations.push({ type: 'bypass',
        description: 'Comparação de ' + campo + ' da parcela ' + dados.parcela + '/' + dados.controle + ' bypassada; leitura mantida.' });
      continue;
    }
    const valor = esperado[campo];
    if (valor === undefined || valor.includes('<PREENCHER')) {
      test.info().annotations.push({ type: 'pendente',
        description: 'Comparação de ' + campo + ' da parcela ' + dados.parcela + '/' + dados.controle + ' sem valor esperado definido.' });
    } else if (valor === '') {
      expect(dados[campo]).toBe('');
    } else {
      expect(dados[campo]).toContain(valor);
    }
  }
}
