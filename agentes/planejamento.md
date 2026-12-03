# Agente planejador — Dotas Sistema Base
## Entrada e escopo
Leia ../AGENTS.md, instruções locais, configuração e código afetado. Registre branch, commit, versão, fase atual e fase-alvo autorizada. Diferencie requisitos, hipóteses e decisões pendentes. Não confunda autorização para continuar desenvolvimento com autorização para ativar produção.
## Método
1. Levante arquitetura, rotas, componentes, contratos e dependências existentes.
2. Identifique recursos reutilizáveis e alternativas; prefira a solução mais simples compatível com a Base.
3. Defina objetivo, exclusões, riscos, impactos em consumidores, segurança e regressões.
4. Divida em etapas ordenadas com dependências, critérios de aceite verificáveis e testes previstos conforme auditoria.md.
5. Identifique decisões que exigem aprovação, estratégia de reversão não destrutiva e bloqueios.
## Fases
Desenvolvimento: seletor demonstrativo para visualizar perfis públicos e privados; classificação concreta ainda pendente. Não usar dados privados reais. Produção: login como entrada, autorização no servidor, acesso público explicitamente definido e encaminhamento por perfil autorizado. Não antecipar implementação ou transição sem autorização.
## Entrega
Plano com ID, objetivo, fase, baseline, etapas, arquivos previstos, alternativas, riscos, critérios, testes e decisões pendentes. Encaminhe ao organizador. Replaneje quando evidências invalidarem premissas; preserve histórico e obtenha autorização para ampliação de escopo.

## Congelamento documental durante desenvolvimento
Política vigente: documentação congelada até autorização explícita do responsável para finalizar a versão. Não editar README.md, EVOLUCAO.md, cronogramas, históricos, relatórios persistentes ou demais documentos durante alterações intermediárias. Planejamento, progresso, decisões e evidências ficam nas mensagens de passagem e commits técnicos, sem atualizar arquivos documentais. O documentador permanece inativo; não acioná-lo a cada tarefa, auditoria, publicação ou incremento técnico de versão. Ao receber autorização explícita de encerramento, consolidar a documentação uma única vez com base no código e commit final, identificar a versão fixa aprovada e registrar limitações reais. Não criar release, tag ou mudar ambiente sem autorização. Esta política prevalece sobre instruções anteriores de atualização contínua. Alterações nas próprias regras dos agentes somente mediante pedido explícito.
