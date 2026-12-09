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

`dataInicializacao` só é uma entrada quando o teste deve executar o CMD de inicialização. Com o CMD desativado, pode ficar vazia: a data efetiva é capturada em `DT SIST` na interface. Mantenha as credenciais no arquivo de ambiente já existente ou nas variáveis `FUNCAO_USUARIO` e `FUNCAO_SENHA`.

Use os objetos `cotacao`, `proposta`, `inicializacao`, `baixas`, `preFechamento`, `fechamento`, `cargaBacen` e `relatorios` para variar os dados. As Actions recebem strings por parâmetro; não precisa mudar índices dos arrays nos arquivos Objects.

`backoffice.ativo` controla a opção usada nas telas de baixa, consulta, pré-fechamento e fechamento. `backoffice.moduloConsulta` controla o filtro da consulta de cobrança. Mantenha essas opções coerentes com `inicializacao.codigoBackoffice`; o exemplo usa Corporate Ativo / 009.

Os cenários de baixa são montados pelos arrays existentes em `BaixaDePropostaObjects`: a primeira parcela recebe o primeiro tipo, a segunda recebe o segundo e assim por diante. Com os arrays atuais, são quatro baixas na mesma proposta. Primeiro executa as quatro; somente depois consulta as quatro. `baixas: []` no JSON significa usar essas combinações, não desativar as baixas. Se precisar de um ajuste específico, cada posição da lista do JSON pode sobrescrever os dados daquela combinação; uma posição não altera as outras.

O valor calculado e a data efetiva da liquidação são lidos antes de confirmar cada baixa e guardados no contexto. Não é necessário saber antecipadamente `valorPagoEsperado`; quando informado, ele habilita uma comparação adicional, sem tratar a própria captura como prova da fórmula financeira. A consulta compara Movimento com a data capturada daquela baixa. Tipo usa `conter` com o trecho correspondente de `textTipoParcelaPorBaixa` em `ConsultaBaixaDeParcelaObjects`. Enquanto o trecho estiver como placeholder, o teste registra essa comparação como pendente, mantendo a leitura. Nos testes de consulta isolada, sem uma baixa capturada nesta execução, Movimento também fica pendente se não houver uma expectativa explicitamente fornecida. Para esperar campo vazio, use `""`.

`numeroProposta` é usado pelos testes isolados de baixa e consulta. No E2E com cadastro habilitado, o número vem do retorno do cadastro e substitui esse valor durante a execução. Não é gravado em arquivo nem compartilhado por variável global.

## Datas

- Inicialização: data capturada na interface do sistema selecionado, não uma referência fixa para todas as execuções.
- Liquidação: usa a inicialização capturada; a data efetiva lida no campo da baixa é registrada por parcela.
- Pré-fechamento: D−1 da inicialização capturada. Após processar, reabre a tela e guarda a última data efetivamente lida.
- Fechamento: recebe a data conferida do pré-fechamento. Sem executar o pré-fechamento nessa execução, utiliza D−1 da inicialização capturada. Depois reabre e guarda a última data efetivamente lida.
- Carga Bacen: recebe a última data conferida no fechamento. Em execução parcial, consulta o último fechamento na interface em vez de presumir que D−1 já tenha sido processado. Também registra as datas de última carga exibidas para cada código de sistema.
- Relatório 3040: último dia do mês da referência usada na carga; sem executar carga, usa o último fechamento capturado.
- Relatórios 3044/3050: a mesma referência capturada + 5 dias corridos, ajustando sábado/domingo para segunda-feira. Não soma cinco dias úteis e não inclui feriados. Uma data não é avançada novamente a partir do relatório anterior.

`Scripts/contextoFluxo.ts` guarda o estado por código de sistema e número de proposta. Cada proposta mantém sua data de inicialização e os registros individuais das baixas e consultas. Não há variável global nem persistência automática entre processos: os dados são propagados durante a execução. A execução atual trabalha com o sistema selecionado em `backoffice`; o contexto distingue sistemas e propostas sem misturar seus dados.

