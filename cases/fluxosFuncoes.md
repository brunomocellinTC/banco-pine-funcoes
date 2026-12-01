# Fluxos E2E no Sistema "Funções" (Legado)

Certos comandos devem ser executados via CMD na Máquina Virutal, outros podem ser executados em Tela diretamente no site.

---

Pré Condições

Conectar na VPN - SSL - BANCO PINE JK - SSO
Ter acesso ao "Sistema Funções" com permissões vastas
Playwright instalado

## Como ler a relação com os BDDs

Revisão em 30/11/2026. Foram considerados somente os arquivos `01-cenarios-bdd.md` de `cmd/inicializacao-01` e de todas as 11 funcionalidades em `interface`. Os outros arquivos de CMD estão fora deste levantamento. Os BDDs originais foram preservados. A associação é por contexto, não equivalência exata entre cada passo e cada cenário.

Cada item liga ao BDD de origem. As seções 1–14 seguem a ordem original; a 0 reúne login/home e a 15 acomoda abertura contábil. Relacionado não significa implementado, executado ou integralmente coberto pelo roteiro. Os passos originais foram mantidos; as leituras de cobertura destacam complementos, divergências e pendências para revisão.

## Índice

- 🖥️ [0. Login e home (pré-condição transversal)](#secao-0)
- 🖥️ [1. Inicializar Taxas](#secao-1)
- 📟 [2. Inicialização do Sistema](#secao-2)
- 🖥️ [3. Abertura de Proposta](#secao-3)
- 🖥️ [4. Consultar Proposta](#secao-4)
- 🖥️ [5. Dar Baixa em Proposta](#secao-5)
- 🖥️ [5. Dar Baixa Automatica em Proposta](#secao-5)

- 🖥️ [6. Consultar Baixa de uma Proposta](#secao-6)
- 🖥️ [7. Realizar Pré-Fechamento](#secao-7)
- 🖥️ [8. Conferir Pré-Fechamento](#secao-8)
- 🖥️ [9. Realizar Fechamento](#secao-9)
- 🖥️ [10. Conferir Fechamento](#secao-10)
- 🖥️ [11. Enviar Carga Bacen](#secao-11)
- 🖥️ [12. Obter Relatório 3040](#secao-12)
- 🖥️ [13. Obter Relatório 3044](#secao-13)
- 🖥️ [14. Obter Relatório 3050](#secao-14)
- 🖥️ [15. Abertura contábil (complemento do módulo IFRS)](#secao-15)
- [Resumo de cobertura e lacunas](#resumo-cobertura)

📟 Terminal
🖥️ Web
👆 Click
📝 Form/Escrever
👀 Conferir
⚠️ Info
🚀 Abrir
⬇️ Dropdown
🌐 Página/Diretório
📦 Modal

### [↩️ Voltar](#índice)

---


📟 Terminal
🖥️ Web
👆 Click
📝 Form/Escrever
👀 Conferir
⚠️ Info
🚀 Abrir
⬇️ Dropdown
🌐 Página/Diretório
📦 Modal

---
<a id="secao-0"></a>

## 0. Login e home (pré-condição transversal)

**Rastreabilidade BDD — seção 0 (5 BDDs relacionados).** Complemento: sem seção própria no roteiro original.

- [BDD-001 — Acessar a home pelo botão de login](interface/login-home-01/01-cenarios-bdd.md#bdd-001--acessar-a-home-pelo-botão-de-login)
- [BDD-002 — Mover o foco da senha para o botão de login](interface/login-home-01/01-cenarios-bdd.md#bdd-002--mover-o-foco-da-senha-para-o-botão-de-login)
- [BDD-003 — Acessar a home com Enter no botão de login](interface/login-home-01/01-cenarios-bdd.md#bdd-003--acessar-a-home-com-enter-no-botão-de-login)
- [BDD-004 — Exibir a senha preenchida com caracteres mascarados](interface/login-home-01/01-cenarios-bdd.md#bdd-004--exibir-a-senha-preenchida-com-caracteres-mascarados)
- [BDD-005 — Exibir os 11 módulos na home](interface/login-home-01/01-cenarios-bdd.md#bdd-005--exibir-os-11-módulos-na-home)

**Leitura da cobertura:** Login prepara os fluxos. Um beforeEach que apenas autentica não cobre automaticamente foco por Enter/Tab, acionamento por teclado, máscara da senha e os 11 módulos. Esses comportamentos precisam de verificações próprias; a lista de módulos exige perfil equivalente ao SUPERVISOR.

O acesso web antecede as rotinas de interface. Autenticar no hook é preparação; as variações de login/home continuam casos de verificação próprios.

---

<a id="secao-1"></a>

## 🖥️ Inicializar Taxas

**Rastreabilidade BDD — seção 1 (11 BDDs relacionados).** Contexto principal coberto; alternativas ampliam o roteiro.

- [BDD-COT-001 — Acessar Tabelas Corporativas pela home](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-001--acessar-tabelas-corporativas-pela-home)
- [BDD-COT-002 — Selecionar Tabelas WEB no BackOffice](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-002--selecionar-tabelas-web-no-backoffice)
- [BDD-COT-003 — Acessar a inclusão de cotações pelo menu Operacional](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-003--acessar-a-inclusão-de-cotações-pelo-menu-operacional)
- [BDD-COT-004 — Acessar o cadastro de um indexador existente](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-004--acessar-o-cadastro-de-um-indexador-existente)
- [BDD-COT-005 — Manter os campos informativos do cadastro sem edição](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-005--manter-os-campos-informativos-do-cadastro-sem-edição)
- [BDD-COT-006 — Incluir a cotação do indexador com sucesso](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-006--incluir-a-cotação-do-indexador-com-sucesso)
- [BDD-COT-007 — Limpar o código do indexador com Cancelar](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-007--limpar-o-código-do-indexador-com-cancelar)
- [BDD-COT-008 — Limpar os dados editados no cadastro com Cancelar](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-008--limpar-os-dados-editados-no-cadastro-com-cancelar)
- [BDD-COT-009 — Voltar do cadastro para a seleção sem salvar](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-009--voltar-do-cadastro-para-a-seleção-sem-salvar)
- [BDD-COT-010 — Voltar da seleção de indexador para a tela anterior](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-010--voltar-da-seleção-de-indexador-para-a-tela-anterior)
- [BDD-COT-011 — Informar um código de indexador inexistente](interface/inclusao-cotacoes-01/01-cenarios-bdd.md#bdd-cot-011--informar-um-código-de-indexador-inexistente)

**Leitura da cobertura:** 001–004 e 006 sustentam acesso, seleção e inclusão. 005 e 007–011 acrescentam campos sem edição, Cancelar, Voltar sem salvar e código inexistente. O BDD 006 inclui selecionar Tipo, ausente nos passos originais. Os casos não fixam o indexador 11, a origem externa da taxa nem avanço de um dia a cada inclusão; não comprovam repetir até hoje ou reaproveitar cotação futura. A ausência de gravação ao Voltar exige consulta de estado preparada.


🌐 Home > 👆 Tabelas Corporativas
⬇️ Backoffice > 👆 Tabelas Web
⬇️ Operacional > 👆 Cotações > 👆 Incluir
🌐 Inclusão de Cotações:

- Cód. Indexador = 📝 11 (Nome Indexador = US$-V) > 👆 Confirmar

🌐 Cadastro de Cotações:

- 👀 Dt.Validade
- Taxa/Índice = 📝 [CotaçãoAtualDolarBacen] > 👆 Confirmar

⚠️ Inclusão realizada com sucesso! > 👆 Ok

Refazer até Conferir novamente:

- 👀 Dt.Validade [AgoraDataAtual]

> ⚠️ *Não necessarimente precisa ser cadastrada sempre. Se houver uma cadastrada para uma data futura, a mesma pode ser usada até a data descrita.*

### [↩️ Voltar](#índice)
---

<a id="secao-2"></a>

# 📟 Inicialização do Sistema

**Rastreabilidade BDD — seção 2 (2 BDDs relacionados).** Inicialização coberta para cinco produtos; há diferença de escopo.

- [BDD-CMD-INI-001 — Inicializar o produto para o dia de movimentações](cmd/inicializacao-01/01-cenarios-bdd.md#bdd-cmd-ini-001--inicializar-o-produto-para-o-dia-de-movimentações)
- [BDD-CMD-INI-002 — Conferir o contexto após erro de data maior ou igual à data do sistema](cmd/inicializacao-01/01-cenarios-bdd.md#bdd-cmd-ini-002--conferir-o-contexto-após-erro-de-data-maior-ou-igual-à-data-do-sistema)

**Leitura da cobertura:** 001 cobre inicializar e liberar o uso funcional; 002 acrescenta diagnóstico de erro de data/contexto, considerado aqui no contexto da inicialização. Cada BDD tem cinco produtos: 009, 015, 016, 017 e 018. O roteiro lista também 038, expressamente excluído dos BDDs. Conexão remota, limpeza de FIERRO.TXT e tentativa de inicializar sem cotação não têm cenário próprio neste arquivo. O BDD prevê preservar logs, sem assumir DEL obrigatório. Pré-fechamento, fechamento e carga por CMD ficam fora deste levantamento.


Deve-se logar na máquina virtual **w19pnhhfcatc01**, com usuário e senha iguais de acesso ao Note do Banco Pine

Deve ser Dia Útil 

Os **IDs** dos Sistemas são os seguintes:
|    ID    | Nome CMD                            | Nome Web              |
|----------|-------------------------------------|---------------------- |
|**009**	 | ATIVOS	 	 	 	 	 	                   | Corporate Ativo       |
|**015**	 | ATIVOS REPASSES BNDES	 	 	 	 	 	   | Repasse BNDES Ativo   |
| **016**	 | PASSIVOS BNDES REPASSES	 	 	 	 	 	 | Repasse BNDES Passivo |
| **017**	 | RES.2770 Ativo	 	 	 	 	 	           | Repasse ME Ativo      |
| **018**	 | RES.2770 Passivo	 	 	 	 	 	         | Repasse ME Passivo   |
| **038** | FUNCAFE ATIVO  | Funcafé Ativo         |

🚀 Conexão de Área de Trabalho Remota:

- Computador =  **w19pnhhfcatc01**
- user =  **userBancoPine**
- pass =  **passBancoPine**

🌐 D:\Sistemas\Funcao\LinhasDeComando\FI.Atacado.CMD
🚀 CMD
```bash
DEL FIERRO.TXT
FI.Atacado.CMD.exe INICIA CODBACK=IDs DTINICIA=DD/MM/YYY
```

**DEL FIERRO.TXT = Delete File Error txt**
Deleta arquivo prévio de erro anterior para permitir inicio correto do fluxo. O arquivo exisitindo impede o inicio.

**FI.Atacado.CMD.exe INICIA CODBACK=IDs DTINICIA=DD/MM/YYY**
É o executável que inicia o "Sistema", escolhido via ID e com a data em DTINICIA.

> ⚠️ *Inicialização do Sistema não avança sem ter uma "Taxa Iniciada"*
### [↩️ Voltar](#índice)

---

<a id="secao-3"></a>

# 🖥️ Abertura de Proposta 

**Rastreabilidade BDD — seção 3 (16 BDDs relacionados).** Cadastro coberto por contexto; aprovação/integração não cobertas.

- [BDD-PROP-001 — Acessar o cadastro de proposta](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-001--acessar-o-cadastro-de-proposta)
- [BDD-PROP-002 — Selecionar o produto para o cadastro](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-002--selecionar-o-produto-para-o-cadastro)
- [BDD-PROP-003 — Pesquisar clientes pelo código](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-003--pesquisar-clientes-pelo-código)
- [BDD-PROP-004 — Selecionar o cliente da proposta](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-004--selecionar-o-cliente-da-proposta)
- [BDD-PROP-005 — Confirmar dados básicos sem avalista](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-005--confirmar-dados-básicos-sem-avalista)
- [BDD-PROP-006 — Selecionar o cálculo e editar os dados da operação](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-006--selecionar-o-cálculo-e-editar-os-dados-da-operação)
- [BDD-PROP-007 — Recalcular o vencimento final](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-007--recalcular-o-vencimento-final)
- [BDD-PROP-008 — Selecionar indexador ou moeda e abrir o fluxo de parcelas](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-008--selecionar-indexador-ou-moeda-e-abrir-o-fluxo-de-parcelas)
- [BDD-PROP-009 — Validar o fluxo de parcelas](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-009--validar-o-fluxo-de-parcelas)
- [BDD-PROP-010 — Retornar às condições com o fluxo validado](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-010--retornar-às-condições-com-o-fluxo-validado)
- [BDD-PROP-011 — Avançar com o fluxo de parcelas validado](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-011--avançar-com-o-fluxo-de-parcelas-validado)
- [BDD-PROP-012 — Informar o número da operação](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-012--informar-o-número-da-operação)
- [BDD-PROP-013 — Confirmar o recebimento e avançar sem eventos](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-013--confirmar-o-recebimento-e-avançar-sem-eventos)
- [BDD-PROP-014 — Incluir a conta da liberação de crédito](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-014--incluir-a-conta-da-liberação-de-crédito)
- [BDD-PROP-015 — Concluir o cadastro e retornar à página inicial de Proposta](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-015--concluir-o-cadastro-e-retornar-à-página-inicial-de-proposta)
- [BDD-PROP-016 — Tentar confirmar condições sem validar o fluxo de parcelas](interface/cadastro-proposta-01/01-cenarios-bdd.md#bdd-prop-016--tentar-confirmar-condições-sem-validar-o-fluxo-de-parcelas)

**Leitura da cobertura:** 001–015 percorrem cadastro, cliente, condições, vencimentos, validação do fluxo, número da operação, recebimento, eventos e liberação; 016 cobre bloqueio por fluxo não validado. Explicitar no roteiro Validar Fluxo de Parcelas, tributação Completo e recebimento Outros. O arquivo exclui aprovação e integração: o clique Aprova, o alerta de data futura e a integração da proposta recém-criada precisam de critérios adicionais. A data do produto no header não é verificada nesses BDDs. O roteiro diz Data Base igual à inicialização e depois exige inicialização maior que a data da proposta; confirmar essa aparente divergência.


Ao voltar para Web para os próximos Steps, é possível conferir a data do Sistema Iniciado no Header.

🌐 Home > 👆 Web Corporate Contabil IFRS
🌐 > ⬇️ Backoffice > 👆 [Escolher o Sistema]

![HeaderDTSistema](image.png)

Voltando para Home, agora o procedimento para Abertura de Proposta

🌐 Home > 👆 Proposta
🌐 > ⬇️ Proposta > 👆 Cadastro de Proposta
🌐 Cadastro de Proposta > ⬇️ Produtos: > 👆 50 - CAPITAL GIRO > 👆 Confirmar
🌐 Dados Básicos da Proposta:
- 👆 Código do Cliente > 📦 Pesquisa > 👆 Pesquisar > 👆 51 LEVIAN PARTICIPACOES E EMPREEND.LTD
- 📝 Valor da Operação = 1.000.000,00 
- 👆 Confirmar
🌐 Condições da Operação:
  - ⬇️ Porte da Empresa > 👆 Média
  - ⬇️ Tipo de Cálculo (Conforme Tabela de Cálculo) > 👆 51 - Principais iguais jrs s/parcela
  - 📝 Data Base = Data da Inicialização do Sistema (Pegar no Header)
  - 📝 Qtd. Parc. = 12
  - 📝 Prz. 1ºVcto. = 32
  - ⬇️ Index./Moeda > 👆 01 - PREF
  - 👆 Confirmar
  - ⚠️ Atualize o fluxo de parcelas. > 👆 Ok
  - 👆 Fluxo de Parcelas

🌐 Fluxo de Parcelas > 👆 Validar Fluxo de Parcelas > 👆 Confirmar
🌐 Condições da Operação > 👆 Confirmar
🌐 Número da Operação > Número da Operação = Proposta > 👆 Confirmar
🌐 Forma de Recebimento das Parcelas > 👆 Confirmar
🌐 Cadastro de Eventos > 👆 Confirmar
🌐 Liberação de Crédito > ⬇️ Cód. Banco/Agência/Conta > 👆 [Última Opção] > 👆 Incluir > 👆 Confirmar
🌐 Análise de Crédito > 👆 Aprova
> ⚠️ 3 - Proposta com data base futura. > 👆 Ok
Data de Inicialização do Sistema deve ser maior que a Data da proposta

### [↩️ Voltar](#índice)

---

<a id="secao-4"></a>

# 🖥️ Consultar Proposta

**Rastreabilidade BDD — seção 4 (6 BDDs relacionados).** Esteira coberta; roteiro original ainda resumido.

- [BDD-EST-001 — Acessar Aprovação/Consulta de Proposta pela esteira](interface/visualizacao-esteira-01/01-cenarios-bdd.md#bdd-est-001--acessar-aprovaçãoconsulta-de-proposta-pela-esteira)
- [BDD-EST-002 — Visualizar a situação de uma proposta integrada](interface/visualizacao-esteira-01/01-cenarios-bdd.md#bdd-est-002--visualizar-a-situação-de-uma-proposta-integrada)
- [BDD-EST-003 — Consultar os detalhes de uma proposta em andamento](interface/visualizacao-esteira-01/01-cenarios-bdd.md#bdd-est-003--consultar-os-detalhes-de-uma-proposta-em-andamento)
- [BDD-EST-004 — Retornar dos detalhes para a listagem de propostas](interface/visualizacao-esteira-01/01-cenarios-bdd.md#bdd-est-004--retornar-dos-detalhes-para-a-listagem-de-propostas)
- [BDD-EST-005 — Retomar o cadastro na etapa indicada em Próxima Atividade](interface/visualizacao-esteira-01/01-cenarios-bdd.md#bdd-est-005--retomar-o-cadastro-na-etapa-indicada-em-próxima-atividade)
- [BDD-EST-006 — Avançar no cadastro após preencher as pendências](interface/visualizacao-esteira-01/01-cenarios-bdd.md#bdd-est-006--avançar-no-cadastro-após-preencher-as-pendências)

**Leitura da cobertura:** Os casos detalham listagem, situação Integrado, detalhes de Andamento, retorno, retomada por Próxima Atividade e avanço após preencher pendências. Preparar a etapa pendente e próxima etapa esperada para cada proposta. Visualizar uma proposta integrada não comprova o processo de integração. Filtros adicionais da Esteira mencionados genericamente no roteiro não têm cenário próprio aqui; os filtros de Consulta de Cobrança estão na seção 6.


Consultar Proposta recém criada.

🌐 Home > 👆 Proposta
🌐 > ⬇️ Esteira > 👆 Aprovação/Consulta de Proposta
🌐 Aprovação / Consulta de Proposta
- Testar melhor os filtros aqui
- Testar continuação de Propostas em diferentes estágios


### [↩️ Voltar](#índice)

---

<a id="secao-5"></a>

# 🖥️ Dar Baixa em Proposta

**Rastreabilidade BDD — seção 5 (9 BDDs relacionados).** Parcial: sete BDDs confirmados e dois condicionais.

- [BDD-BXP-001 — Acessar Baixa de Parcelas](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-001--acessar-baixa-de-parcelas)
- [BDD-BXP-002 — Visualizar os tipos de baixa](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-002--visualizar-os-tipos-de-baixa)
- [BDD-BXP-003 — Preencher o valor da parcela a partir das datas](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-003--preencher-o-valor-da-parcela-a-partir-das-datas)
- [BDD-BXP-004 — Calcular os valores pagos da parcela](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-004--calcular-os-valores-pagos-da-parcela)
- [BDD-BXP-005 — Liquidar a parcela por baixa normal com valor exato](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-005--liquidar-a-parcela-por-baixa-normal-com-valor-exato)
- [BDD-BXP-006 — Manter a parcela aberta por baixa normal com valor diferente](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-006--manter-a-parcela-aberta-por-baixa-normal-com-valor-diferente)
- [BDD-BXP-007 — Aplicar desconto com e sem diferença](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-007--aplicar-desconto-com-e-sem-diferença)
- [BDD-BXP-008 — Verificar o estado da parcela na baixa antecipada com desconto de RAP](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-008--verificar-o-estado-da-parcela-na-baixa-antecipada-com-desconto-de-rap)
- [BDD-BXP-009 — Verificar a resposta da interface após confirmar a baixa](interface/baixa-parcelas-01/01-cenarios-bdd.md#bdd-bxp-009--verificar-a-resposta-da-interface-após-confirmar-a-baixa)

**Leitura da cobertura:** A baixa é da parcela. 001–004 cobrem acesso, quatro tipos, Dt. Liquid./Dt. Efetiv., preenchimento e cálculo. 005 cobre normal exata; 006 tem maior/menor; 007 tem desconto SEM/COM diferença. Junto de RAP (008), são seis variações de efeito financeiro, não somente quatro execuções. O roteiro não detalha Dt. Efetiv., Vlr. Acrésc. e seleção da última conta Banco/Agência/Conta Corrente dos BDDs. 008 depende de confirmar se RAP liquida ou deixa saldo (PEN-BXP-001); 009 depende de confirmar a resposta após Confirmar, com recebimento e consulta de estado a preparar (PEN-BXP-002). A mensagem de sucesso do roteiro não é resultado confirmado por esses BDDs. Preparar parcela independente por confirmação e valores esperados, sem fixar 40.000,00. Baixa no mesmo dia do cadastro e parcela atrasada não têm BDD específico.


Ao ter uma Proposta Criada (pelo menos no Dia Anterior, por conta do Fechamento do dia), é possível dar baixa de diferentes formas (valores, parcelas, tipos de desconto, etc).

Tipos de Baixa: [TipoBaixa]
- Baixa Normal
- Baixa com desconto SEM diferença
- Baixa com desconto COM diferença
- Baixa antecipada com desconto de rap

🌐 Home > 👆 Backoffice
🌐 > ⬇️ Backoffice > 👆 Corporate Ativo
⬇️ Lançamentos > 👆 Baixa de Parcelas
🌐 Baixa de Parcelas - BackOffice: Corporate Ativo:
- ⬇️ Tipo da Baixa: > 👆 [TipoBaixa]
- 👆 Código Financeiro > 📦 Pesquisa > 📝 001 > 👆 Pesquisar > 👆 001
- 👆 Nro.Operação > 📦 Pesquisa > 📝 [MesmoDaProposta] > 👆 Pesquisar > 👆 [MesmoDaProposta]
- 📝 Parc. = [A Definir ou 001]
- 📝 Dt.Liquid: = [DataInicialização]
- 👆 Recebimento > 📦 Pesquisa > 📝 00001 > 👆 Pesquisar > 👆 00001
- 📝 Vlr.Pago: = 40.000,00
- 👆 Caclcular
- 👆 Confirmar
- ⚠️ Agendamento de Baixa concluído com Sucesso! > 👆 Ok

> ⚠️ Validar valores de descontos, Parcelas Atrasadas

### [↩️ Voltar](#índice)

---

<a id="secao-6"></a>

# 🖥️ Consultar Baixa de uma Proposta

**Rastreabilidade BDD — seção 6 (5 BDDs relacionados).** Parcial: consulta da operação, sem conferência específica da parcela.

- [BDD-CPI-001 — Acessar o BackOffice pela home](interface/consulta-propostas-integradas-01/01-cenarios-bdd.md#bdd-cpi-001--acessar-o-backoffice-pela-home)
- [BDD-CPI-002 — Abrir Consulta de Cobrança em Corporate Ativo](interface/consulta-propostas-integradas-01/01-cenarios-bdd.md#bdd-cpi-002--abrir-consulta-de-cobrança-em-corporate-ativo)
- [BDD-CPI-003 — Visualizar os tipos de pesquisa disponíveis](interface/consulta-propostas-integradas-01/01-cenarios-bdd.md#bdd-cpi-003--visualizar-os-tipos-de-pesquisa-disponíveis)
- [BDD-CPI-004 — Buscar uma operação integrada por número e situação do contrato](interface/consulta-propostas-integradas-01/01-cenarios-bdd.md#bdd-cpi-004--buscar-uma-operação-integrada-por-número-e-situação-do-contrato)
- [BDD-CPI-005 — Visualizar os dados da operação selecionada](interface/consulta-propostas-integradas-01/01-cenarios-bdd.md#bdd-cpi-005--visualizar-os-dados-da-operação-selecionada)

**Leitura da cobertura:** 001–005 cobrem acesso, tipos de pesquisa, busca por número com Abertos/Liquidados/Todos e dados da operação selecionada. A integração já é pré-condição. O roteiro vai além: abrir Parcelas, selecionar a parcela, conferir Bx.Atr, Movimento, valores e saldo; não há BDD dedicado a esses passos ou à prova da baixa feita na seção 5. Esses casos servem de apoio à consulta, sem comprovar sozinhos o estado financeiro da parcela. Igualar número da proposta/operação é escolha do cadastro deste percurso, não regra universal.


🌐 Home > 👆 Backoffice
🌐 > ⬇️ Backoffice > 👆 Corporate Ativo
⬇️ Consulta > 👆 Consulta de Cobrança 
🌐 Consulta de Cobrança:
- ⬇️ Tipo: > 👆 Número de Operação
- 📝 Conteúdo: = 👆[NroOperação]
- ⬇️ Módulo: = [escohlerProduto]
- ⬇️ Pesquisa de Contratos > 👆 [escolherOpção] > 👆 Buscar 
👆 [NroOperação]
  - 📦 Operação Selecionada:
  - 👆 Parcelas
  - 👀 Tipo. = Bx.Atr
  - 👀 Movimento = Data do Pagamento da Baixa
👆 [Número da Parcela]
📦 Dados da Parcela
👀 [ConferirDados]

### [↩️ Voltar](#índice)

---

<a id="secao-7"></a>

# 🖥️ Realizar Pré-Fechamento

**Rastreabilidade BDD — seção 7 (4 BDDs relacionados).** Rotina principal coberta; retorno sem executar é complemento.

- [BDD-WCC-IFRS-001 — Acessar Web Corporate Contábil IFRS pela home](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-001--acessar-web-corporate-contábil-ifrs-pela-home)
- [BDD-WCC-IFRS-002 — Selecionar o produto no BackOffice](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-002--selecionar-o-produto-no-backoffice)
- [BDD-WCC-IFRS-004 — Realizar pré-fechamento no dia útil anterior à inicialização](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-004--realizar-pré-fechamento-no-dia-útil-anterior-à-inicialização)
- [BDD-WCC-IFRS-008 — Voltar de Pré-Fechamento Contábil sem executar a rotina](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-008--voltar-de-pré-fechamento-contábil-sem-executar-a-rotina)

**Leitura da cobertura:** 001–002 cobrem entrada/produto; 004 cobre D-1 útil, Sucesso da execução atual e última referência; 008 cobre Voltar sem processar. Na interface, D-1 é o dia útil anterior à inicialização conforme calendário com feriados, não necessariamente última data +1 dia corrido. Preparar movimentações e estado anterior. O arquivo de inicialização CMD menciona referência anterior sem restrição a dia útil; a interface define D-1 útil. Confirmar compatibilidade entre os recortes antes de unificar a regra.


A "Data do Último Pré-Fechamento:" é sempre travada com a Data do Último Pré-Fechamento executado

A Ideia é sempre fechar o próximo dia, referente ao Último Dia, e referente D-1 a Data de Inicialização do Sistema.

Ex.:
Último             - 01
Data alterável     - 02
Data Inicialização - 03

Ao executar, deve ficar.

Último             - 02
Data alterável     - 03
Data Inicialização - 03

🌐 Home > 👆 Web Corporate Contabil IFRS
🌐 > ⬇️ Backoffice > 👆 [EscolherAtivo]
⬇️ Fechamento > 👆 Pré-Fechamento Contábil
📝 Data do Pré-Fechamento: = [D+1 referente a Última Data ou D-1 referente a Inicialização] > 👆 Confirmar
⚠️ *Texto a confirmar 👆 Ok

### [↩️ Voltar](#índice)

---

<a id="secao-8"></a>

# 🖥️ Conferir Pré-Fechamento

**Rastreabilidade BDD — seção 8 (3 BDDs relacionados).** Data coberta; log e permanência após nova inicialização ampliam o roteiro.

- [BDD-WCC-IFRS-004 — Realizar pré-fechamento no dia útil anterior à inicialização](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-004--realizar-pré-fechamento-no-dia-útil-anterior-à-inicialização)
- [BDD-WCC-IFRS-011 — Exportar o log de Pré-Fechamento Contábil](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-011--exportar-o-log-de-pré-fechamento-contábil)
- [BDD-WCC-IFRS-013 — Manter a última data de pré-fechamento após nova inicialização](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-013--manter-a-última-data-de-pré-fechamento-após-nova-inicialização)

**Leitura da cobertura:** 004 é reutilizado da seção 7 para conferir referência e Sucesso atuais. 011 cobre exportar o log identificado; 013 verifica que a última referência permanece após nova inicialização, podendo corresponder a D-2 útil. Correlacionar produto, referência e execução, sem aceitar Sucesso histórico. O campo é descrito como travado no roteiro, mas não há BDD dedicado à tentativa de editá-lo.


A "Data do Último Pré-Fechamento:" Deve ser a memsa útilizada no Step anterior de "Realizar o Pré-Fechamento"

🌐 Home > 👆 Web Corporate Contabil IFRS
🌐 > ⬇️ Backoffice > 👆 [EscolherAtivo]
⬇️ Fechamento > 👆 Pré-Fechamento Contábil
👀 Data do Último Pré-Fechamento: = [aMesmaUsadaAcima]

🖥️ Web
👆 Click
📝 Form/Escrever
👀 Conferir
⚠️ Info
🚀 Abrir
⬇️ Dropdown
🌐 Página/Diretório
📦 Modal

### [↩️ Voltar](#índice)

---

<a id="secao-9"></a>

# 🖥️ Realizar Fechamento

**Rastreabilidade BDD — seção 9 (3 BDDs relacionados).** Coberto com duas bifurcações e retorno sem executar.

- [BDD-WCC-IFRS-005 — Realizar fechamento sem comparação de saldos](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-005--realizar-fechamento-sem-comparação-de-saldos)
- [BDD-WCC-IFRS-006 — Fechar com comparação de saldos e baixar o arquivo gerado](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-006--fechar-com-comparação-de-saldos-e-baixar-o-arquivo-gerado)
- [BDD-WCC-IFRS-009 — Voltar de Fechamento Contábil sem executar a rotina](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-009--voltar-de-fechamento-contábil-sem-executar-a-rotina)

**Leitura da cobertura:** 005 cobre sem comparação; 006 cobre Comparar saldos e Baixar Arquivo; 009 cobre Voltar sem executar. Distinguir Fechar até o dia e Data do Último Fechamento dos campos de pré-fechamento copiados no roteiro. Validar referência pré-fechada e Sucesso da execução atual. A comparação/download amplia o caminho original; formato, conteúdo e SLA do arquivo não foram definidos.


pega a data do Prefechamento
perceptivelmente mais lento

A "Data do Último Pré-Fechamento:" é sempre travada com a Data do Último Pré-Fechamento executado

A Ideia é sempre fechar o próximo dia, referente ao Último Dia, e referente D-1 a Data de Inicialização do Sistema.

Ex.:
Último             - 01
Data alterável     - 02
Data Inicialização - 03

Ao executar, deve ficar.

Último             - 02
Data alterável     - 03
Data Inicialização - 03

🌐 Home > 👆 Web Corporate Contabil IFRS
🌐 > ⬇️ Backoffice > 👆 [EscolherAtivo]
⬇️ Fechamento > 👆 Fechamento Contábil
📝 Data do Pré-Fechamento: = [D+1 referente a Última Data ou D-1 referente a Inicialização] > 👆 Confirmar
⚠️ *Texto a confirmar 👆 Ok

### [↩️ Voltar](#índice)

---

<a id="secao-10"></a>

# 🖥️ Conferir Fechamento

**Rastreabilidade BDD — seção 10 (3 BDDs relacionados).** Data/Sucesso cobertos; exportação de log é complemento.

- [BDD-WCC-IFRS-005 — Realizar fechamento sem comparação de saldos](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-005--realizar-fechamento-sem-comparação-de-saldos)
- [BDD-WCC-IFRS-006 — Fechar com comparação de saldos e baixar o arquivo gerado](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-006--fechar-com-comparação-de-saldos-e-baixar-o-arquivo-gerado)
- [BDD-WCC-IFRS-012 — Exportar o log de Fechamento Contábil](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-012--exportar-o-log-de-fechamento-contábil)

**Leitura da cobertura:** 005–006 são reutilizados da seção 9: Data do Último Fechamento igual à informada e Sucesso atual. 012 acrescenta log da execução identificada. A menção a Último Pré-Fechamento no texto original desta seção deve ser revista: a conferência aqui é do Último Fechamento. Exportar log não substitui data/status.


A "Data do Último Pré-Fechamento:" Deve ser a memsa útilizada no Step anterior de "Realizar o Fechamento"

🌐 Home > 👆 Web Corporate Contabil IFRS
🌐 > ⬇️ Backoffice > 👆 [EscolherAtivo]
⬇️ Fechamento > 👆 Fechamento Contábil
👀 Data do Último Fechamento: = [aMesmaUsadaAcima]

### [↩️ Voltar](#índice)

---

<a id="secao-11"></a>

# 🖥️ Enviar Carga Bacen

**Rastreabilidade BDD — seção 11 (7 BDDs relacionados).** Carga coberta; ampliar opções e conferência de conclusão no roteiro.

- [BDD-BAC-001 — Acessar WEB Bacen IFRS](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-001--acessar-web-bacen-ifrs)
- [BDD-BAC-002 — Abrir a Carga do Bacen](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-002--abrir-a-carga-do-bacen)
- [BDD-BAC-003 — Visualizar a data da última carga por sistema](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-003--visualizar-a-data-da-última-carga-por-sistema)
- [BDD-BAC-004 — Preparar a carga mensal ou diária para a referência fechada](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-004--preparar-a-carga-mensal-ou-diária-para-a-referência-fechada)
- [BDD-BAC-005 — Confirmar a requisição de processamento da carga](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-005--confirmar-a-requisição-de-processamento-da-carga)
- [BDD-BAC-006 — Iniciar o processamento ao fechar o aviso com Ok](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-006--iniciar-o-processamento-ao-fechar-o-aviso-com-ok)
- [BDD-BAC-007 — Atualizar a data da última carga após finalizar](interface/carga-bacen-01/01-cenarios-bdd.md#bdd-bac-007--atualizar-a-data-da-última-carga-após-finalizar)

**Leitura da cobertura:** 001–003 cobrem acesso e datas históricas; 004–007 variam Mensal/Diária, requisição, Ok, Trabalhando e atualização das últimas cargas. Selecionar todos os sistemas envolvidos com a mesma referência fechada, sem ultrapassar o fechamento de nenhum deles. No último dia do mês somente Mensal é permitida; é restrição da massa dos Exemplos, sem BDD próprio de rejeição de Diária. O roteiro descreve apenas Mensal e não a conferência final das datas. Mensagem de requisição não comprova conclusão; preparar datas finais esperadas sem presumir igualdade automática à referência. Status final literal, prazo, log e consulta de movimentações não foram definidos.


Data é o ultimo fechamento

🌐 Home > 👆 Web Bacen IFRS
🌐 > ⬇️ Processamento > 👆 Carga Bacen > 👆 Processar
🌐 Carga do Bacen:
- 📝 Data de Referência: = [dataDoÚltimoFechamento]
- 👆 Opções de Carga:
  - 👆 Mensal
  - 👆 ATIVOS - ()
  - 👆 ATIVOS REPASSES BNDES - ()
  - 👆 FUNCAFE ATIVO - ()
  - 👆 RES.2770 - () > 👆 Confirmar
⚠️ *Texto a confirmar 👆 Ok

### [↩️ Voltar](#índice)

---

<a id="secao-12"></a>

# 🖥️ Obter Relatório 3040

**Rastreabilidade BDD — seção 12 (3 BDDs relacionados).** Geração coberta; há divergências de parâmetros e resultado no roteiro.

- [BDD-3040-001 — Acessar a geração das informações de risco 3040](interface/geracao-documento-3040-01/01-cenarios-bdd.md#bdd-3040-001--acessar-a-geração-das-informações-de-risco-3040)
- [BDD-3040-002 — Preparar a referência mensal e os parâmetros da geração](interface/geracao-documento-3040-01/01-cenarios-bdd.md#bdd-3040-002--preparar-a-referência-mensal-e-os-parâmetros-da-geração)
- [BDD-3040-003 — Gerar o documento 3040 no servidor e informar o diretório](interface/geracao-documento-3040-01/01-cenarios-bdd.md#bdd-3040-003--gerar-o-documento-3040-no-servidor-e-informar-o-diretório)

**Leitura da cobertura:** BDDs: último dia útil do mês, Empresa 001, Produto 000 (todos), Layout Banco Central e carga concluída para todos os dias abrangidos. O roteiro usa último dia do mês e Produto 009: alinhar a massa ao recorte BDD. O resultado é arquivo no servidor com diretório da geração atual na tabela e status de conclusão; não download automático nem Erro histórico. A tentativa sem fechamento/data futura sugerida no roteiro não tem BDD. Conteúdo e transmissão ao Bacen estão fora do recorte.


Após o sistema ter sido Pré-Fechado, Fechado e Enviado a Carga Bacen, é possível realizar a emissão de Relatórios.

Gera a partir do Ultimo dia do Mês

🌐 Home > 👆 Web Bacen IFRS
🌐 > ⬇️ Integrações > ⬇️ Geração de Informações de Risco - 3040 > 👆 Gerar Informação
🌐 Geração do Documento de Risco de Crédito - 3040:
- 📝 Data de Referência: = [UltimoDiaMes]
- 👆 Empresa: > 📝 001 > 👆 Pesquisar > 👆 001
- 👆 Produto: > 📝 009 > 👆 Pesquisar > 👆 009
- 👆 Confirmar
- ⚠️ Requisição para geração do arquivo 3040 realizada com sucesso! > 👆 Ok
- 👀 Status agora é "Trabalhando" no rodapé
- Depois de um tempo, conferir Status novamente (erro)
- Tem como baixar o arquivo a partir da pagina da geração

> Testar sem fechar o mes, ver se da erro de Data Futura

### [↩️ Voltar](#índice)

---

<a id="secao-13"></a>

# 🖥️ Obter Relatório 3044

**Rastreabilidade BDD — seção 13 (4 BDDs relacionados).** Geração coberta; alinhar período, produto e resultado no roteiro.

- [BDD-3044-001 — Acessar a geração do documento 3044](interface/geracao-documento-3044-01/01-cenarios-bdd.md#bdd-3044-001--acessar-a-geração-do-documento-3044)
- [BDD-3044-002 — Manter a Data Inicial sem edição](interface/geracao-documento-3044-01/01-cenarios-bdd.md#bdd-3044-002--manter-a-data-inicial-sem-edição)
- [BDD-3044-003 — Preparar o período semanal e os parâmetros da geração](interface/geracao-documento-3044-01/01-cenarios-bdd.md#bdd-3044-003--preparar-o-período-semanal-e-os-parâmetros-da-geração)
- [BDD-3044-004 — Gerar o documento 3044 e disponibilizar o arquivo](interface/geracao-documento-3044-01/01-cenarios-bdd.md#bdd-3044-004--gerar-o-documento-3044-e-disponibilizar-o-arquivo)

**Leitura da cobertura:** BDDs: Data Inicial sem edição, Data Final na sexta-feira fechada correspondente, semana anterior preparada, Empresa 001, Produto 000, Banco Central e Novo Período. Não usar automaticamente Data Inicial +6 dias do roteiro; a origem exata da Data Inicial segue desconhecida. Carga concluída para o período é pré-condição. Resultado: Sucesso e arquivo no servidor com diretório da geração atual na tabela. O roteiro usa Produto 009 e não conclui essa validação. Ausência de carga tem exemplo no roteiro, mas não BDD negativo de geração aqui.


Após o sistema ter sido Pré-Fechado, Fechado e Enviado a Carga Bacen, é possível realizar a emissão de Relatórios.

Gera da Semana Anterior, já da a Data Inicial em relação a Carga Bacen enviada.

O ultimo dia é da semana ou seja 1 - 5

🌐 Home > 👆 Web Bacen IFRS
🌐 > ⬇️ Integrações > ⬇️ Geração de Documento - 3044 > 👆 Gerar Informação
🌐 Geração do Documento 3044 - Dados de Eventos em Operações de Crédito:
- 📝 Data Final: = [+6 Dias em relação a Inicial]
- 👆 Empresa: > 📝 001 > 👆 Pesquisar > 👆 001
- 👆 Produto: > 📝 009 > 👆 Pesquisar > 👆 009
- 👆 Confirmar
- ⚠️ *Requisição para geração do arquivo 3044 realizada com sucesso! > 👆 Ok
- 👀 Status agora é "Trabalhando" no rodapé

> ⚠️ Não existe carga Bacen para as datas: (03/06/2026), (05/06/2026), (08/06/2026) - Produto: 009 e Empresa: 001.
Ao tentar uma data sem Carga Bacen
Entender pq puxa 01/06/26 na da ta inicial
Ver se tem a ver com a Data do servidor

### [↩️ Voltar](#índice)

---

<a id="secao-14"></a>

# 🖥️ Obter Relatório 3050

**Rastreabilidade BDD — seção 14 (4 BDDs relacionados).** Geração coberta; completar parâmetros e conferência final no roteiro.

- [BDD-3050-001 — Acessar a geração do documento 3050](interface/geracao-documento-3050-01/01-cenarios-bdd.md#bdd-3050-001--acessar-a-geração-do-documento-3050)
- [BDD-3050-002 — Editar as datas de referência do período semanal](interface/geracao-documento-3050-01/01-cenarios-bdd.md#bdd-3050-002--editar-as-datas-de-referência-do-período-semanal)
- [BDD-3050-003 — Preparar empresa e todos os produtos sem opções adicionais](interface/geracao-documento-3050-01/01-cenarios-bdd.md#bdd-3050-003--preparar-empresa-e-todos-os-produtos-sem-opções-adicionais)
- [BDD-3050-004 — Gerar o documento 3050 sem filtros adicionais](interface/geracao-documento-3050-01/01-cenarios-bdd.md#bdd-3050-004--gerar-o-documento-3050-sem-filtros-adicionais)

**Leitura da cobertura:** BDDs: datas editáveis da semana anterior terminando na sexta-feira, Empresa 001, Produto 000, três opções adicionais desmarcadas e Filtro(s) selecionado(s) vazio. O roteiro usa Produto 009, datas a definir e para em Trabalhando. Acompanhar conclusão e diretório do arquivo no servidor para a execução atual; não download automático. Carga concluída para o período é pré-condição. Conteúdo, transmissão, erro sem carga, filtros avançados e mensagem literal do status final estão fora do recorte.


Após o sistema ter sido Pré-Fechado, Fechado e Enviado a Carga Bacen, é possível realizar a emissão de Relatórios.

Gera da Semana. Apenas Dias Úteis

🌐 Home > 👆 Web Bacen IFRS
🌐 > ⬇️ Integrações > ⬇️ Geração de Documento 3050 - Estatísticas de Crédito e Arrendamento > 👆 Gerar Informação
🌐 Informe de Crédito e Arrendamento Mercantil Doc. 3050 ao BACEN:
- 📝 Dt. Início Referência: = [aDefinir]
- 📝 Dt. Fim Referência: = [aDefinir]
- 👆 Empresa: > 📝 001 > 👆 Pesquisar > 👆 001
- 👆 Produto: > 📝 009 > 👆 Pesquisar > 👆 009
- 👆 Confirmar
- ⚠️ RRequisição para processamento da Geração do Documento 3050 realizada com sucesso! > 👆 Ok
- 👀 Status agora é "Trabalhando" no rodapé

### [↩️ Voltar](#índice)

---
<a id="secao-15"></a>

## 15. Abertura contábil (complemento do módulo IFRS)

**Rastreabilidade BDD — seção 15 (3 BDDs relacionados).** Complemento: três BDDs sem seção no roteiro original.

- [BDD-WCC-IFRS-003 — Realizar abertura contábil para a referência preparada](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-003--realizar-abertura-contábil-para-a-referência-preparada)
- [BDD-WCC-IFRS-007 — Voltar de Abertura Contábil sem executar a rotina](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-007--voltar-de-abertura-contábil-sem-executar-a-rotina)
- [BDD-WCC-IFRS-010 — Exportar o log de Abertura Contábil](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md#bdd-wcc-ifrs-010--exportar-o-log-de-abertura-contábil)

**Leitura da cobertura:** Abertura Contábil não é inicialização diária CMD nem abertura de proposta. Os casos cobrem Fechamento > Abertura Contábil: referência em Abertura do dia, confirmar e conferir passos/data/mensagem atuais; também Voltar sem executar e Exportar Log. Não inserir automaticamente abertura em toda jornada diária: depende do estado e da referência preparada para o produto.


<a id="resumo-cobertura"></a>

## Resumo de cobertura e lacunas

### Quantidade por seção do fluxo

Relacionados conta IDs distintos dentro da seção. Primeira associação conta cada ID apenas na primeira seção em que aparece e permite totalizar sem duplicação. WCC-IFRS-004 reaparece na seção 8; WCC-IFRS-005 e 006 reaparecem na seção 10 porque processamento e conferência integram os mesmos BDDs.

| Seção | Fluxo | Relacionados | Primeira associação | Situação do roteiro |
|---|---|---:|---:|---|
| [0](#secao-0) | Login e home (pré-condição transversal) | 5 | 5 | Complemento: sem seção própria no roteiro original. |
| [1](#secao-1) | Inicializar Taxas | 11 | 11 | Contexto principal coberto; alternativas ampliam o roteiro. |
| [2](#secao-2) | Inicialização do Sistema | 2 | 2 | Inicialização coberta para cinco produtos; há diferença de escopo. |
| [3](#secao-3) | Abertura de Proposta | 16 | 16 | Cadastro coberto por contexto; aprovação/integração não cobertas. |
| [4](#secao-4) | Consultar Proposta | 6 | 6 | Esteira coberta; roteiro original ainda resumido. |
| [5](#secao-5) | Dar Baixa em Proposta | 9 | 9 | Parcial: sete BDDs confirmados e dois condicionais. |
| [6](#secao-6) | Consultar Baixa de uma Proposta | 5 | 5 | Parcial: consulta da operação, sem conferência específica da parcela. |
| [7](#secao-7) | Realizar Pré-Fechamento | 4 | 4 | Rotina principal coberta; retorno sem executar é complemento. |
| [8](#secao-8) | Conferir Pré-Fechamento | 3 | 2 | Data coberta; log e permanência após nova inicialização ampliam o roteiro. |
| [9](#secao-9) | Realizar Fechamento | 3 | 3 | Coberto com duas bifurcações e retorno sem executar. |
| [10](#secao-10) | Conferir Fechamento | 3 | 1 | Data/Sucesso cobertos; exportação de log é complemento. |
| [11](#secao-11) | Enviar Carga Bacen | 7 | 7 | Carga coberta; ampliar opções e conferência de conclusão no roteiro. |
| [12](#secao-12) | Obter Relatório 3040 | 3 | 3 | Geração coberta; há divergências de parâmetros e resultado no roteiro. |
| [13](#secao-13) | Obter Relatório 3044 | 4 | 4 | Geração coberta; alinhar período, produto e resultado no roteiro. |
| [14](#secao-14) | Obter Relatório 3050 | 4 | 4 | Geração coberta; completar parâmetros e conferência final no roteiro. |
| [15](#secao-15) | Abertura contábil (complemento do módulo IFRS) | 3 | 3 | Complemento: três BDDs sem seção no roteiro original. |
| **Total** | **85 IDs distintos** | **88 associações** | **85** | **Rastreabilidade completa; cobertura funcional ainda parcial.** |

### Quantidade por arquivo de origem

Cada Cenário/Esquema com ID próprio conta como um BDD. A expansão conta uma execução por linha dos Exemplos; tabelas de resultado, como a lista de módulos da home, não multiplicam cenários.

| Origem | BDDs | Variações após expandir Exemplos |
|---|---:|---:|
| [Inicialização CMD](cmd/inicializacao-01/01-cenarios-bdd.md) | 2 | 10 |
| [Login/home](interface/login-home-01/01-cenarios-bdd.md) | 5 | 6 |
| [Cotações](interface/inclusao-cotacoes-01/01-cenarios-bdd.md) | 11 | 17 |
| [Cadastro de proposta](interface/cadastro-proposta-01/01-cenarios-bdd.md) | 16 | 16 |
| [Esteira](interface/visualizacao-esteira-01/01-cenarios-bdd.md) | 6 | 6 |
| [Baixa de parcelas](interface/baixa-parcelas-01/01-cenarios-bdd.md) | 9 | 11 |
| [Consulta de propostas integradas](interface/consulta-propostas-integradas-01/01-cenarios-bdd.md) | 5 | 8 |
| [Contábil IFRS](interface/web-corporate-contabil-ifrs-01/01-cenarios-bdd.md) | 13 | 61 |
| [Carga Bacen/interface](interface/carga-bacen-01/01-cenarios-bdd.md) | 7 | 11 |
| [Documento 3040](interface/geracao-documento-3040-01/01-cenarios-bdd.md) | 3 | 3 |
| [Documento 3044](interface/geracao-documento-3044-01/01-cenarios-bdd.md) | 4 | 4 |
| [Documento 3050](interface/geracao-documento-3050-01/01-cenarios-bdd.md) | 4 | 4 |
| **Total** | **85** | **157** |

São 83 BDDs de interface e 2 de inicialização CMD. Todos os 85 estão associados a pelo menos uma seção; nenhum ID do recorte ficou sem localização. Isso não significa que um E2E cubra as 157 variações ou que existam 157 testes automatizados.

### O que falta para afirmar cobertura completa

1. **Verificar alternativas além do caminho principal.** Teclado/máscara/módulos de login, restrições e Cancelar/Voltar de cotações, pagamento maior/menor, desconto com/sem diferença, comparação de saldos, retorno sem execução e logs exigem verificações explícitas. Login/home e abertura contábil receberam as seções 0 e 15 por não terem seção própria.
2. **Completar cadastro → aprovação → integração → baixa.** PROP termina no cadastro; EST consulta/retoma propostas em estados preparados. Não há BDD neste recorte que execute e valide aprovação e integração da proposta recém-criada antes da baixa. O alerta de data futura e a relação entre Data Base e inicialização precisam de confirmação.
3. **Detalhar a conferência da parcela após a baixa.** CPI cobre operação/contrato, sem os passos específicos de Parcelas, Bx.Atr, Movimento, saldo e valores do pagamento. Confirmar a consulta e os resultados esperados antes de usá-la como prova de efeito persistido dos BXP.
4. **Resolver as duas pendências de baixa.** [PEN-BXP-001](interface/baixa-parcelas-01/01-cenarios-bdd.md#pen-bxp-001--estado-após-desconto-de-rap): estado após RAP. [PEN-BXP-002](interface/baixa-parcelas-01/01-cenarios-bdd.md#pen-bxp-002--resposta-e-verificação-após-confirmar): resposta após Confirmar, consulta de estado e configuração válida de recebimento. São 83 BDDs classificados como Confirmado e 2 como Condicional (BXP-008 e 009). Os confirmados também dependem de massa e consulta preparadas.
5. **Alinhar escopo e calendário.** 038 aparece no roteiro, mas está fora dos BDDs de inicialização e contábil IFRS. Interface contábil usa D-1 útil com feriados; não assumir +1 dia corrido. A nota CMD sobre referência anterior sem restrição a dia útil precisa ser conciliada na jornada que mistura canais.
6. **Alinhar carga e documentos Bacen.** Carga Mensal/Diária e datas atualizadas após conclusão; Produto 000 nos documentos; 3040 no último dia útil; 3044 terminando na sexta-feira fechada sem deduzir início +6; 3050 com período preparado, opções desmarcadas e filtros vazios. Os três documentos são gerados no servidor e seu diretório atual é o critério descrito, não download automático. Trabalhando e mensagem de requisição não comprovam conclusão.
7. **Reconhecer intenções do roteiro sem BDD dedicado.** Inicializar sem cotação, limpeza de FIERRO.TXT, cotação futura/repetição até hoje, data no header, baixa no mesmo dia do cadastro, parcela atrasada, filtros adicionais da Esteira e geração sem fechamento/carga ou com data futura. São lacunas neste recorte, sem inventar novos resultados esperados. Diária no último dia do mês já é vedada na preparação dos BDDs de carga, mas a rejeição na interface não é cenário próprio.
8. **Preparar a jornada no tempo e a evidência final.** Identificar proposta/operação/parcela por execução, restaurar ou separar massa, avançar o ciclo operacional quando necessário e conferir produto/referência/execução atuais. Não executar inicialização, pré-fechamento e fechamento como lote sem as movimentações previstas. Conteúdo dos documentos e transmissão ao Bacen continuam fora do escopo dos BDDs atuais.

**Conclusão:** todos os BDDs selecionados foram localizados no fluxo por contexto. O roteiro E2E ainda não cobre integralmente alternativas, aprovação/integração, prova do estado após baixa e diferenças de parâmetros identificadas. Este é um mapa para orientar implementação e revisão, não evidência de execução ou aprovação dos testes.
