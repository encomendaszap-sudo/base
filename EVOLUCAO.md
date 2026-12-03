# Plano de evolução — Base

Referência: auditoria v1.0.369. Ambiente de desenvolvimento. Sem migração ou novas dependências nesta etapa.

| ID | Tarefa | Estado | Aceite |
|---|---|---|---|
| E01-T01 | Alinhar documentação e regras | Revisão estática realizada | Fluxos e limites coerentes com código |
| E01-T02 | Padronizar componentes e CSS | Em auditoria | Sem regressões de interface |
| E02-T01 | Validar três modos de ambiente | Em auditoria | Rotas e controles corretos nos três modos |
| E03-T01 | Automatizar versionamento | Em auditoria | Versões coerentes e verificáveis |
| E04-T01 | Testes automatizados | Adiado pelo responsável | Rotas, ambientes e recursos verificados |
| E05-T01 | Migração de repositório | Adiada pelo responsável | Destino e publicação aprovados |
| E06-T01 | Auditoria integrada | Adiada pelo responsável | Evidências e pendências registradas |

Ciclo por tarefa: planejamento, organização, execução, auditoria, correção e documentação. Não marcar concluído sem evidência. Autenticação real e dados privados permanecem fora do escopo atual.

## Registro
- v1.0.370: layout compartilhado dos quatro perfis, mantendo arquivos independentes. Validação visual pendente; CSS ainda em revisão.

- v1.0.371: removidas regras do menu antigo e declarações CSS redundantes; validação visual pendente.

- v1.0.372: transição de prévia valida modo, limpa a sessão ao sair e atualiza hash antes de recarregar. Testes automatizados adicionados; execução pendente.

- v1.0.373: ferramenta nativa de versionamento com atualização conjunta de configuração, cache HTML e páginas selecionadas; execução e integração CI pendentes.

- v1.0.374: fallback de carregamento, aviso de falha da prévia, classificação do painel e opção --all para impacto compartilhado. Revisão estática; sem testes formais.
