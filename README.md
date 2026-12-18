# Banco Pine — Função Web

Automação web com Playwright, TypeScript e o Microsoft Edge instalado no notebook. Executa login, cotação, proposta, quatro tipos de baixa, consultas, contabilidade, Carga Bacen e relatórios. O acesso ao ambiente exige VPN e as permissões dos módulos. Não é necessário instalar Chromium.

Os BDDs e a rastreabilidade estão em [cases/fluxosFuncoes.md](cases/fluxosFuncoes.md). Os dados ficam em [Data/data.json](Data/data.json); o [guia de parâmetros](Data/README.md) explica as divisões, prioridades e como incrementar o projeto.

## Formas de execução

| Execução | Comando | Comportamento |
| --- | --- | --- |
| Isolada | `npm run test:NN-nome` | Abre uma sessão e usa a massa configurada para aquele teste. Não recebe dados de outro processo npm. |
| Isolada com confirmação | `npm run test:NN-nome -- --confirmar` | Nas etapas 01, 07, 09, 11, 13, 14 e 15–17, confirma efetivamente. Datas e períodos precisam estar liberados no sistema. Nas consultas 10/12, compara com a data solicitada para processamento. |
| E2E de prévia | `npm run test:fluxo-previa` | Preserva o E2E anterior: encadeia a proposta criada e usa as datas dos individuais. Pré-fechamento, fechamento, carga e relatórios não recebem o OK final. |
| E2E completo | `npm run test:fluxo-completo` | Encadeia os parâmetros e confirma os processamentos habilitados. Exige inicialização CMD concluída e datas/períodos alinhados. |

**Prévia também grava dados:** cadastro/aprovação da proposta e as quatro baixas manuais são confirmados tanto na prévia quanto no completo. Na versão atual, o OK final da cotação estava comentado; esse comportamento foi preservado na prévia, e o completo realiza a inclusão. O termo prévia se refere à cotação e aos processamentos finais que ficam sem envio. Consultas apenas leem; a consulta automática confirma o filtro e pode confirmar a inicialização diária do próprio Duplo Controle, se essa tela aparecer.

No completo, campos bloqueados precisam conter a data esperada. Uma diferença provoca falha antes da confirmação daquela etapa. Na prévia, campos bloqueados mantêm o valor exibido e a comparação com a configuração é registrada como ignorada; campos editáveis continuam sendo preenchidos e comparados. Isso permite validar navegação, filtros e seleções mesmo quando as datas dos sistemas estão desalinhadas.

## Preparar e rodar

1. Conectar a VPN e garantir acesso aos módulos no Edge.
2. Instalar as dependências com `npm ci` e configurar `Data/data.json`.
3. Conferir a seleção com `-- --list` antes de iniciar um processamento que altera o ambiente.
4. Executar uma modalidade por vez, sem concorrência sobre a mesma massa.

As credenciais de `login` podem ser sobrescritas por `FUNCAO_USUARIO` e `FUNCAO_SENHA`. A URL de login é montada com `baseURL` e `login.path`.

```powershell
npm run typecheck
npm run test:list

# E2E anterior, preservado como prévia
npm run test:fluxo-previa:report

# E2E com confirmações efetivas
npm run test:fluxo-completo:report

# Apenas abrir o último report salvo
npm run report
```

Os dois E2Es possuem scripts com e sem `:report`. O HTML é salvo em `playwright-report`; uma execução posterior pode substituí-lo. `npm run report` não executa testes. Para listar somente um E2E, use `npm run test:fluxo-previa -- --list` ou `npm run test:fluxo-completo -- --list`. Use dois hífens ao repassar argumentos pelo npm; um `-` isolado é bloqueado.

`npm test` executa os testes isolados e exclui os dois E2Es. Isso ainda pode criar propostas e baixas; para depurar, prefira o comando individual desejado. `test:ui` abre a UI; `test:sistema` consulta a inicialização na interface. `test:contabil` reúne 09, 11 e 13; `test:relatorios` reúne 3040, 3044 e 3050. Os dois grupos aceitam `-- --confirmar`; no grupo contábil isso inclui a abertura contábil de exceção.

## O que é testado e validado

