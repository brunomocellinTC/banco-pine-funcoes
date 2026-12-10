export type ParametroE2E = {
  etapa: string;
  parametro: string;
  usado?: string;
  referencia?: string;
  origem: string;
  situacao: 'alinhado' | 'divergente' | 'pendente';
};

export type EtapaE2E = {
  etapa: string;
  descricao: string;
  situacao: 'em execução' | 'concluída' | 'falhou' | 'ignorada';
  entradas: unknown;
  saidas?: unknown;
  erro?: string;
};

// Apenas dados desta execução. Não guarda Page, senha ou estado de outra run.
export function criarContextoE2E() {
  return {
    modo: 'Mesmos dados dos individuais, com número da proposta encadeado',
    etapas: [] as EtapaE2E[],
    parametros: [] as ParametroE2E[],
    pendencias: [
      'Capturar data base e vencimentos efetivos das parcelas da proposta; não inferir pelo prazo digitado.',
      'Baixas manuais e automática estão em prévia: confirmar e consultar os estados reais de Tipo/Movimento ainda são etapas distintas.',
      'Consulta automática: falta mapear análise/aprovação e status Integrado.',
      'Pré-fechamento, fechamento, abertura contábil, carga e relatórios mantêm a prévia dos individuais; não comprovam processamento.',
      'Capturar validade da cotação para relacioná-la à data de inicialização do sistema.',
    ],
  };
}

export type ContextoE2E = ReturnType<typeof criarContextoE2E>;

export function registrarParametro(contexto: ContextoE2E, etapa: string, parametro: string,
  usado: string | undefined, referencia: string | undefined, origem: string) {
  contexto.parametros.push({ etapa, parametro, usado, referencia, origem,
    situacao: usado === undefined || referencia === undefined ? 'pendente' : usado === referencia ? 'alinhado' : 'divergente' });
}

export function dadosSemPagina(dados: unknown): unknown {
  return JSON.parse(JSON.stringify(dados, (chave, valor) => chave === 'page' ? undefined : valor));
}
