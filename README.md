# Dotas Sistema Base

Plataforma modular de interface reutilizável. Versão definida em `configuracoes.js`.

## Arquitetura
- React 19 e Babel Standalone, sem etapa de build.
- `configuracoes.js`: identidade, versão, tema inicial, perfis e modo demonstrativo.
- `componentes/`: 11 componentes JSX e um registro de rotas.
- `paginas/`: telas independentes.
- `theme.css` e `theme.js`: tokens visuais e preferências.
- `manifest.webmanifest`: metadados PWA; instalação e offline não garantidos.
- `server.js`: servidor estático local e GET /api/health.

## Rotas
| Rota hash | Página |
|---|---|
| #desenvolvimento (alias #publico/home) | home.jsx |
| #publico/landing | landing.jsx |
| #publico/login | login.jsx |
| #publico/cadastro | cadastro.jsx |
| #acesso | acesso.jsx |
| #perfil/usuario | usuario.jsx |
| #perfil/operacao | operacao.jsx |
| #perfil/gestao | gestao.jsx |
| #perfil/administracao | administracao.jsx |
| #perfil/administracao/configuracoes | configuracoes.jsx |

O registro único de hashes está em `componentes/rotas.js`; o renderizador está em `componentes/paginas.jsx`. URLs vazias ou inválidas são normalizadas para a entrada do ambiente. Rotas demonstrativas privadas são bloqueadas na interface em produção, sem substituir autorização real. Novas páginas devem ser registradas no carregamento HTML e no registro BasePageComponents; novos perfis são definidos em configuracoes.js. Janelas são geridas em componentes/janelas.jsx.

## Ambiente
`.env` contém exclusivamente APP_ENV=development (configuração pública, nunca inserir segredos nesse arquivo versionado). APP_ENV do processo tem precedência. `ambiente.js` gera somente a fase pública; GitHub Pages gera ambiente-publico.js durante publicação e server.js serve a configuração localmente. Em production, entrada landing page, seguida de login demonstrativo. Rotas privadas e ferramentas de desenvolvimento ficam ocultas. Em development, a prévia de produção é isolada por sessão e oferece saída global. Não há autenticação real; não usar dados privados.

## Desenvolvimento
O botão flutuante global em `componentes/desenvolvimento.jsx` permite arrastar, navegar pelas páginas públicas e perfis demonstrativos privados, recarregar e restaurar posição. A fase atual é `development`; a Home apresenta versão, arquitetura, contagens e estado da autenticação. Login e cadastro são páginas reservadas, sem coleta de dados. O modo visual de produção está implementado; ocultar o botão não protege rotas.

## Autenticação
A seleção de perfis é demonstrativa, sem credenciais, sessão autenticada ou autorização real. Não usar como controle de acesso a dados privados.

## Execução local
`node server.js` e abra http://127.0.0.1:3000. React, Babel e fontes dependem de acesso à internet.

## Versionamento
`node scripts/versionar.js --check` verifica coerência. `node scripts/versionar.js --all` incrementa todas as páginas quando uma alteração compartilhada afeta toda a interface; para impacto localizado, informe as chaves das páginas. A seleção de impacto ainda depende do responsável.

## Evolução
Consulte [o plano de evolução](EVOLUCAO.md) para tarefas, critérios de aceite e pendências.

## Hospedagem

