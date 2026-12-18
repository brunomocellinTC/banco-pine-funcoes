# Guia de Data/data.json

Este é o único JSON de configuração. Os objetos de ambiente e de massa ficam no mesmo nível. Não guarda dados gerados de uma execução: esses dados ficam no contexto e no anexo do report.

## Objetos e uso

| Objeto / campo | Finalidade | Origem / prioridade |
| --- | --- | --- |
| `baseURL`, `login`, `home` | Endereço, caminho de login, credenciais e home. | Usados em todas as modalidades. `FUNCAO_USUARIO` e `FUNCAO_SENHA` sobrescrevem as credenciais em memória. |
| `cotacao` | Indexador e taxa. | Mesmos dados no isolado, prévia e completo. |
| `proposta` | Produto, data-base, porte, tipo de cálculo, quantidade, prazo, moeda, taxa, valor e conta. | Isolado/prévia usam esses valores. Completo mantém os atributos, mas resolve a data-base pela inicialização ou override. |
| `numeroProposta` | Proposta existente para E2E sem cadastro. | Substituído em memória pelo número criado quando `executar.proposta` está ativo. |
| `consultaProposta.numeroProposta` | Número fixo da consulta isolada. | Não substitui o número recém-gerado do E2E. |
| `backoffice.ativo`, `backoffice.moduloConsulta` | Sistema selecionado e módulo do filtro de cobrança. | Manter coerência com `inicializacao.codigoBackoffice`, por exemplo Corporate Ativo / 009. |
| `backoffice.previa` | Operação e liquidação do teste isolado de baixa; liquidação da prévia E2E. | No E2E o número é substituído pelo criado. |
| `backoffice.consultaPrevia` | Operação da consulta isolada de baixa. | No E2E usa a proposta da execução. |
| `inicializacao`, `dataInicializacao` | Parâmetros do teste CMD avulso local. | Não acionam CMD nos E2Es. A referência do completo é lida em DT SIST. |
| `baixas` | Ajustes por posição das quatro combinações parcela/tipo. | `[]` usa os arrays dos Objects; não desativa as baixas. Desativar com `executar.baixa: false`. |
| `baixaAutomatica.previa` | Datas, proposta/parcela, origem, histórico financeiro e recebimento. | Isolado usa a massa fixa; E2E substitui o número. Completo usa a liquidação como lançamento; vencimentos ainda precisam ser configurados. |
| `consultaBaixaAutomatica.previa` | Inicialização diária, período e roteiro do Duplo Controle. | Isolado/prévia usam os valores fixos. Completo deriva o período da liquidação: D−2 até D. Não aprova. |
| `preFechamento.previa`, `fechamento.previa` | `data` solicitada e `ultimaData` esperada para consultas avulsas. | Prévia lê as datas bloqueadas. Isolado com `--confirmar` usa `data`, salvo override em `completo`. |
| `aberturaContabil.previa` | Data esperada da abertura contábil isolada. | E2E completo opcional compara com o fechamento conferido. |
| `cargaBacen.previa` | Referência da carga isolada e da prévia. | Completo recebe o fechamento ou override. |
| `relatorios.empresa`, `relatorios.produto` | Códigos escolhidos nos modais dos três relatórios. | Compartilhados. O legado `codigoProduto` não sobrescreve a escolha nos novos caminhos de confirmação. |
| `relatorios.3040/3044/3050.previa` | Datas fixas do relatório isolado e da prévia E2E. | Na confirmação isolada continuam sendo o fallback, sem capturar a cadeia de outro comando. |
| `textoSucesso` nas etapas de processamento | Texto exato do status final, quando conhecido. | Só é conferido se o seletor de status correspondente também estiver configurado nos Objects. |
| `seletorOk` nas etapas de processamento | Seletor do botão de confirmação de um modal HTML específico. | Opcional. Vazio usa detecção de botão em modal reconhecido; dialogs nativos são aceitos automaticamente durante o envio. |
| `executar` | Liga/desliga etapas dos dois E2Es. | Não filtra os testes isolados. `executar.relatorios` seleciona os relatórios por código. |
| `e2e` | Liga baixa automática/abertura contábil e amplia consulta de parcelas. | Automática e abertura são opcionais. Completo sempre consulta todas as parcelas baixadas manualmente. |
| `completo` | Overrides das datas do completo e da confirmação isolada. | Strings vazias preservam o cálculo do E2E; no isolado preservam a massa fixa daquele teste. |

