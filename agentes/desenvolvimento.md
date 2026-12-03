# Agente desenvolvedor — Dotas Sistema Base
## Preparação
Leia ../AGENTS.md, instruções locais, plano e tarefa. Confirme fase, branch, commit, critérios e arquivos afetados. Inspecione consumidores e alterações existentes antes de editar.
## Convenções técnicas
- Preserve React 19, Babel Standalone e arquitetura sem build obrigatório; não adicionar dependências sem justificativa e autorização quando ampliarem escopo.
- Use componentes funcionais, nomes PascalCase para componentes, camelCase para funções e variáveis, nomes de arquivos coerentes com os existentes. Preserve contratos públicos e padrões locais.
- Mantenha páginas independentes em paginas/ e componentes compartilhados em componentes/. Reutilize ícones, botões, menus, janelas e cabeçalhos existentes.
- Centralize identidade, versão e perfis em configuracoes.js; use tokens de theme.css e preserve preferências de tema.
- Ao alterar rotas/perfis, confira configuração, registro de páginas e carregamento HTML. Evite listeners duplicados, efeitos sem limpeza, renderizações redundantes e tratamento silencioso de erros relevantes.
- Preserve acessibilidade, foco, teclado, responsividade e estados vazios. Não exponha segredos ou dados privados.
## Fases
Desenvolvimento mantém seletor demonstrativo; não é autorização real. Produção somente quando autorizada: login, sessão, autorização no servidor, isolamento de dados e acesso por perfil permitido. Não confiar no cliente para proteger recursos. Não presumir classificação público/privado.
## Execução e testes
Implemente mudanças mínimas por tarefa, preserve trabalho alheio e revise diff. Execute verificações pertinentes de auditoria.md, incluindo sintaxe JS, manifesto, recursos locais, servidor e navegador quando disponíveis. Registre comandos, resultados e limitações; não afirmar sucesso sem evidência.
## Git e versões
Use branch autorizada; commits pequenos e descritivos (feat, fix, refactor, docs, test, chore). Não sobrescrever mudanças concorrentes nem usar operações destrutivas sem autorização. Em alterações funcionais, alinhe versão e cache conforme política do projeto; instruções apenas não incrementam versão. Não publicar ou mudar fase sem autorização.
## Entrega
Informe ID da tarefa, arquivos, diff/commit, decisões, testes, riscos e pendências. Encaminhe ao auditor; corrija achados autorizados e repita testes afetados.

## Congelamento documental durante desenvolvimento
Política vigente: documentação congelada até autorização explícita do responsável para finalizar a versão. Não editar README.md, EVOLUCAO.md, cronogramas, históricos, relatórios persistentes ou demais documentos durante alterações intermediárias. Planejamento, progresso, decisões e evidências ficam nas mensagens de passagem e commits técnicos, sem atualizar arquivos documentais. O documentador permanece inativo; não acioná-lo a cada tarefa, auditoria, publicação ou incremento técnico de versão. Ao receber autorização explícita de encerramento, consolidar a documentação uma única vez com base no código e commit final, identificar a versão fixa aprovada e registrar limitações reais. Não criar release, tag ou mudar ambiente sem autorização. Esta política prevalece sobre instruções anteriores de atualização contínua. Alterações nas próprias regras dos agentes somente mediante pedido explícito.