A tabela descreve as verificações implementadas. Não significa que a execução completa tenha sido homologada no ambiente. Os expects ficam dentro da etapa correspondente no report.

| Nº | Fluxo / comando `npm run` | Validações implementadas | Prévia / completo e limites |
| --- | --- | --- | --- |
| 00 | Login — `test:00-login` | URL da home e usuário autenticado. | Preparação compartilhada pelos E2Es. |
| 01 | Cotação — `test:01-inicializar-taxas` | Pesquisa e seleção do indexador, campo e valor da taxa, alerta conhecido e retorno. | Prévia prepara sem OK final; completo e isolado com `--confirmar` incluem e validam o alerta/retorno. Validade da cotação ainda não é vinculada ao calendário do sistema. |
| 02 | Inicialização — `test:02-inicializacao-sistema` / `test:sistema` | Teste CMD local e leitura da data DT SIST; nos E2Es, data de calendário válida e backoffice selecionado. | CMD nunca é iniciado pelos E2Es; é pré-requisito externo do completo. |
| 03 | Proposta — `test:03-abertura-proposta` | Produto, cliente 51 no modal, valor, porte, cálculo, moeda, parcelas, prazo ajustado e taxa após postbacks; fluxo atualizado, número capturado, conta incluída com Alterar/Excluir; mensagem exata de operação integrada e fechamento da confirmação. | Cadastra e aprova nos dois modos. Data-base configurada na prévia; D−1 ou override no completo. Não audita a fórmula financeira. |
| 04 | Consulta — `test:04-consultar-proposta` | Filtro, número exato encontrado e situação **Integrado**. | No E2E usa a proposta recém-criada. |
| 05 | Baixas — `test:05-dar-baixa-proposta` | Quatro combinações parcela/tipo, operação, código financeiro, recebimento, liquidação, valor pago, soma de componentes, pago + desconto + saldo e variação. Alerta de agendamento e retorno. | Confirma as quatro nos dois modos. No segundo tipo, usa o Total calculado com encargos; nos demais, o valor configurado. Confere aritmética, não a regra financeira de juros. |
| 06 | Conferência de baixas — `test:06-consultar-baixa-proposta` | Operação exata, filtros, linha única de parcela/controle e leitura das células Tipo e Movimento. | Tipo/Movimento mantêm o bypass dos Objects. Prévia consulta 001 ou todas conforme flag; completo consulta todas as baixadas. |
| 07 | Baixa automática — `test:07-dar-baixa-automatica` | Datas, origem/agência no iframe, parcela exata marcada, histórico financeiro e local de recebimento. | Desativada por padrão no E2E. O envio opcional existe com `--confirmar`; efeito final e integração ainda não verificados na VPN. |
| 08 | Consulta automática — `test:08-consultar-baixa-automatica` | Inicialização diária quando apresentada, categoria, roteiro, período, sete status, Fase 1, filtro e atualização da lista. | Desativada por padrão. Não abre análise, não aprova e não comprova integração de uma baixa. |
| 09 | Pré-fechamento — `test:09-realizar-pre-fechamento` | Tela, datas de calendário e valores preparados. No completo exige a data exata antes de enviar. | Prévia sem OK; completo confirma e aceita os diálogos apresentados. Status final é opcional enquanto não mapeado. |
| 10 | Conferir pré — `test:10-conferir-pre-fechamento` | Última data na tela reaberta. | Prévia exige que permaneça igual à captura anterior; completo exige a data enviada na etapa 09. |
| 11 | Fechamento — `test:11-realizar-fechamento` | Tela, datas e valor esperado antes do envio. | Prévia sem OK; completo confirma. Recebe a data conferida do pré-fechamento. |
| 12 | Conferir fechamento — `test:12-conferir-fechamento` | Última data na tela reaberta. | Prévia exige preservação; completo exige a data enviada na etapa 11. |
| 13 | Abertura contábil — `test:13-abertura-contabil` | Caminho da tela e data de abertura. | Exceção desativada no E2E. Confirmação opcional disponível; efeito e ciclo de novo pré/fechamento ainda pendentes. |
| 14 | Carga Bacen — `test:14-enviar-carga-bacen` | Tela, referência, Mensal, códigos únicos e conjunto exato de sistemas marcados, excluindo 800; datas exibidas nos rótulos. | Prévia sem envio; completo confirma a carga. Datas de última carga são capturadas; sem status mapeado, não atesta conclusão. |
| 15 | 3040 — `test:15-obter-relatorio-3040` | Tela específica, referência, empresa e produto pesquisados, fechamento dos iframes e preservação dos dados. | Prévia sem gerar; completo confirma. Referência padrão é o último dia do mês da carga/fechamento. |
| 16 | 3044 — `test:16-obter-relatorio-3044` | Mesmas pesquisas e preservações; datas inicial/final e intervalo válido. | Completo confirma. Período precisa estar disponível; início/fim podem ser sobrescritos. |
| 17 | 3050 — `test:17-obter-relatorio-3050` | Tela, início/fim de referência, intervalo, empresa/produto e dados preservados. | Completo confirma. Conteúdo e download dos três relatórios ainda não são validados. |