## Datas do completo

Os campos de `completo` já foram adicionados vazios, preservando a massa da prévia. Para usar as datas capturadas, deixe-os vazios. Para testar uma referência específica, preencha somente os overrides necessários em DD/MM/AAAA.

| Campo | Padrão do E2E completo quando vazio |
| --- | --- |
| `dataBase` | Inicialização capturada −1 dia corrido. |
| `dataLiquidacao` | Inicialização capturada. |
| `dataPreFechamento` | Inicialização capturada −1 dia corrido. |
| `dataFechamento` | Último pré-fechamento conferido; sem essa etapa, inicialização −1. |
| `dataReferenciaBacen` | Último fechamento efetivamente conferido. |
| `relatorios.3040.data` | Último dia do mês da referência da carga/fechamento. |
| `relatorios.3044.dataInicial` / `3050.dataInicial` | Referência da carga/fechamento. |
| `relatorios.3044.data` / `3050.data` | Referência +5 dias corridos, avançando fim de semana para segunda. Não considera feriados. |

Exemplo **parcial** de override; os demais objetos continuam no mesmo JSON:

```json
{
  "completo": {
    "dataBase": "",
    "dataLiquidacao": "",
    "dataPreFechamento": "",
    "dataFechamento": "",
    "dataReferenciaBacen": "",
    "relatorios": {
      "3040": { "data": "" },
      "3044": { "dataInicial": "01/06/2026", "data": "" },
      "3050": { "dataInicial": "", "data": "" }
    }
  }
}
```

Esse início do 3044 é apenas exemplo, não uma regra a reaplicar em todos os períodos. Não confundir data da máquina com data inicializada no sistema: o completo usa a tela. Não há alinhamento automático dos outros sistemas selecionados na Carga Bacen. A disponibilidade dos períodos deve ser conferida com a equipe.

## Baixas por parcela

Os arrays de `BaixaDePropostaObjects` definem uma combinação por posição. `baixas[0]` ajusta a primeira, `baixas[1]` a segunda, etc. Campos aceitos: `tipo`, `parcela`, `controle`, `valorPago`, `valorPagoEsperado`, `tipoEsperado`, `movimentoEsperado`. Uma posição não altera as demais.

Na baixa com desconto SEM diferença, o fluxo lê o Total com os encargos e o usa como valor pago. Nos demais tipos utiliza o valor configurado. `valorPagoEsperado`, quando definido, acrescenta uma expectativa externa ao valor capturado.

A consulta conserva o flag `bypassarValidacaoTipoMovimento` dos Objects. Para habilitar as comparações, mapear os textos reais por tipo e remover o bypass. Texto de Tipo usa `conter`; Movimento pode ser comparado com a liquidação capturada. Enquanto bypassado, o report registra leitura e pendência, sem afirmar correção do conteúdo.

## Passagem de parâmetros e extensão

- Tests criam o workflow e fornecem as validações. Os expects ficam em `Tests/Validacoes`.
- Actions fazem operações básicas da tela; seletores ficam no Objects da própria página.
- Workflows devolvem os dados capturados. No E2E, o encadeador mantém sistema, proposta e baixas associados durante a mesma execução.
- `preparar` navega e preenche; `confirmar` reaproveita a preparação e envia. Não desative a comparação de datas do completo para contornar um ambiente desalinhado: use a prévia.
- Para acrescentar um resultado de negócio, mapear o seletor real, definir a expectativa e criar uma validação na etapa correspondente. A captura sozinha não é uma expectativa independente.
- Para acrescentar parâmetro de configuração, atualizar `FluxoData` em `Scripts/fluxoData.ts`, este guia, o JSON e o resolvedor de dados da modalidade. A configuração de login não faz parte do contexto anexado ao report.
- Dados gerados não são escritos em `data.json`. Para continuar em outro processo, usar o report e configurar explicitamente a massa isolada. Após uma falha, não presumir que o que já foi confirmado foi revertido.

A regra de calendário, a detecção de períodos já enviados, SSH e a aprovação da baixa automática são pontos de extensão. O projeto ainda não implementa essas decisões de forma automática.