Se houver um JSON copiado da versão anterior, `cargaBacen.dataReferencia` e `relatorios.dataBase` não são mais usados como fonte de datas. O fluxo utiliza as capturas do contexto.

O último dia do mês do 3040 não significa que o sistema já esteja fechado nessa referência. O prazo do primeiro vencimento aceita o ajuste do sistema para um valor maior ou igual ao informado.

## O que ainda preencher

Os seletores conhecidos foram reaproveitados. As mensagens e seletores de conclusão ainda não fornecidos estão como `<PREENCHER_...>` nos Objects de Pré-Fechamento, Fechamento, Carga Bacen e Relatórios. As prévias avulsas não exigem configurações de conclusão do processamento.

Preencha os textos de sucesso correspondentes no JSON do fluxo. O teste confere status final, não apenas o envio de uma requisição. A carga Bacen separa o modal da requisição, seu Ok e a conclusão do processamento.

Vazio no seletor de iframe significa conteúdo na página atual. O indexador usa `#ctl00_Cph_pop1_frameAjuda`; Empresa e Produto dos relatórios usam `#framePopUp:visible`, por meio do helper `getScope`. Os seletores internos de pesquisa e tabela dos relatórios foram reaproveitados dos Objects; o HTML enviado mostra o iframe externo, sem seu documento interno.

