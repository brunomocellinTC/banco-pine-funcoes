# Banco Pine — Função Web

Playwright, TypeScript e Microsoft Edge instalado no notebook. Não precisa instalar Chromium. Os testes de integração rodam no notebook com acesso à VPN.

## Organização

- `PageObjects/<área>/<página>`: seletores em Objects, ações em Actions. Os nomes e pastas existentes foram mantidos.
- `Workflows`: sequência de ações e `test.step`. Retornam os dados necessários para o próximo workflow.
- `Tests`: testes isolados e E2E. As comparações ficam em `Tests/Validacoes`, reutilizadas nas duas formas de execução.
- `Data/<ambiente>.json`: URL e credenciais, no formato já usado pelo projeto.
- `Data/<ambiente>.fluxo.json`: parâmetros da execução. Sem esse arquivo, usa `Data/fluxo.example.json`.
- `Scripts/dates.ts`: cálculos de datas sem depender do fuso horário da máquina.

## Preparar os dados

Copie o exemplo sem sobrescrever um arquivo local existente:

```powershell
if (-not (Test-Path -LiteralPath 'Data/homologacao.fluxo.json')) {
  Copy-Item -LiteralPath 'Data/fluxo.example.json' -Destination 'Data/homologacao.fluxo.json'
}
```

Preencha `dataInicializacao` com DD/MM/AAAA. O arquivo contém valores e placeholders; não é uma massa pronta para executar o fluxo todo. Mantenha as credenciais no arquivo de ambiente já existente ou nas variáveis `FUNCAO_USUARIO` e `FUNCAO_SENHA`.

Use os objetos `cotacao`, `proposta`, `inicializacao`, `baixas`, `preFechamento`, `fechamento`, `cargaBacen` e `relatorios` para variar os dados. As Actions recebem strings por parâmetro; não precisa mudar índices dos arrays nos arquivos Objects.

`backoffice.ativo` controla a opção usada nas telas de baixa, consulta, pré-fechamento e fechamento. `backoffice.moduloConsulta` controla o filtro da consulta de cobrança. Mantenha essas opções coerentes com `inicializacao.codigoBackoffice`; o exemplo usa Corporate Ativo / 009.

`baixas` é uma lista. Cada item define tipo, parcela, controle, valor pago, valor calculado esperado e Tipo/Movimento esperados. Pode incluir 001, 002, 003 e 004 com tipos de baixa diferentes, reaproveitando a mesma proposta criada pelo E2E. Isso cria baixas sequenciais na mesma operação, não propostas independentes para cada item. Para esperar Tipo ou Movimento vazio, use `""`.

`numeroProposta` é usado pelos testes isolados de baixa e consulta. No E2E com cadastro habilitado, o número vem do retorno do cadastro e substitui esse valor durante a execução. Não é gravado em arquivo nem compartilhado por variável global.

## Datas

- Inicialização e liquidação: `dataInicializacao`.
- Pré-fechamento e fechamento: D−1 em relação à inicialização, em dias corridos.
- Carga Bacen: `cargaBacen.dataReferencia`; se estiver vazio, usa D−1.
- Relatório 3040: último dia do mês de `relatorios.dataBase`; se vazio, usa o mês da inicialização.
- Relatórios 3044/3050: a mesma `relatorios.dataBase` + 5 dias corridos, ajustando sábado/domingo para segunda-feira. Não soma cinco dias úteis e não inclui feriados. Uma data não é avançada novamente a partir do relatório anterior.

As datas precisam ser compatíveis com a massa e o calendário do ambiente. O último dia do mês do 3040 não significa que o sistema já esteja fechado nessa referência. O prazo do primeiro vencimento aceita o ajuste do sistema para um valor maior ou igual ao informado.

## O que ainda preencher

Os seletores conhecidos foram reaproveitados. As mensagens e seletores de conclusão ainda não fornecidos estão como `<PREENCHER_...>` nos Objects de Pré-Fechamento, Fechamento, Carga Bacen e Relatórios. Também falta confirmar o seletor do campo que recebe o código da empresa nos relatórios.

Preencha os textos de sucesso correspondentes no JSON do fluxo. O teste confere status final, não apenas o envio de uma requisição. A carga Bacen separa o modal da requisição, seu Ok e a conclusão do processamento.

