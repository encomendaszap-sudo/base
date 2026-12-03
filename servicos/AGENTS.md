# AGENTS.md — Serviço SQLite / jQuery

## Escopo e fonte de verdade
Leia ../AGENTS.md, README.md desta pasta e os dois arquivos JS integralmente antes de alterar o módulo. Este arquivo rege todas as alterações em servicos/. A documentação local deve refletir o código real, distinguindo proposta, implementação e validação. Não criar cronogramas ou agentes adicionais.

## Contrato arquitetural aprovado
- SQLite WASM persistente no navegador (OPFS), Worker dedicado, fachada assíncrona $.sqlite, jQuery AJAX para comunicação HTTP. React permanece responsável pela interface.
- Local-first: toda mutação de negócio passa pelo SQLite antes de transmissão. Gravação e inclusão na fila na mesma transação; falha reverte ambas.
- ID permanente; CREATE explícito; UPDATE somente campos solicitados; DELETE por ID; READ local ou consulta remota para sincronização. Nunca converter UPDATE inexistente em CREATE. Não introduzir hash ou revisão de registros sem autorização.
- Fila universal CRUD persistente, com identificador único da operação, destino, tabela, registro, dados, dependências, data e estado. Cada destino confirma individualmente; remover somente a entrada confirmada após gravação efetiva. Não descartar falhas ou pendências ao desativar/remover servidor. Retentativas devem preservar o ID da operação.
- Múltiplos servidores configuráveis, prioridade e vínculos por tabela. Autoridade entre destinos ainda não definida. Não presumir replicação nem implementar MySQL ou endpoints reais sem autorização.
- Recebimento remoto não gera nova fila. Preservar alterações locais pendentes, impedir ciclos e tratar conflitos de mesmo campo conforme regras do software. Dependências devem respeitar ordem e atomicidade.
- Permissões, validações de negócio e deduplicação definitiva são responsabilidades do servidor. Não aceitar SQL arbitrário do cliente, não expor credenciais, não usar dados privados em ambiente demonstrativo.
- Não substituir OPFS por armazenamento volátil silenciosamente. Não prometer funcionamento offline integral sem testar recarga e dependências.
- Preservar as 49 assinaturas públicas catalogadas em README.md. Alterações incompatíveis exigem autorização. Não confundir função exposta com funcionalidade validada.

## Manutenção e versão própria
Versão inicial do módulo: 0.0.1, registrada em README.md e nos cabeçalhos dos dois arquivos JS. A cada alteração funcional ou correção do módulo, incrementar sua versão própria (patch para correção, minor para adição compatível; major somente mediante autorização de quebra). Atualizar ambos os cabeçalhos, README local, referências de cache do Worker e versão/cache global conforme regras do projeto. A versão do módulo é independente da versão geral. Alterações exclusivamente documentais não incrementam versão funcional.
A cada alteração, atualizar imediatamente a documentação local: assinaturas, parâmetros, retornos, efeitos, erros, invariantes, limitações, exemplos e evidências de testes afetados. Registrar mudanças na seção de histórico local. Esta manutenção documental do módulo é expressamente autorizada pelo responsável, mesmo durante desenvolvimento; não implica liberar outros documentos congelados.
Antes de concluir, conferir código e documentação, executar testes disponíveis e registrar os não executados. Não afirmar validação sem evidência. Não alterar infraestrutura, fase, outros módulos ou autenticação fora do escopo autorizado.
