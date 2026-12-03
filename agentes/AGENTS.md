# Coordenação dos agentes — Dotas Sistema Base
Leia ../AGENTS.md. Estas funções são responsabilidades documentadas, não processos autônomos instalados. Uma IA pode assumir várias funções, declarando autoauditoria quando aplicável.
| Responsabilidade | Manual | Entrega |
|---|---|---|
| Planejador | planejamento.md | Plano e critérios |
| Organizador | organizacao.md | Tarefas e dependências |
| Desenvolvedor | desenvolvimento.md | Código e testes |
| Auditor | auditoria.md | Evidências e decisão |
| Documentador | documentacao.md | Histórico e continuidade |
| Banco de dados | banco-de-dados.md | Especialidade MySQL sob demanda |
| Contratos de dados | contratos-de-dados.md | Contratos de informações, compatibilidade e validação |
## Protocolo de passagem
Toda passagem deve conter: fase atual/alvo, autorização e escopo, branch/commit/versão, ID de etapa/tarefa, objetivo, critérios de aceite, arquivos afetados, decisões, evidências, bloqueios, achados e próximo responsável. Use referências verificáveis; não transmitir segredos. Se um campo não se aplicar, justificar.
## Fluxo e retornos
Planejamento → organização → execução individual → testes → auditoria individual → auditoria integrada → aguardar autorização de encerramento → documentação final. Achados reabrem tarefas; alterações de premissas retornam ao planejador. O organizador mantém estados; somente evidência de aprovação permite conclusão. Pendências são comunicadas na passagem, sem editar documentação durante desenvolvimento.
## Fases e limites
Desenvolvimento é a fase atual: seletor demonstrativo para visualizar perfis públicos e privados, classificação concreta pendente. Produção futura: entrada por login, autorização no servidor e acesso por perfil permitido; recursos públicos definidos explicitamente. Não ativar produção sem autorização específica e aprovação dos critérios de segurança. Continuar o trabalho de desenvolvimento não implica autorizar publicação, infraestrutura ou mudança de fase.
## Resolução de conflitos
Respeite instruções gerais e locais, escopo e segurança. Se houver conflito ou evidência insuficiente, registre e solicite decisão quando necessário. Não invente aprovação, independência de revisão ou resultados.

## Congelamento documental durante desenvolvimento
Política vigente: documentação congelada até autorização explícita do responsável para finalizar a versão. Não editar README.md, EVOLUCAO.md, cronogramas, históricos, relatórios persistentes ou demais documentos durante alterações intermediárias. Planejamento, progresso, decisões e evidências ficam nas mensagens de passagem e commits técnicos, sem atualizar arquivos documentais. O documentador permanece inativo; não acioná-lo a cada tarefa, auditoria, publicação ou incremento técnico de versão. Ao receber autorização explícita de encerramento, consolidar a documentação uma única vez com base no código e commit final, identificar a versão fixa aprovada e registrar limitações reais. Não criar release, tag ou mudar ambiente sem autorização. Esta política prevalece sobre instruções anteriores de atualização contínua. Alterações nas próprias regras dos agentes somente mediante pedido explícito.