Os comandos isolados usam os números e datas de `data.json`; uma execução não transmite variáveis para outro comando npm. Exemplo de pré-fechamento real isolado:

```powershell
npm run test:09-realizar-pre-fechamento -- --confirmar
npm run test:10-conferir-pre-fechamento -- --confirmar
npm run test:14-enviar-carga-bacen -- --confirmar
npm run test:16-obter-relatorio-3044 -- --confirmar
```

A confirmação isolada usa o override de `completo` quando preenchido; caso contrário, usa os dados daquela etapa em `previa`. Não calcula datas com base em outro processo npm. Nos comandos 10/12, `--confirmar` apenas troca a referência esperada para a data de processamento; não envia um novo processamento.

## Encadeamento do completo

A fixture realiza o login inicial. A execução mantém as etapas 01–17, com `Before Hooks`, ações e `Validar - ...` dentro de cada etapa, e `After Hooks` para stdout e anexos. Cada transição de módulo refaz o login na mesma guia. As baixas também começam uma sessão por parcela. O contexto permanece em memória e é registrado mesmo se uma etapa falhar.

| Parâmetro | Origem padrão no completo | Uso seguinte |
| --- | --- | --- |
| Inicialização / sistema | DT SIST e backoffice selecionado na etapa 02 | Referência das datas e associação à proposta. |
| Data-base | D−1 da inicialização | Cadastro e validação da proposta. |
| Número da operação | Capturado no cadastro | Consulta, quatro baixas e conferências. |
| Liquidação | Data da inicialização; leitura efetiva por parcela | Baixa e contexto da consulta. |
| Pré-fechamento | D−1 da inicialização | Envio 09 e conferência 10. |
| Fechamento | Último pré-fechamento conferido; sem 09, D−1 | Envio 11 e conferência 12. |
| Referência Bacen | Último fechamento conferido | Carga e períodos dos relatórios. Se 11 estiver desativado, consulta o fechamento existente. |
| Referência 3040 | Último dia do mês da referência da carga/fechamento | Geração mensal. |
| Período 3044/3050 | Início na referência da carga/fechamento; fim +5 dias corridos, ajustando sábado/domingo para segunda | Geração semanal configurada; feriados não são tratados. |

`completo` permite sobrescrever essas datas para alinhar a massa. Datas vazias nesse objeto significam usar a cadeia; não significam data vazia na tela. O 3044 não herda silenciosamente o início fixo antigo da prévia: configure `completo.relatorios.3044.dataInicial` se a regra do período exigir outro início. A regra dos relatórios deve ser revisada com o responsável funcional antes da rotina produtiva de homologação.

`executar` seleciona as etapas comuns dos dois E2Es. Baixa automática, consulta automática e abertura contábil seguem desativadas por padrão. Habilitar a baixa automática depois de baixar manualmente as mesmas quatro parcelas pode não deixar parcela elegível; essa extensão exige massa própria e o mapeamento dos vencimentos. Abertura contábil é exceção, não etapa diária obrigatória.

## Confirmações e evidências

