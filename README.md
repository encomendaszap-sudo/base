<div align="center">

<img src="./icone.svg" width="88" alt="Dotas Base">

# Dotas Sistema Base

**Uma base modular, reutilizável e independente de segmento comercial.**

![Versão](https://img.shields.io/badge/vers%C3%A3o-0.0.5-142D50)
![SQLite](https://img.shields.io/badge/SQLite-1.1.0-003B57?logo=sqlite)
[![Testes SQLite](https://github.com/encomendaszap-sudo/base/actions/workflows/sqlite-tests.yml/badge.svg)](https://github.com/encomendaszap-sudo/base/actions/workflows/sqlite-tests.yml)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=black)
![Babel](https://img.shields.io/badge/Babel-7.28.5-F9DC3E?logo=babel&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-servidor-339933?logo=nodedotjs&logoColor=white)
![Ambiente](https://img.shields.io/badge/ambiente-desenvolvimento-orange)

[Visão geral](#visão-geral) · [Execução](#execução-local) · [Arquitetura](#arquitetura) · [Auditoria](#auditoria-inicial) · [Agentes](#agentes-e-governança)

</div>

> [!IMPORTANT]
> Versão atual **0.0.5**. Os indicadores históricos e a auditoria inicial preservam o marco **0.0.0**. A consolidação SQLite foi autorizada em 03/12/2026. O sistema é demonstrativo, não possui autenticação real e não deve receber dados privados. A documentação permanecerá congelada durante as próximas implementações até autorização expressa de consolidação.

## Visão geral

O Dotas Sistema Base reúne os elementos comuns de uma aplicação web: entrada pública, navegação, perfis demonstrativos, administração, componentes reutilizáveis, janelas, temas e configuração central. A finalidade é permitir que novos projetos partam de uma interface organizada, sem carregar regras comerciais de outros sistemas.

A arquitetura atual utiliza React no navegador com Babel Standalone, sem instalação de dependências npm ou build obrigatório. Um servidor HTTP nativo do Node.js permite execução local.

| Indicador | Marco inicial |
|---|---:|
| Versão geral e das páginas | 0.0.0 |
| Páginas | 10 |
| Páginas públicas | 3 |
| Perfis demonstrativos | 4 |
| Componentes JSX | 11 |
| Registro de rotas | 1 |
| Arquivos versionados | 46 |
| Casos de teste existentes | 6 (não executados nesta auditoria) |

## Serviço SQLite — versão 1.1.0

Camada oficial de dados do front-end: **78 funções públicas assíncronas**, SQLite WASM/OPFS em Worker e jQuery 3.7.1 local para AJAX. O módulo permanece autocontido em [jquery.sqlite.js](servicos/jquery.sqlite.js), incluindo instruções, catálogo completo, exemplos, limitações e histórico, para futura extração independente.

```mermaid
flowchart LR
  R[React] --> S["$.sqlite"]
  S --> W[Worker]
  W --> D[SQLite / OPFS]
  D --> Q[Fila persistente]
  Q --> J[jQuery AJAX]
  J -. futuro .-> A[API de negócio]
  A -. futuro .-> M[MySQL]
```

### Uso inicial

```js
await $.sqlite.init("dotas_base");
await $.sqlite.registerMigration({
  id:"001_clientes", name:"Clientes", dependencies:[],
  up:[{action:"createTable",table:"clientes",schema:{nome:"TEXT"}}],
  down:[{action:"dropTable",table:"clientes"}]
});
await $.sqlite.migrate();
const id = await $.sqlite.create("clientes",{nome:"Exemplo"});
await $.sqlite.update("clientes",id,{nome:"Exemplo atualizado"});
const registros = await $.sqlite.read("clientes");
```

Inicializar uma vez por aplicação; aguardar migrações antes do CRUD. Sem destino vinculado, os dados ficam locais. Com destino vinculado, mutações entram na fila automaticamente. O servidor de negócio ainda não existe. Consulte [regras de integração](AGENTS.md#padrão-obrigatório-de-dados-do-front-end-autorizado-em-03122026).

<details>
<summary><strong>Catálogo das 78 funções</strong></summary>

| Grupo | Funções |
|---|---|
| Banco | init, createTable, updateTable, dropTable, listTables, describeTable |
| CRUD | create, read, update, delete, count, exists, transaction |
| Servidores | addServer, updateServer, removeServer, listServers, enableServer, disableServer, checkServer, setServerPriority, setTableServers |
| Fila | enqueue, getQueue, processQueue, retryOperation, confirmOperation, removeOperation, getQueueStatus |
| Sincronização | sync, syncServer, syncTable, push, pull, applyRemote, startSync, stopSync, getSyncStatus |
| AJAX | request, sendOperation, sendBatch, receiveUpdates, checkConnection, abortRequest |
| Manutenção | backup, restore, checkIntegrity, optimize, getStorageInfo |
| Migrações | createMigration, registerMigration, runMigration, migrate, rollbackMigration, rollback, listMigrations, getMigration, getMigrationStatus, getMigrationHistory, getPendingMigrations, validateMigration, validateMigrations, getSchemaVersion, compareSchema, previewMigration, exportMigrations, importMigrations |
| Estrutura | renameTable, addColumn, removeColumn, renameColumn, alterColumn, createIndex, dropIndex, listIndexes, addConstraint, removeConstraint, getSchema |

</details>

### Testes automatizados — 03/12/2026

**14 grupos aprovados, zero falhas:** seis testes de ambiente e oito grupos SQLite em Chromium (Ubuntu 24.04, Node 22, Playwright 1.51.1).

| Cenário SQLite | Resultado |
|---|---|
| 78 funções presentes e inicialização OPFS | Aprovado |
| Migração inicial e idempotência | Aprovado |
| CRUD | Aprovado |
| Migração dependente e preservação | Aprovado |
| Transação revertida | Aprovado |
| Persistência após recarga | Aprovado |
| Rollback e integridade | Aprovado |
| Fila e proteção estrutural | Aprovado |

[Evidência CI nº 2](https://github.com/encomendaszap-sudo/base/actions/runs/47174675592) · [Workflow](.github/workflows/sqlite-tests.yml) · [Teste](testes/sqlite.ci.cjs)

A execução não comprova cobertura individual das 78 funções. restore, alterColumn, addConstraint e removeConstraint rejeitam execução; previewMigration apenas apresenta plano. Sincronização real, conflitos remotos, concorrência entre abas, recarga offline e reconstrução segura permanecem pendentes. A publicação Pages nº 47 foi aprovada, mas a inclusão dos scripts de serviços no pacote publicado permanece pendente de correção/verificação. Não utilizar dados privados reais.

## Recursos e limites

| Recurso | Situação no código |
|---|---|
| Painel e menu de desenvolvimento | Implementados |
| Navegação por hash e seleção de perfis | Implementadas |
| Landing page | Implementada |
| Login e cadastro | Telas reservadas, sem autenticação ou coleta de dados |
| Usuário, Operação e Gestão | Estruturas iniciais sem ferramentas comerciais |
| Administração | Consulta de perfis e acesso às configurações |
| Aparência | Claro, escuro e automático; preferência local |
| Janelas | Dialog nativo, fechamento, foco e gesto de arrastar |
| Carregamento | Skeleton e aviso de falha inicial após 15 segundos |
| PWA | Manifesto e ícone; instalação não validada, sem service worker |
| Persistência local | SQLite WASM / OPFS — primeira bateria Chromium aprovada |
| Comunicação | jQuery AJAX — integração remota pendente |
| Banco central previsto | MySQL |
| Publicação independente | Pages nº 47 aprovada; pacote de serviços pendente |

## Execução local

### Requisitos

- Git e acesso autorizado ao repositório privado.
- Node.js moderno (22 LTS recomendado para este projeto; compatibilidade não testada nesta revisão).
- Navegador moderno com JavaScript e acesso à internet para React, Babel e fontes externas.

```bash
git clone https://github.com/encomendaszap-sudo/base.git
cd base
node server.js
```

Abra [http://127.0.0.1:3000](http://127.0.0.1:3000).

Não é necessário executar npm install. Não há package.json no marco inicial.

<details>
<summary><strong>Configuração do servidor e health check</strong></summary>

| Variável | Valor padrão | Finalidade |
|---|---|---|
| APP_ENV | development no .env versionado; production na ausência de configuração | Fase visual |
| HOST | 127.0.0.1 | Interface de escuta |
| PORT | 3000 | Porta HTTP |

A variável APP_ENV do processo tem precedência sobre o arquivo .env. Valores aceitos: development e production.

```bash
curl http://127.0.0.1:3000/api/health
# Resposta prevista pelo código: {"status":"ok"}
```

O servidor aceita GET e HEAD e serve somente os caminhos permitidos. O endpoint de saúde não verifica serviços externos. O arquivo ambiente-publico.js é gerado dinamicamente; não é um arquivo fonte ausente.

</details>

## Arquitetura

```mermaid
flowchart TD
    A["Navegador / index.html"] --> B["React 19 + Babel"]
    A --> C["Configuração pública do ambiente"]
    C --> D["configuracoes.js"]
    D --> E["Registro de rotas"]
    E --> F["Renderizador React"]
    B --> F
    F --> G["Páginas independentes"]
    G --> H["Componentes compartilhados"]
    H --> I["Tema e janelas"]
    J["Servidor HTTP Node.js"] --> A
    J --> C
```

### Organização do repositório

```text
base/
├── agentes/                 # Manuais de responsabilidades
├── componentes/             # 11 JSX + registro de rotas
├── paginas/                 # 10 páginas JSX independentes
├── scripts/
│   └── versionar.js
├── testes/
│   ├── ambientes.test.js
│   └── sqlite.ci.cjs
├── servicos/
│   ├── jquery.sqlite.js     # Extensão e documentação autocontidas
│   ├── jquery.min.js
│   └── jquery.LICENSE.txt
├── .github/workflows/
│   └── sqlite-tests.yml    # CI SQLite
├── .env                     # Somente fase pública
├── .env.example
├── .gitignore
├── AGENTS.md
├── EVOLUCAO.md               # Registro histórico anterior
├── README.md
├── ambiente.js
├── configuracoes.js
├── icone.svg
├── index.html
├── manifest.webmanifest
├── server.js
├── theme.css
└── theme.js
```

| Arquivo | Responsabilidade |
|---|---|
| [index.html](index.html) | Entrada, import map, carregamento de scripts, skeleton e aviso de falha inicial |
| [configuracoes.js](configuracoes.js) | Identidade, versão, perfis, páginas públicas e modo de visualização |
| [ambiente.js](ambiente.js) | Leitura e validação da fase; geração da configuração pública |
| [server.js](server.js) | Servidor HTTP estático com lista de caminhos permitidos |
| [theme.css](theme.css) | Tokens de cores, estilos, responsividade e componentes visuais |
| [theme.js](theme.js) | Preferência de tema e integração com o sistema operacional |
| [manifest.webmanifest](manifest.webmanifest) | Metadados de aplicação web |

<details>
<summary><strong>Catálogo de componentes</strong></summary>

| Arquivo | Função |
|---|---|
| botoes.jsx | Botões reutilizáveis |
| cabecalhos.jsx | Intro e ProfileLayout |
| cards.jsx | Cards e grades de navegação |
| carregamento.jsx | Skeleton React |
| desenvolvimento.jsx | Menu flutuante, navegação e prévia |
| icones.jsx | Biblioteca de ícones |
| janelas.jsx | Renderização e interação de janelas |
| listas.jsx | Itens de janela |
| menus.jsx | Barra de navegação |
| paginas.jsx | Renderizador e ciclo de navegação |
| tema.jsx | Opções de aparência |
| rotas.js | Registro de rotas, aliases e versões |

</details>

### Navegação

O registro central fica em [componentes/rotas.js](componentes/rotas.js). As páginas registram seus componentes em window.BasePageComponents e notificam o renderizador por base-pages-ready. A navegação utiliza hashes, sem roteador externo.

| Rota | Arquivo | Grupo |
|---|---|---|
| #desenvolvimento | home.jsx | Desenvolvimento |
| #publico/landing | landing.jsx | Público |
| #publico/login | login.jsx | Público |
| #publico/cadastro | cadastro.jsx | Público |
| #acesso | acesso.jsx | Demonstrativo privado |
| #perfil/usuario | usuario.jsx | Demonstrativo privado |
| #perfil/operacao | operacao.jsx | Demonstrativo privado |
| #perfil/gestao | gestao.jsx | Demonstrativo privado |
| #perfil/administracao | administracao.jsx | Demonstrativo privado |
| #perfil/administracao/configuracoes | configuracoes.jsx | Demonstrativo privado |

Hashes desconhecidos retornam à entrada do ambiente. O alias legado #publico/home aponta para o painel de desenvolvimento, não para uma página pública.

## Ambientes

```mermaid
flowchart LR
    D["Desenvolvimento"] --> M["Menu flutuante"]
    M --> P["Perfis e páginas"]
    M --> V["Prévia de produção"]
    V --> L["Landing"]
    L --> I["Login demonstrativo"]
    V --> S["Sair da prévia"]
    S --> D
    R["Produção real"] --> L
```

| Comportamento | Desenvolvimento | Prévia | Produção real |
|---|:---:|:---:|:---:|
| Painel e menu de desenvolvimento | Sim | Não | Não |
| Rotas privadas demonstrativas | Sim | Não | Não |
| Entrada pública | Disponível | Sim | Sim |
| Retorno global da prévia | Não | Sim | Não |
| Autenticação real | Não | Não | Não |

A prévia utiliza sessionStorage e não altera a fase real do servidor. O tema e a posição do menu utilizam localStorage. A fase atual é development.

> [!WARNING]
> Bloqueio de rotas no cliente não constitui autorização. A produção real, quando autorizada, exigirá identidade, sessão e permissões verificadas no servidor. Não colocar credenciais no .env versionado nem em scripts públicos.

## Identidade visual

| Token | Cor |
|---|---|
| Navy | `#142D50` |
| Primary | `#2454B8` |
| Highlight | `#B52C39` |
| Fundo claro | `#F3F5F8` |
| Superfície | `#FFFFFF` |
| Texto | `#263345` |

A fonte principal é Inter, com fallback de sistema. Os estilos utilizam variáveis CSS; o tema escuro redefine os tokens de interface. As preferências podem ser ajustadas em Administração → Configurações → Aparência.

## Versionamento

A versão atual é 0.0.5; o marco inicial foi 0.0.0. A fonte central é configuracoes.js, com versões individuais em componentes/rotas.js e parâmetros de cache em index.html.

```bash
# Conferir coerência sem alterar arquivos
node scripts/versionar.js --check

# Incrementar patch e atualizar todas as páginas
node scripts/versionar.js --all

# Incrementar patch e atualizar apenas páginas selecionadas
node scripts/versionar.js usuario operacao
```

A identificação de páginas afetadas ainda é manual. Alterações exclusivamente documentais não incrementam a versão do aplicativo. Não confundir versão técnica com release formal.

## Agentes e governança

| Responsabilidade | Instruções | Entrega |
|---|---|---|
| Planejamento | [planejamento](agentes/planejamento.md) | Objetivos, riscos e critérios |
| Organização | [organização](agentes/organizacao.md) | Tarefas e dependências |
| Desenvolvimento | [desenvolvimento](agentes/desenvolvimento.md) | Implementação |
| Auditoria | [auditoria](agentes/auditoria.md) | Achados e evidências |
| Documentação | [documentação](agentes/documentacao.md) | Consolidação final autorizada |

```mermaid
flowchart TD
    P[Planejar] --> O[Organizar]
    O --> E[Executar]
    E --> A[Revisar]
    A --> Q{Correção necessária?}
    Q -->|Sim| E
    Q -->|Não| F[Aguardar encerramento autorizado]
    F --> D[Documentação consolidada]
```

Os agentes são instruções para pessoas e IAs, não processos autônomos instalados. Consulte [AGENTS.md](AGENTS.md) e [coordenação](agentes/AGENTS.md). Durante o desenvolvimento, decisões e evidências são comunicadas nas passagens e commits; o documentador permanece inativo. Este README é uma exceção expressamente solicitada para estabelecer a nova base.

## Auditoria inicial

**Escopo:** revisão estática do marco 0.0.0, branch main, commit [2c80993](https://github.com/encomendaszap-sudo/base/commit/2c809931cca42b782b35490b9e98c7120d7b43b0). Autoauditoria, não revisão independente. Não foram executados testes formais, servidor ou navegador.

| Área | Evidência | Parecer |
|---|---|---|
| Estrutura | Árvore de 46 arquivos; páginas e componentes separados | Coerente |
| Rotas | Registro central e 10 páginas | Coerente na leitura |
| Ambientes | Configuração, prévia e restrição visual | Implementação identificada |
| Versionamento | Configuração, cache e páginas em 0.0.0 | Coerente na leitura |
| Segurança | Lista de caminhos no servidor; autenticação demo | Não apto a dados privados |
| Interface | Tokens, janelas, foco e skeleton | Validação visual pendente |
| Testes | Seis casos em ambientes.test.js | Não executados |
| Publicação | Sem workflow independente no repositório | Pendente |

### Achados e pontos de atenção

| ID | Prioridade | Achado | Encaminhamento futuro |
|---|---|---|---|
| A01 | Alta para produção | Não existe autenticação ou autorização real | Implementar somente quando autorizado |
| A02 | Média | React e Babel dependem de CDN e conexão | Avaliar estratégia de dependências e disponibilidade |
| A03 | Média | Aviso de falha tem temporizador único na carga inicial; falhas posteriores podem não exibir recuperação | Avaliar recuperação por navegação |
| A04 | Média | Publicação independente ainda não configurada | Definir hospedagem autorizada |
| A05 | Média | Versionamento não identifica automaticamente consumidores afetados | Manter seleção explícita ou aprimorar futuramente |
| A06 | Baixa | Chaves globais e eventos exigem ordem e registro coerentes | Preservar contratos ao ampliar módulos |
| A07 | Baixa | Manifesto sem service worker | Não prometer funcionamento offline |

**Resultado:** estrutura adequada como base demonstrativa; validação funcional e liberação de produção permanecem pendentes. Nenhuma correção de código foi realizada nesta auditoria documental.

<details>
<summary><strong>Verificações disponíveis para etapa futura</strong></summary>

```bash
node --check server.js
node --check configuracoes.js
node --check theme.js
node scripts/versionar.js --check
node --test testes/ambientes.test.js
```

Os testes existentes abrangem resolução de rotas em quatro combinações de ambiente, entrada/saída da prévia e rejeição de transições inválidas. Os comandos acima são referências, não resultados de execução.

</details>

## Evolução

- [x] Transferência da base para repositório independente.
- [x] Reinício do versionamento em 0.0.0.
- [x] README inicial autorizado.
- [ ] Evolução funcional conforme prioridades do responsável.
- [ ] Publicação independente quando autorizada.
- [x] Primeira bateria de testes de ambiente e SQLite aprovada.
- [ ] Cobertura individual e integração remota.
- [ ] Consolidação documental no encerramento autorizado.

O [registro anterior](EVOLUCAO.md) foi preservado como histórico da origem; suas versões antigas não representam o versionamento atual. Não há previsão de migração de framework nesta etapa.

## Hospedagem

<!-- Seção reservada até definição do responsável. -->

---

<div align="center">

**Dotas Sistema Base** · Versão 0.0.5

[Repositório](https://github.com/encomendaszap-sudo/base) · [Código](https://github.com/encomendaszap-sudo/base/tree/main) · [Instruções](AGENTS.md)

</div>

## Dotas Core

[Dotas Core](servicos/dotas.js) é a biblioteca universal de serviços extensíveis (versão 1.0.0), compartilhável entre navegador e Node.js. O identificador público permanece `dotas`. O arquivo reúne código, documentação e instruções do agente. A integração com SQLite e AJAX ainda não foi realizada; o sistema Base mantém sua implementação atual.