Os modais de código financeiro, número da operação, recebimento e indexador têm seletores de iframe vazios nos Objects. Vazio significa conteúdo na página atual. Se o modal estiver num iframe, preencha o seletor correspondente. Não foi presumido um iframe que ainda não apareceu nas evidências.

No E2E, a configuração das etapas habilitadas é conferida antes de criar propostas ou baixar parcelas. Um placeholder pendente gera erro de configuração; não vira aprovação silenciosa. Para trabalhar por partes, desabilite etapas no objeto `executar` e deixe `executar.relatorios` como `[]` quando não for gerar relatórios.

## Executar

```powershell
npm run typecheck
npm run test:list
npm run test:login
npm run test:cotacao
npm run test:inicializacao
npm run test:sistema
npm run test:proposta
npm run test:backoffice
npm run test:consulta-baixa
npm run test:pre-fechamento
npm run test:fechamento
npm run test:carga-bacen
npm run test:3040
npm run test:3044
npm run test:3050
npm run test:relatorios
npm run test:e2e
```

Os comandos isolados de baixa/consulta usam uma proposta já existente. O de baixa realiza uma nova baixa; o de consulta apenas lê. Pré-fechamento e fechamento incluem a reabertura da tela para conferir a última data processada. A geração dos relatórios confere o processamento; o download e a validação do conteúdo do arquivo ainda não foram definidos no material.

`npm test` executa os testes isolados, excluindo o E2E conectado para não repetir toda a cadeia junto com eles. `npm run test:e2e` executa apenas a cadeia conectada. Use um fluxo por vez ao depurar a massa.

## Cadeia E2E

`Tests/FluxoFuncoesE2E.Test.ts` faz login uma vez e chama `Workflows/FluxoFuncoesWorkflow.ts`:

1. Incluir cotação.
2. Inicializar o sistema por CMD, se habilitado.
3. Conferir a data de inicialização no Web Corporate Contábil IFRS.
4. Cadastrar, aprovar e consultar a proposta criada.
5. Para cada item de `baixas`, realizar a baixa e consultar a mesma parcela/controle.
6. Realizar e conferir pré-fechamento.
7. Realizar e conferir fechamento.
8. Enviar a carga Bacen e esperar a conclusão.
9. Gerar os relatórios selecionados, em ordem.

Os dados são passados por argumentos e retornos. Se uma etapa falhar, as seguintes não executam. As Actions de confirmação e aprovação alteram a massa do ambiente configurado.

A inicialização por CMD fica desativada no exemplo. Nesse caso, o sistema deve estar previamente inicializado na data informada; o E2E confere essa data na interface. Para executar o comando, habilite `inicializacao.executar` e configure um diretório acessível pelo notebook e o executável. Não acessa servidor remoto por conta própria. Executa o `.exe` sem shell, com `INICIA`, `CODBACK` e `DTINICIA`. Se `limparErroAnterior` estiver ativo, remove somente `FIERRO.txt` desse diretório; erro de execução ou um novo arquivo de erro interrompe a etapa.

## Pendências do roteiro

Baixa automática, consulta da baixa automática e abertura contábil continuam TODO, porque o material não define suas telas e ações. Estão registradas como `fixme` em `Tests/Pendencias.Test.ts` e como pendências no resultado do E2E. A cadeia atual não deve ser interpretada como cobertura dessas três fases.

## Esperas e diagnóstico

`Scripts/timeouts.ts` mantém 3 minutos como limite de ações, navegação e validações. Esse limite não é um sleep. `slowMo: 1000` no Edge adiciona o atraso global das operações; os sleeps locais existentes foram preservados. Os testes com várias telas têm limite total maior, inclusive o E2E conectado.

Cada etapa mostra ações e validações no terminal. Se a próxima etapa não começou, confira a validação ao fim da etapa atual. Não há Allure nem relatório HTML; `test-results` é apenas a saída interna do Playwright.

A compilação e os testes locais com HTML simulado não substituem a execução real no notebook com VPN. Seletores, mensagens de conclusão e comportamento dos novos fluxos precisam ser confirmados nesse ambiente.