Os envios finais aceitam dialogs nativos de JavaScript sem exigir mensagem fixa. Para modal HTML, usam `seletorOk` quando configurado; sem ele, procuram botão OK/Sim/Confirmar/Continuar em modal visível com role dialog, Bootstrap ou jQuery UI. Outro layout exige mapear o seletor exato. Não repetem o envio se o OK ou a conclusão falhar.

Seletores de status ainda vazios ou `<PREENCHER...>` não impedem o envio. O report marca **conclusão não verificada**. Quando seletor do status nos Objects e `textoSucesso` no JSON estiverem preenchidos, a comparação passa a ser obrigatória. Um status divergente falha; não é convertido em sucesso. Pré/fechamento possuem também a conferência da última data após novo login.

No HTML, consulte as etapas e os anexos `contexto-e2e`, `confirmacoes-do-envio`, `datas-contabeis`, `data-conferida`, `datas-preservadas`, `sistemas-conferidos` e `comandos-da-previa`. A situação de uma etapa concluída significa que suas ações/validações implementadas terminaram; sem evidência de status final, não comprova que um job assíncrono terminou. O report não confunde comando enviado com processamento concluído.

## Rotina diária e pré-requisito CMD

Para o completo, a inicialização do sistema via CMD precisa estar concluída no servidor, com a data correta para o sistema 009 e as permissões necessárias. Os E2Es não executam CMD, mesmo com `inicializacao.executar: true`. O teste 02 avulso usa execução local; ele não é uma conexão SSH ao servidor.

Essa etapa poderia ser integrada futuramente com uma biblioteca SSH, executando o comando remotamente e conferindo seu retorno antes da interface. Não foi implementada por depender de roles, credenciais e liberações de acesso ao servidor.

Recomenda-se uma **Action diária** em runner Windows com Edge, acesso à VPN/rede interna e conta autorizada. A rotina diária deve manter o calendário dos sistemas alinhado, inclusive definindo com a equipe como tratar fins de semana, feriados e dias sem execução. Rodar apenas em pushes ou semanalmente não mantém esse alinhamento. A automação atual não recupera automaticamente dias perdidos.

A agenda também precisa respeitar a periodicidade: carga e relatórios já enviados para um dia/semana/mês podem não aceitar reenvio. A rotina deve escolher as etapas elegíveis em `executar` e os períodos em `completo`, sem repetir a geração semanal/mensal diariamente. Essa decisão de elegibilidade ainda não é automática. Uma Action diária sozinha não elimina essa restrição. Em dia sem período disponível ou ambiente desalinhado, rode as consultas e a prévia adequada.

Não foi criada uma Action com horários/servidores presumidos. Na implantação, usar execução serial, `retries: 0`, histórico dos períodos enviados e armazenamento dos reports como artifacts. Reexecutar o completo após uma falha pode repetir gravações já realizadas; revisar o contexto parcial e desabilitar as etapas já processadas antes de continuar.

## Organização e extensão

| Pasta | Responsabilidade |
| --- | --- |
| `PageObjects/<área>/<página>` | Objects com seletores; Actions com funções básicas da tela. |
| `Workflows/01...17` | Ordem de ações de cada fluxo e retorno dos dados capturados. `preparar` mantém a prévia; `confirmar` realiza o envio onde implementado. |
| `Workflows/FluxoPreviaFuncoesWorkflow.ts` | Entrada explícita da prévia preservada. |
| `Workflows/FluxoCompletoFuncoesWorkflow.ts` | Entrada explícita do completo. |
| `Workflows/FluxoFuncoesWorkflow.ts` | Encadeamento compartilhado, mantendo a ordem e os parâmetros entre etapas. |
| `Tests/Validacoes` | Expects, comparações e grupos de validação de cada etapa. |
| `Scripts/dadosPreviaE2E.ts` / `dadosCompleto.ts` | Resolução dos dados de cada modalidade. |
| `Scripts/processamento.ts` | Confirmações de envio e status opcional, com evidências. |
| `Data/data.json` | Único arquivo de configuração de ambiente e massa. |

`TIMEOUT_BASE` fica em `Scripts/timeouts.ts`; o timeout é um limite de espera, não uma pausa entre ações. O valor atual foi mantido. O Playwright usa um worker e nenhuma repetição automática.
