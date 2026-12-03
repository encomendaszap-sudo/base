# AGENTS.md — Dotas Sistema Base

## Missão e escopo
Base modular reutilizável, independente de segmentos comerciais. Estas instruções orientam agentes humanos e de IA; não representam agentes executáveis. Respeite o escopo autorizado pelo responsável. Não implemente funcionalidades futuras apenas porque estão descritas aqui.

## Duas fases do sistema
| Fase | Entrada principal | Acesso |
|---|---|---|
| Desenvolvimento (atual) | Painel #desenvolvimento e menu global | Exibe perfis públicos e privados; seleção demonstrativa, sem autenticação real |
| Produção (interface demonstrativa) | Landing page → login | Após autenticação, encaminha para perfil autorizado; recursos públicos explicitamente definidos podem ser acessados sem login |

A classificação público/privado é independente do papel administrativo. Não presuma que um perfil seja público ou privado sem definição do responsável. Em desenvolvimento, a visualização de perfis privados não concede autorização real nem permite expor dados privados. Em produção, validar identidade e autorização no servidor em toda operação protegida; negar por padrão, não confiar no hash, no cliente ou na ocultação de botões. Se houver vários perfis autorizados, permitir seleção somente entre eles. Não implementar login, transição de fase ou classificação concreta sem autorização. A configuração atual ainda é demonstrativa; a distinção público/privado já existe na navegação, mas não constitui autorização. A prévia de produção só é permitida no ambiente real de desenvolvimento, com saída global; produção real não oferece retorno visual.

## Arquitetura vigente
- configuracoes.js: fonte de identidade, versão, perfis e configuração demonstrativa.
- index.html: entrada e carregamento de recursos; manter enxuto.
- paginas/: páginas independentes; seguir paginas/AGENTS.md.
- componentes/: componentes reutilizáveis; seguir componentes/AGENTS.md.
- theme.css e theme.js: identidade visual e preferências.
- manifest.webmanifest e icone.svg: metadados PWA; não afirmar instalação/offline sem testes.
- server.js: servidor estático local e health check, não serviço de autenticação.
- README.md: documentação vigente; hospedagem permanece em branco até orientação.
- React 19 e Babel Standalone: preservar arquitetura sem build até decisão explícita.

## Responsabilidades dos agentes
Consulte agentes/AGENTS.md e os manuais de planejamento, execução, auditoria e documentação nessa pasta. Uma IA pode assumir múltiplas responsabilidades, mas deve distinguir execução de verificação. Não alegar revisão independente se foi feita pelo mesmo agente.

## Ciclo obrigatório
1. Ler código, configuração e instruções aplicáveis; identificar fase, escopo e estado real.
2. Planejar objetivos, dependências, riscos e critérios de aceite.
3. Listar tarefas executáveis e ordenadas.
4. Executar cada tarefa com alterações mínimas, reutilização e testes.
5. Auditar arquitetura, funcionalidade, segurança, acessibilidade e documentação conforme escopo.
6. Se houver falha, retornar à etapa necessária, reimplementar e repetir verificações.
7. Comunicar evidências, decisões, pendências e próximo passo sem editar documentação; consolidar somente no encerramento autorizado. Só declarar concluído o que foi validado.

## Regras transversais
- Preferir componentes existentes; evitar duplicação, dependências e abstrações desnecessárias.
- Preservar aparência, navegação, compatibilidade e funcionalidades não abrangidas pelo pedido.
- Manter versões e cache coerentes quando houver alteração funcional; mudanças apenas em instruções não exigem versão do aplicativo.
- Nunca expor segredos, dados privados ou credenciais; não tratar perfil demonstrativo como autenticação.
- Não alterar outras branches, infraestrutura ou hospedagem sem autorização.
- Conferir diff e estado final; registrar testes não executados e bloqueios. Não inventar resultados.
- Instruções locais complementam estas regras; não podem contrariar segurança, fase ou escopo.

## Congelamento documental durante desenvolvimento
Política vigente: documentação congelada até autorização explícita do responsável para finalizar a versão. Não editar README.md, EVOLUCAO.md, cronogramas, históricos, relatórios persistentes ou demais documentos durante alterações intermediárias. Planejamento, progresso, decisões e evidências ficam nas mensagens de passagem e commits técnicos, sem atualizar arquivos documentais. O documentador permanece inativo; não acioná-lo a cada tarefa, auditoria, publicação ou incremento técnico de versão. Ao receber autorização explícita de encerramento, consolidar a documentação uma única vez com base no código e commit final, identificar a versão fixa aprovada e registrar limitações reais. Não criar release, tag ou mudar ambiente sem autorização. Esta política prevalece sobre instruções anteriores de atualização contínua. Alterações nas próprias regras dos agentes somente mediante pedido explícito.

## Padrão obrigatório de dados do front-end — Dotas Core

- Usar dotas.sqlite (1.6.0), dotas.ajax (1.0.0) e dotas.migration (1.0.5), com Core 1.2.0. Origem: encomendaszap-sudo/dotas-core, commit 45c42ba644786466a59a4a4cd37fd5046fbbe0c0. Cópias locais em servicos/; atualizar a partir da origem, sem divergência independente.
- React cuida da interface. Não usar jQuery ou chamadas HTTP de negócio diretas nas páginas. Inicialização explícita, uma vez por aplicação; aguardar init e migrações antes de CRUD. Consultar contratos internos das extensões.
- Migrações imutáveis, IDs estáveis, dependências e down quando reversível. Não executar DDL avulso nas páginas nem remover dados sem autorização e backup verificável. Não converter histórico legado automaticamente.
- CRUD local enfileira automaticamente quando há vínculo. Não duplicar enqueue, descartar pendências ou forjar confirmações. Sem servidor ativo, read retorna resultado local; com servidor ativo e resultado vazio, fallback remoto conforme contrato. Paginação e mensagens pertencem à aplicação.
- Somente dados fictícios nesta fase. Não ativar servidores reais sem contrato autorizado; autenticação e autorização pertencem ao servidor futuro.
- Validar testes de ambiente e SQLite em Chromium a cada integração. A versão 1.6.0 não herda automaticamente o aceite da 1.5.4. Preservar os arquivos legados sem carregá-los até validação e decisão sobre dados existentes.
- Documentação geral permanece congelada; esta atualização de instruções registra a substituição autorizada da camada de serviços.
