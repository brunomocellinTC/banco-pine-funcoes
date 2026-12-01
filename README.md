# Banco Pine — Função Web

Playwright com TypeScript e Microsoft Edge instalado no notebook. Não é necessário instalar Chromium pelo Playwright.

## Organização

Cada página tem sua pasta, com seletores em Objects e ações básicas em Actions:

```text
PageObjects/
  Login/
    LoginObjects.ts
    LoginActions.ts
  Home/
    HomeObjects.ts
    HomeActions.ts
  Proposta/
    PropostaObjects.ts
    PropostaActions.ts
Workflows/
Tests/
  Login.Test.ts
Data/
  homologacao.example.json
Scripts/
  environment.ts
  run-env.mjs
```

`LoginObjects.ts` contém os seletores em branco para preencher. `LoginActions.ts` tem apenas ações básicas: abrir login, preencher usuário, preencher senha e clicar em OK. O teste chama essas ações e mantém as validações com `expect` dentro de `Tests/Login.Test.ts`.

Os seletores de home já existentes foram mantidos em `HomeObjects.ts`. `HomeActions.ts`, os arquivos de Proposta e `Workflows` estão vazios para implementação futura. Workflows contém somente `.gitkeep` para preservar a pasta no Git. Os documentos de referência permanecem em `cases`.

## URL e dados

A URL de login configurada é:

`http://w19pnhhfcatc01.pine.com.br/login/AC.UI.LOGIN.aspx`

No JSON, ela é composta por:

```json
{
  "baseURL": "http://w19pnhhfcatc01.pine.com.br",
  "login": {
    "path": "/login/AC.UI.LOGIN.aspx",
    "usuario": "",
    "senha": ""
  },
  "home": {
    "path": "/FI.AC.GUI.FIMENU.aspx",
    "dropdown2": ""
  }
}
```

Copie `Data/homologacao.example.json` para `Data/homologacao.json` e preencha `login.usuario` e `login.senha`. O arquivo local tem prioridade e é ignorado no Git. As variáveis `FUNCAO_USUARIO` e `FUNCAO_SENHA` também podem fornecer as credenciais.

Mantenha um objeto por tela: `data.login.usuario`, `data.login.path`, `data.home.path` etc. `baseURL` é compartilhado pelo ambiente. `home.dropdown2` é um placeholder para o valor que será escolhido no campo; seu seletor pertence a `HomeObjects.ts`. Ao adicionar telas ou campos, atualize também o tipo `EnvironmentData` em `Scripts/environment.ts`.

Para outro ambiente, crie `Data/<ambiente>.json` (ou `<ambiente>.example.json`) com a mesma estrutura e execute `node Scripts/run-env.mjs <ambiente> --project=edge`. Por exemplo, `node Scripts/run-env.mjs desenvolvimento --project=edge`. Os comandos npm continuam usando homologação por padrão.

## Executar

Na raiz deste projeto:

```powershell
npm ci
npm run typecheck
npm run test:list
npm run test:login
```

Preencha antes os três seletores em `PageObjects/Login/LoginObjects.ts`. Enquanto faltarem seletores ou credenciais, o único teste de login fica ignorado. Depois de preenchidos, ele abre o Edge instalado (`channel: 'msedge'`) com janela visível e executa as ações e validações.

`npm test` e `npm run test:edge` executam os testes de login e proposta. Não há Allure, relatório HTML ou comandos de relatórios; o resultado aparece no terminal. O Playwright pode criar `test-results/.last-run.json` como controle interno da execução; esse arquivo é ignorado no Git.

## Proposta até Análise de Crédito

```powershell
npm run test:proposta
```

`Workflows/PropostaWorkflow.ts` faz login e percorre o cadastro. `Tests/Proposta.Test.ts` define as validações dos 18 pontos: acesso ao módulo, produto, cliente, valor informado, condições, fluxo de parcelas, número da operação, recebimento, eventos, conta incluída e chegada à análise. Cada ponto aparece como uma etapa no terminal; uma falha interrompe a sequência naquele ponto. As validações são de navegação e preenchimento, sem certificar fórmulas financeiras ou aprovação da proposta.

O último passo verifica que Aprovar está visível e habilitado. O workflow não chama a ação de aprovar nem a de aceitar seu alerta. O cadastro até esse ponto é executado no ambiente configurado, portanto a execução pode deixar uma proposta cadastrada sem aprovação.

O fluxo usa os dados já definidos em `PropostaObjects`. O marcador `D+5` não é enviado como uma data literal: o workflow mantém o primeiro vencimento calculado pelo sistema após o prazo informado e verifica seu preenchimento. Os dados de liberação que ainda não têm ação própria precisam estar disponíveis/preenchidos pelo sistema. Se alguma condição obrigatória impedir o avanço, a etapa correspondente falhará. Se o ambiente retornar à home após confirmar a liberação, em vez de abrir a análise, a validação final também falhará; o teste não substitui essa verificação por uma aprovação.

O módulo pode abrir na mesma aba ou em nova janela. Essa abertura é tratada pelo workflow. Os nomes existentes das classes e dos métodos foram mantidos; a classe exportada em `PropostaActions.ts` continua com seu nome atual e é importada com alias no workflow.

O timeout base está em `Scripts/timeouts.ts`: 3 minutos para teste comum, ações, navegação, asserções e espera de alert. O E2E de proposta usa `test.slow()`, permitindo até 9 minutos no total, porque passa por várias telas. Não há pausas fixas entre as ações.

A sequência e a parada sem aprovação foram verificadas localmente no Edge com telas simuladas, tanto na mesma aba quanto em nova janela. A disponibilidade das telas, dados e seletores no ambiente real precisa ser confirmada executando o comando no notebook conectado à VPN.
