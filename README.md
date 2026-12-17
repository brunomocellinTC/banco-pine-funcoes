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

`proposta.dataBase` define a data-base do cadastro isolado e do E2E (30/11/2026 no exemplo atual). A validação e o diagnóstico do E2E comparam a data capturada com esse mesmo valor configurado. Após aprovar, o teste confere a mensagem `Operação <número criado> integrada com sucesso.` na página de confirmação e clica em Fechar; não aguarda um alert de sucesso. A consulta exige situação `Integrado` antes de seguir para as baixas da mesma proposta.

`backoffice.ativo` controla a opção usada nas telas de baixa, consulta, pré-fechamento e fechamento. `backoffice.moduloConsulta` controla o filtro da consulta de cobrança. Mantenha essas opções coerentes com `inicializacao.codigoBackoffice`; o exemplo usa Corporate Ativo / 009.

Nas prévias de pré-fechamento, fechamento, Carga Bacen e relatórios, datas editáveis recebem o valor configurado. Campos de data bloqueados mantêm o valor da tela, mesmo diferente do JSON, e a execução segue. As datas efetivas são capturadas no resultado; diferenças no diagnóstico não impedem essas prévias. Nenhuma dessas etapas clica no Confirmar/OK final.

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
npm run test:00-login
npm run test:01-inicializar-taxas
npm run test:02-inicializacao-sistema
npm run test:sistema
npm run test:03-abertura-proposta
npm run test:04-consultar-proposta
npm run test:05-dar-baixa-proposta
npm run test:06-consultar-baixa-proposta
npm run test:07-dar-baixa-automatica
npm run test:08-consultar-baixa-automatica
npm run test:contabil
npm run test:09-realizar-pre-fechamento
npm run test:10-conferir-pre-fechamento
npm run test:11-realizar-fechamento
npm run test:12-conferir-fechamento
npm run test:13-abertura-contabil
npm run test:14-enviar-carga-bacen
npm run test:15-obter-relatorio-3040
npm run test:16-obter-relatorio-3044
npm run test:17-obter-relatorio-3050
npm run test:relatorios
npm run test:fluxo-completo
```

Os comandos isolados de baixa/consulta usam uma proposta já existente. O de baixa confirma os quatro agendamentos; o de consulta apenas lê. `test:09-realizar-pre-fechamento` e `test:11-realizar-fechamento` estão em prévia: preparam 13/12/2026 quando o campo é editável e apenas conferem quando bloqueado, sem clicar em Confirmar ou aceitar alertas. Comparam as datas exibidas com `preFechamento.previa` e `fechamento.previa`, depois clicam em Voltar, reabrem pelo menu e comparam a última data com a captura anterior. Na ausência desses objetos no JSON local, usam os valores de prévia de `fluxo.example.json`: data solicitada 13/12/2026 para pré-fechamento e fechamento. A última data efetiva é capturada na tela e deve permanecer igual na consulta, pois não houve confirmação. A leitura também funciona com os campos bloqueados. Não exigem datas de outra execução ou seletores de sucesso. `test:contabil` executa as prévias de pré-fechamento, fechamento e abertura contábil. Passar nessa prévia valida a navegação e a leitura, sem atestar conclusão do processamento. O E2E conectado mantém os workflows completos de processamento. O download e a validação do conteúdo dos arquivos ainda não foram definidos no material.

`test:14-enviar-carga-bacen` é uma prévia: abre Processamento → Carga do Bacen → Processar, preenche a referência de `cargaBacen.previa` (18/12/2026) se editável, ou confere o campo bloqueado, seleciona Mensal e marca todos os sistemas exceto 800 (Antecipação de Recebíveis), sem confirmar.

`test:15-obter-relatorio-3040`, `test:16-obter-relatorio-3044` e `test:17-obter-relatorio-3050` preparam cada relatório sem confirmar. `test:relatorios` prepara os três em ordem, na mesma sessão, usando Voltar entre eles. As datas ficam no objeto `previa` de cada relatório, com fallback para o exemplo: 3040 em 31/12/2026; 3044 de 01/06/2026 a 18/12/2026; 3050 com início e fim em 18/12/2026. No 3044, a data inicial bloqueada é apenas conferida; se editável, é preenchida. Empresa e Produto são pesquisados nos modais e recebem os códigos `relatorios.empresa` (001) e `relatorios.produto` (009). A prévia mantém o produto selecionado; o campo legado `codigoProduto` (000) permanece apenas no fluxo completo. As prévias não consultam o último fechamento nem executam carga ou geração efetiva. Logs antigos exibidos na tela não são tratados como resultado dessa preparação.

`test:05-dar-baixa-proposta` confirma as parcelas 001, 002, 003 e 004, uma por tipo na ordem do array dos Objects. Usa `backoffice.previa` (operação 7828, liquidação 30/11/2026 no exemplo), código financeiro 001 e recebimento 00001. Na Baixa com Desconto SEM Diferença, o valor pago é lido do Total da parcela na tela, incluindo os encargos exibidos. Nos tipos 1, 3 e 4, mantém o valor pago 40000 dos Objects. Após calcular cada parcela, confere a decomposição de parcela em pago + desconto + saldo, a soma dos componentes com a linha Total, o total pago com o valor informado e a variação com o saldo negativo. Clica em Confirmar, aceita o alerta `Agendamento de Baixa concluído com Sucesso!` e valida o retorno antes de marcar a baixa como confirmada. Refaz o login para a próxima parcela. Essa conferência aritmética não atesta a fórmula financeira de juros/descontos. O E2E também confirma os quatro agendamentos e preserva a consulta posterior configurada.

`test:06-consultar-baixa-proposta` consulta somente a parcela 001 / controle 01 da operação de `backoffice.consultaPrevia` (7830 no exemplo). A seleção da operação usa o texto exato do número, mesmo que a pesquisa também encontre números semelhantes, como 78302. Tipo e Movimento continuam sendo lidos das respectivas células, mas suas comparações estão bypassadas por `bypassarValidacaoTipoMovimento: true` em `ConsultaBaixaDeParcelasObjects.ts`. O bypass é registrado como anotação e também vale para as consultas chamadas no E2E; não pula a navegação, a leitura ou a seleção da parcela/controle. Depois de capturar os estados reais, preencha os valores esperados e mude o flag para `false`.

`test:13-abertura-contabil` abre Fechamento → Abertura Contábil e apenas lê a data do campo rotulado Abertura do dia, conforme o BDD-WCC-IFRS-003. Compara com `aberturaContabil.previa.data`, usando 26/11/2026 do exemplo quando não há configuração local. Não preenche a data, clica em Confirmar ou aceita alertas. O `AberturaContabilWorkflow.preparar` pode ser chamado depois que a consulta do fechamento voltar ao menu. O arquivo htmlToAnalyes 7.txt disponível ainda contém Consulta de Cobrança; o rótulo e a associação ao campo precisam ser confirmados no notebook com VPN. A execução efetiva da abertura e o novo pré-fechamento/fechamento continuam pendentes.

`npm test` executa os testes isolados, excluindo o E2E conectado para não repetir toda a cadeia junto com eles. `npm run test:fluxo-completo` executa apenas a cadeia conectada. Use um fluxo por vez ao depurar a massa.

Para executar somente o fluxo completo e gerar o relatório HTML:

```powershell
npm run test:fluxo-completo:report
npm run report
```

O relatório fica em `playwright-report`. Abra o teste e o anexo `contexto-e2e` para consultar parâmetros, datas, divergências e pendências. `npm run report` apenas abre o relatório já salvo, sem executar testes. Para conferir a seleção sem executar ações no sistema, use `npm run test:fluxo-completo:report -- --list`: deve listar somente um teste. Ao repassar opções pelo npm, use `--` com dois hífens; um `-` isolado é bloqueado, pois pode selecionar todos os arquivos de teste.

O E2E organiza o relatório em `Before Hooks` (login e contexto), etapas `01` a `17` e `After Hooks` (stdout, anexo e pendências). Cada etapa contém sua navegação, ações e grupos `Validar - ...`, com os respectivos expects como filhos. Os novos logins continuam dentro da preparação de cada fluxo. Etapas desativadas aparecem como ignoradas, sem executar suas ações; a inicialização por CMD é ignorada dentro da etapa 02, que apenas captura a inicialização na interface. O `afterEach` registra também o contexto parcial quando uma etapa falha.

Os scripts numerados são os comandos individuais oficiais. Os aliases antigos duplicados foram removidos; permanecem os comandos conjuntos `test:contabil`, `test:relatorios` e `test:fluxo-completo`, além dos utilitários de listagem, UI, relatório e TypeScript.

As validações de prévia conferem também a preservação das datas e da empresa após os modais dos relatórios, o fechamento desses modais, a seleção exata dos sistemas da Carga Bacen e as datas exibidas nos rótulos. O backoffice é conferido na tela principal; nos formulários contábeis, essa comparação só é executada se o seletor também estiver presente. Datas podem ser lidas de campos ou textos. Comandos ausentes, ocultos ou desabilitados têm sua disponibilidade registrada como pendente na prévia, sem clicar nem aguardar que apareçam; as Actions continuam exigindo os controles efetivamente usados na navegação. As pesquisas de empresa/produto são exigidas ao abrir cada modal, sem antecipar a disponibilidade do produto antes da seleção de empresa. Datas editáveis continuam sendo comparadas com a configuração; datas bloqueadas são lidas e têm a comparação com o JSON marcada como ignorada. Datas preenchidas precisam existir no calendário. Os anexos `data-conferida`, `datas-preservadas`, `datas-contabeis`, `sistemas-conferidos` e `comandos-da-previa` ficam junto das respectivas validações. O processamento e a geração efetiva aparecem como não verificados quando a etapa é uma prévia sem envio.

Na proposta, as condições e a taxa são conferidas novamente ao voltar do fluxo de parcelas. Na baixa, operação, código financeiro, tipo, parcela, liquidação, recebimento e valor pago são conferidos após os postbacks e o cálculo. A consulta exige uma única linha de parcela/controle e mantém o bypass do conteúdo de Tipo/Movimento. Essas conferências não acrescentam cliques, envios ou mudanças na ordem dos workflows.

## Cadeia E2E

`npm run test:fluxo-completo` executa uma única run com login na fixture `portal`. `FluxoCompletoFuncoesWorkflow.executar` encadeia os workflows existentes com o comportamento dos individuais:

A fixture faz o login inicial. Entre os fluxos seguintes, o E2E abre o login novamente, autentica e entra no próximo módulo pelo link real da home. Isso também acontece entre cada parcela de baixa e entre preparar e conferir os fechamentos. Os parâmetros capturados continuam em memória no contexto da mesma run. Os links e o formulário WebForms usam `target="_self"` durante o clique, sem forçar nova guia; o workflow aguarda o menu específico do módulo. Os targets anteriores são restaurados quando os elementos continuam presentes.

1. Usar o login inicial da fixture para incluir a taxa com os dados atuais e aceitar o alerta; o próximo fluxo começa com novo login.
2. Ignorar a inicialização por CMD, mesmo se `inicializacao.executar` estiver `true`, e ler na interface o sistema já inicializado.
3. Cadastrar/aprovar a proposta e capturar o número, produto, tipo de cálculo e indexador/moeda selecionados.
4. Consultar a proposta usando o número gerado.
5. Calcular e confirmar os quatro tipos de baixa nas parcelas 001 a 004 da mesma proposta, usando a mesma data de liquidação (30/11/2026 no exemplo). Cada parcela começa com novo login; cada confirmação é registrada após validar o alerta de sucesso.
6. Consultar a parcela 001 / controle 01 da mesma proposta, mantendo o bypass de Tipo/Movimento do individual. `e2e.consultarTodasParcelas: true` amplia a consulta para as quatro.
7. Pular a baixa automática enquanto estiver desativada em `e2e.baixaAutomatica`.
8. Pular a consulta automática enquanto estiver desativada em `executar.consultaBaixaAutomatica`.
9. Abrir pré-fechamento, capturar as datas e fazer novo login para conferir a última data efetiva, sem confirmar processamento.
10. Fazer o mesmo para fechamento em 13/12/2026 e seguir direto para a carga; a abertura contábil está desativada neste roteiro.
11. Preparar a Carga Bacen mensal e os relatórios 3040, 3044 e 3050 com as mesmas datas, empresa 001 e produto 009 dos individuais, sem confirmar.

Produto, cálculo, indexador/moeda, datas, códigos e combinações de baixa continuam vindo dos mesmos JSONs e Objects dos individuais. Os fallbacks são resolvidos por `Scripts/dadosPreviaE2E.ts`. O número da proposta gerada substitui os números fixos 7828, 7830 e 7816 nos workflows seguintes. Se o cadastro for desabilitado para depuração, configure `numeroProposta` com uma operação existente. Se a proposta recém-criada não aparecer na janela de vencimentos mantida do individual, a baixa automática falha nessa etapa; isso identifica a captura/ajuste que falta, sem selecionar outra proposta para fazer a run passar.

Os controles existentes em `executar` continuam selecionando as etapas. `e2e.baixaAutomatica`, `executar.consultaBaixaAutomatica` e `e2e.aberturaContabil` estão `false` no exemplo atual. As etapas 07, 08 e 13 são registradas como ignoradas; os demais fluxos continuam em sequência. Não executa CMD nessa run nem exige diretório do executável, datas solicitadas para CMD ou seletores/textos de conclusão dos processamentos ainda não mapeados. Cotação, cadastro/aprovação e baixas manuais confirmam suas gravações; os demais fluxos mantêm a prévia.

### Parâmetros usados, capturados e ainda pendentes

Ao final, o terminal mostra uma tabela com etapa, parâmetro, valor usado, referência capturada e situação (`alinhado`, `divergente` ou `pendente`). O anexo JSON `contexto-e2e`, na saída interna do Playwright, contém entradas e saídas de cada etapa e a origem de cada referência, inclusive quando uma etapa falha. Não inclui credenciais nem objetos Page. Divergências de alinhamento são diagnósticas nesta run; as validações reais de cada tela continuam falhando normalmente e interrompem as etapas seguintes.

| Parâmetro | Valor atual / origem | Próximo uso ou captura necessária |
| --- | --- | --- |
| Número da operação | Capturado no cadastro da proposta | Já passado às consultas, às baixas manuais confirmadas e à prévia automática; não usa outra proposta como fallback |
| Produto, tipo de cálculo, index/moeda | 50, 51 e 01 - PREF; também lidos das opções selecionadas | Guardados no contexto da proposta |
| Data de inicialização | Header do sistema selecionado | Comparada com liquidação, inicialização diária do Duplo Controle e D-1 do pré-fechamento |
| Data de liquidação | 30/11/2026 do individual, igual nas quatro parcelas; capturada separadamente após cada cálculo | Referência para comparar Movimento; confirmação registra o agendamento aceito pelo sistema |
| Tipo / Movimento | Leitura na consulta da parcela 001 / controle 01 | Capturar estados reais por tipo de baixa antes de retirar o bypass |
| Vencimento inicial / final | 30/11/2026 do individual | Falta capturar os vencimentos efetivos das parcelas da nova proposta; não calcular só pelo prazo digitado |
| Lançamento da baixa automática | 27/11/2026 do individual | Comparado com a liquidação capturada; as datas/código histórico selecionados são lidos ao final da prévia |
| Inicialização diária / filtro do Duplo Controle | 30/11/2026 e período 27/11/2026 a 30/11/2026 | Comparados com inicialização e datas da prévia automática; período mantido para diagnóstico |
| Pré-fechamento / última data | Data solicitada 13/12/2026 / última data capturada | A consulta deve manter a última data anterior, sem confirmação de processamento |
| Fechamento / última data | Data solicitada 13/12/2026 / última data capturada | A consulta deve manter a última data anterior, sem confirmação de processamento |
| Referência da carga | 18/12/2026, sexta-feira desta semana | Preparação e conferência dos campos, sem enviar carga |
| Relatórios 3040, 3044 e 3050 | 3040 em 31/12/2026; 3044 de 01/06 a 18/12/2026; 3050 de 18/12 a 18/12/2026 | 3040 compara com o fim do mês da carga; 3044/3050 com a referência da carga. Sem confirmar geração |
| Validade da cotação | Ainda sem captura | Necessária para conferir cobertura da data de inicialização |

A cadeia antiga de processamento permanece no método `executarProcessamento`, sem comando npm próprio. `test:fluxo-completo` chama somente `executar`, descrito acima.

## Pendências do roteiro

Baixa automática tem prévia sem confirmar e consulta dos filtros/lista no Duplo Controle. Seu processamento efetivo, análise/aprovação e comparação com status Integrado continuam TODO. A abertura contábil tem prévia de leitura da data; sua execução efetiva e a repetição de pré-fechamento/fechamento após a abertura continuam TODO. Estão registradas como `fixme` em `Tests/Pendencias.Test.ts` e como pendências no resultado do E2E. A cadeia atual não deve ser interpretada como cobertura efetiva dessas fases.

## Esperas e diagnóstico

`Scripts/timeouts.ts` define o limite de ações, navegação e validações. O valor atual desse arquivo foi preservado. Esse limite não é um sleep. `slowMo: 1000` no Edge adiciona o atraso global das operações; os sleeps locais existentes foram preservados. Os testes com várias telas têm limite total maior, inclusive o E2E conectado.

Cada etapa mostra ações e validações no terminal. Se a próxima etapa não começou, confira a validação ao fim da etapa atual. Não há Allure nem relatório HTML; `test-results` é apenas a saída interna do Playwright.

A compilação e os testes locais com HTML simulado não substituem a execução real no notebook com VPN. Seletores, mensagens de conclusão e comportamento dos novos fluxos precisam ser confirmados nesse ambiente.

`test:07-dar-baixa-automatica` prepara a baixa automática sem clicar em Confirmar ou aceitar alertas. Usa `baixaAutomatica.previa` do JSON local, com fallback para o exemplo: período 30/11/2026 a 30/11/2026, lançamento 27/11/2026, agência/código de origem 000019, histórico financeiro 316 e recebimento 00001. Pesquisa os três códigos dentro dos respectivos iframes e marca a parcela 002 da proposta 7816, selecionada no HTML enviado. A primeira linha do exemplo está desabilitada; a seleção usa proposta e parcela, sem depender da posição da linha. As validações ficam em `Tests/Validacoes/BaixaAutomaticaValidacoes.ts` e conferem os valores escolhidos e um único checkbox marcado. Os conteúdos internos dos iframes não vieram no HTML; os campos de pesquisa seguem os seletores padrão já usados no projeto. O processamento efetivo continua pendente.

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