No E2E, entradas necessárias e seletores de conclusão são conferidos antes de criar propostas ou baixar parcelas. Placeholders dessas configurações geram erro; dados que serão capturados não são exigidos antecipadamente. A comparação ainda desconhecida de Tipo é identificada como pendente, não como validação de negócio concluída. Para trabalhar por partes, desabilite etapas no objeto `executar` e deixe `executar.relatorios` como `[]` quando não for gerar relatórios.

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
npm run test:baixa-automatica
npm run test:consulta-baixa
npm run test:contabil
npm run test:pre-fechamento
npm run test:fechamento
npm run test:abertura-contabil
npm run test:carga-bacen
npm run test:3040
npm run test:3044
npm run test:3050
npm run test:relatorios
npm run test:e2e
```

Os comandos isolados de baixa/consulta usam uma proposta já existente. O de baixa está em prévia, sem confirmar; o de consulta apenas lê. `test:pre-fechamento` e `test:fechamento` estão em prévia: apenas leem as datas, sem preencher os campos, clicar em Confirmar ou aceitar alertas. Comparam as datas exibidas com `preFechamento.previa` e `fechamento.previa`, depois clicam em Voltar, reabrem pelo menu e comparam a última data com a captura anterior. Na ausência desses objetos no JSON local, usam os valores de prévia de `fluxo.example.json`: pré-fechamento com última data 26/11/2026 e data 30/11/2026; fechamento com ambas em 26/11/2026. A leitura também funciona com os campos bloqueados. Não exigem datas de outra execução ou seletores de sucesso. `test:contabil` executa as prévias de pré-fechamento, fechamento e abertura contábil. Passar nessa prévia valida a navegação e a leitura, sem atestar conclusão do processamento. O E2E conectado mantém os workflows completos de processamento. O download e a validação do conteúdo dos arquivos ainda não foram definidos no material.

`test:carga-bacen` é uma prévia: abre Processamento → Carga do Bacen → Processar, confere a referência de `cargaBacen.previa` (30/11/2026), seleciona Mensal e marca todos os sistemas exceto 800 (Antecipação de Recebíveis), sem confirmar.

`test:3040`, `test:3044` e `test:3050` preparam cada relatório sem confirmar. `test:relatorios` prepara os três em ordem, na mesma sessão, usando Voltar entre eles. As datas ficam no objeto `previa` de cada relatório, com fallback para o exemplo: 3040 em 30/11/2026; 3044 de 01/06/2026 a 30/11/2026; 3050 com início e fim em 30/11/2026. No 3044, a data inicial bloqueada é apenas conferida; se editável, é preenchida. Empresa e Produto são pesquisados nos modais e recebem os códigos `relatorios.empresa` (001) e `relatorios.produto` (009). A prévia mantém o produto selecionado; o campo legado `codigoProduto` (000) permanece apenas no fluxo completo. As prévias não consultam o último fechamento nem executam carga ou geração efetiva. Logs antigos exibidos na tela não são tratados como resultado dessa preparação.

`test:backoffice` prepara as parcelas 001, 002, 003 e 004, uma por tipo na ordem do array dos Objects. Usa `backoffice.previa` (operação 7828, liquidação 27/11/2026 no exemplo), código financeiro 001, recebimento 00001 e valor pago 40000 dos Objects. Após calcular cada parcela, confere a decomposição de parcela em pago + desconto + saldo, a soma dos componentes com a linha Total, o total pago com o valor informado e a variação com o saldo negativo. Retorna pelo botão `bbVoltar_txt` e prepara a próxima parcela, inclusive voltando após a quarta. Não confirma baixas nem consulta registros que não foram gravados. Essa conferência aritmética não atesta a fórmula financeira de juros/descontos. O E2E conectado mantém a execução efetiva e a consulta posterior das quatro baixas.

`test:consulta-baixa` consulta somente a parcela 001 / controle 01 da operação de `backoffice.consultaPrevia` (7830 no exemplo). A seleção da operação usa o texto exato do número, mesmo que a pesquisa também encontre números semelhantes, como 78302. Tipo e Movimento continuam sendo lidos das respectivas células, mas suas comparações estão bypassadas por `bypassarValidacaoTipoMovimento: true` em `ConsultaBaixaDeParcelasObjects.ts`. O bypass é registrado como anotação e também vale para as consultas chamadas no E2E; não pula a navegação, a leitura ou a seleção da parcela/controle. Depois de capturar os estados reais, preencha os valores esperados e mude o flag para `false`.

`test:abertura-contabil` abre Fechamento → Abertura Contábil e apenas lê a data do campo rotulado Abertura do dia, conforme o BDD-WCC-IFRS-003. Compara com `aberturaContabil.previa.data`, usando 26/11/2026 do exemplo quando não há configuração local. Não preenche a data, clica em Confirmar ou aceita alertas. O `AberturaContabilWorkflow.preparar` pode ser chamado depois que a consulta do fechamento voltar ao menu. O arquivo htmlToAnalyes 7.txt disponível ainda contém Consulta de Cobrança; o rótulo e a associação ao campo precisam ser confirmados no notebook com VPN. A execução efetiva da abertura e o novo pré-fechamento/fechamento continuam pendentes.

`npm test` executa os testes isolados, excluindo o E2E conectado para não repetir toda a cadeia junto com eles. `npm run test:e2e` executa apenas a cadeia conectada. Use um fluxo por vez ao depurar a massa.

## Cadeia E2E

`Tests/FluxoFuncoesE2E.Test.ts` faz login uma vez e chama `Workflows/FluxoCompletoFuncoesWorkflow.ts`:

1. Incluir cotação.
2. Inicializar o sistema por CMD, se habilitado.
3. Capturar a data de inicialização no Web Corporate Contábil IFRS e abrir o contexto do sistema.
4. Cadastrar, aprovar e consultar a proposta criada.
5. Executar as quatro baixas na mesma proposta, combinando os arrays de parcela e tipo; depois consultar as quatro com os dados capturados individualmente.
6. Consultar a baixa no Duplo Controle, se `executar.consultaBaixaAutomatica` estiver habilitado, sem aprovar.
7. Realizar e conferir pré-fechamento.
8. Realizar e conferir fechamento.
9. Enviar a carga Bacen e esperar a conclusão.
10. Gerar os relatórios selecionados, em ordem.

Os dados são passados por argumentos e retornos. Se uma etapa falhar, as seguintes não executam. As Actions de confirmação e aprovação alteram a massa do ambiente configurado.

A inicialização por CMD fica desativada no exemplo. Nesse caso, o sistema deve estar previamente inicializado; sua data real será capturada, sem exigir uma data antecipada no JSON. Para executar o comando, habilite `inicializacao.executar`, informe `dataInicializacao` como data solicitada e configure o diretório acessível pelo notebook e o executável. Depois do comando, a data é conferida e capturada na interface. Não acessa servidor remoto por conta própria. Executa o `.exe` sem shell, com `INICIA`, `CODBACK` e `DTINICIA`. Se `limparErroAnterior` estiver ativo, remove somente `FIERRO.txt` desse diretório; erro de execução ou um novo arquivo de erro interrompe a etapa.

## Pendências do roteiro

Baixa automática tem prévia sem confirmar e consulta dos filtros/lista no Duplo Controle. Seu processamento efetivo, análise/aprovação e comparação com status Integrado continuam TODO. A abertura contábil tem prévia de leitura da data; sua execução efetiva e a repetição de pré-fechamento/fechamento após a abertura continuam TODO. Estão registradas como `fixme` em `Tests/Pendencias.Test.ts` e como pendências no resultado do E2E. A cadeia atual não deve ser interpretada como cobertura efetiva dessas fases.

## Esperas e diagnóstico

`Scripts/timeouts.ts` mantém 3 minutos como limite de ações, navegação e validações. Esse limite não é um sleep. `slowMo: 1000` no Edge adiciona o atraso global das operações; os sleeps locais existentes foram preservados. Os testes com várias telas têm limite total maior, inclusive o E2E conectado.

Cada etapa mostra ações e validações no terminal. Se a próxima etapa não começou, confira a validação ao fim da etapa atual. Não há Allure nem relatório HTML; `test-results` é apenas a saída interna do Playwright.

A compilação e os testes locais com HTML simulado não substituem a execução real no notebook com VPN. Seletores, mensagens de conclusão e comportamento dos novos fluxos precisam ser confirmados nesse ambiente.

`test:baixa-automatica` prepara a baixa automática sem clicar em Confirmar ou aceitar alertas. Usa `baixaAutomatica.previa` do JSON local, com fallback para o exemplo: período 30/11/2026 a 30/11/2026, lançamento 27/11/2026, agência/código de origem 000019, histórico financeiro 316 e recebimento 00001. Pesquisa os três códigos dentro dos respectivos iframes e marca a parcela 002 da proposta 7816, selecionada no HTML enviado. A primeira linha do exemplo está desabilitada; a seleção usa proposta e parcela, sem depender da posição da linha. As validações ficam em `Tests/Validacoes/BaixaAutomaticaValidacoes.ts` e conferem os valores escolhidos e um único checkbox marcado. Os conteúdos internos dos iframes não vieram no HTML; os campos de pesquisa seguem os seletores padrão já usados no projeto. O processamento efetivo continua pendente.

## Ordem dos comandos conforme cases/fluxosFuncoes.md

Os arquivos em `Workflows` usam o número e o nome aproximado das seções do roteiro. Login, Home e ContextoSistema são preparação compartilhada. Os relatórios 15 a 17 compartilham `15-17-ObterRelatoriosWorkflow.ts`, com comando isolado para cada relatório. Os comandos antigos continuam disponíveis como atalhos.

| Seção | Comando npm run | Workflow |
| --- | --- | --- |
| 0 | `test:00-login` | `LoginWorkflow` |
| 1 | `test:01-inicializar-taxas` | `01-InicializarTaxasWorkflow` |
| 2 | `test:02-inicializacao-sistema` | `02-InicializacaoSistemaWorkflow` |
| 3 | `test:03-abertura-proposta` | `03-AberturaPropostaWorkflow` |
| 4 | `test:04-consultar-proposta` | `04-ConsultarPropostaWorkflow` |
| 5 | `test:05-dar-baixa-proposta` | `05-DarBaixaPropostaWorkflow` |
| 6 | `test:06-consultar-baixa-proposta` | `06-ConsultarBaixaPropostaWorkflow` |
| 7 | `test:07-dar-baixa-automatica` | `07-DarBaixaAutomaticaPropostaWorkflow` |
| 8 | `test:08-consultar-baixa-automatica` | `08-ConsultarBaixaAutomaticaWorkflow` |
| 9 | `test:09-realizar-pre-fechamento` | `09-RealizarPreFechamentoWorkflow` |
| 10 | `test:10-conferir-pre-fechamento` | `10-ConferirPreFechamentoWorkflow` |
| 11 | `test:11-realizar-fechamento` | `11-RealizarFechamentoWorkflow` |
| 12 | `test:12-conferir-fechamento` | `12-ConferirFechamentoWorkflow` |
| 13 | `test:13-abertura-contabil` | `13-AberturaContabilWorkflow` |
| 14 | `test:14-enviar-carga-bacen` | `14-EnviarCargaBacenWorkflow` |
| 15 | `test:15-obter-relatorio-3040` | `15-17-ObterRelatoriosWorkflow` |
| 16 | `test:16-obter-relatorio-3044` | `15-17-ObterRelatoriosWorkflow` |
| 17 | `test:17-obter-relatorio-3050` | `15-17-ObterRelatoriosWorkflow` |
| Conectado | `test:fluxo-completo` | `FluxoCompletoFuncoesWorkflow` |

`test:03-abertura-proposta` termina no cadastro/aprovação, sem executar a consulta. `test:04-consultar-proposta` consulta uma proposta existente usando `consultaProposta.numeroProposta` (7830 no exemplo). Os comandos 10 e 12 conferem somente a última data, a partir de `preFechamento.previa.ultimaData` e `fechamento.previa.ultimaData`. Os comandos 9 e 11 preservam a prévia com reabertura/conferência, sem confirmar o processamento. A numeração organiza a execução manual; cada comando isolado abre sua própria sessão, e não transmite variáveis para o próximo processo npm.

`test:08-consultar-baixa-automatica` usa `consultaBaixaAutomatica.previa`: inicialização diária 30/11/2026, filtro 27/11/2026 até 30/11/2026 e roteiro `13_1` (Baixa de Parcelas DC), conforme o HTML e o Markdown. Para consultar o outro roteiro existente no HTML, Baixa de Parcelas Automáticas, informe `14_1`. A inicialização diária só é preenchida/confirmada se essa tela aparecer; uma sessão já inicializada segue pelo menu Esteira. Marca os sete status de proposta, garante Fase 1 no destino, confirma apenas o filtro e clica Atualizar. Se a fase já estiver no destino, mantém a seleção. Não abre Análise nem clica Aprovar. O HTML enviado tem a lista vazia: passar valida os filtros e a navegação, sem comprovar uma baixa integrada.

`test:fluxo-completo` mantém a execução conectada existente e suas confirmações nas etapas já implementadas; não executa os comandos npm isolados em sequência. Reutiliza os workflows com argumentos e retornos, conservando proposta, sistema e datas no contexto da execução. A nova consulta, habilitada por `executar.consultaBaixaAutomatica`, recebe a última data efetiva de liquidação capturada, ou a data real de inicialização se não houver baixa, e monta o período de D-2 até D em dias corridos. Datas do mock isolado não substituem essa referência. O período e o texto da lista retornados ficam em `sistema.consultaBaixaAutomatica`; a associação com o número da proposta registra o contexto, sem afirmar que a lista filtrou aquele número. A geração/confirmação da baixa automática e a aprovação/status Integrado continuam pendentes: preparar a prévia do comando 7 não grava uma baixa para a consulta 8. Não foi alterado o limite entre prévia e processamento efetivo.
