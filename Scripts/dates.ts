export function lerData(valor: string): Date {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor);
  if (!partes) throw new Error('Data inválida: use DD/MM/AAAA. Recebido: ' + valor);
  const [, dia, mes, ano] = partes.map(Number);
  const data = new Date(Date.UTC(ano, mes - 1, dia));
  if (data.getUTCDate() !== dia || data.getUTCMonth() !== mes - 1 || data.getUTCFullYear() !== ano) {
    throw new Error('Data inexistente: ' + valor);
  }
  return data;
}

export function formatarData(data: Date): string {
  return [String(data.getUTCDate()).padStart(2, '0'),
    String(data.getUTCMonth() + 1).padStart(2, '0'), data.getUTCFullYear()].join('/');
}

export function somarDias(valor: string, dias: number): string {
  const data = lerData(valor);
  data.setUTCDate(data.getUTCDate() + dias);
  return formatarData(data);
}

export function proximoDiaUtil(valor: string): string {
  const data = lerData(valor);
  while ([0, 6].includes(data.getUTCDay())) data.setUTCDate(data.getUTCDate() + 1);
  return formatarData(data);
}

export function ultimoDiaDoMes(valor: string): string {
  const data = lerData(valor);
  return formatarData(new Date(Date.UTC(data.getUTCFullYear(), data.getUTCMonth() + 1, 0)));
}

export function paraInputData(valor: string, tipo: string | null): string {
  const data = lerData(valor);
  return tipo === 'date' ? data.toISOString().slice(0, 10) : valor;
}

export function normalizarData(valor: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor);
  return partes ? partes[3] + '/' + partes[2] + '/' + partes[1] : valor;
}
