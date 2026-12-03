# Serviço SQLite — extensão jQuery

Versão própria do módulo: **0.0.1** (independente da versão geral). Ambiente: desenvolvimento. Estado: implementação inicial, não validada em navegador. Não utilizar dados privados reais.

## Manutenção obrigatória

As regras de trabalho para IAs estão em [AGENTS.md](AGENTS.md). Ler antes de editar. Cada mudança funcional exige atualização da versão própria, cabeçalhos, cache e documentação local no mesmo trabalho. O catálogo abaixo é o contrato público; limitações não devem ser ocultadas.

## Arquitetura

Interface React → $.sqlite → Worker dedicado → SQLite WASM / OPFS → fila CRUD → jQuery AJAX → servidores → MySQL (futuro).

O serviço é importado por index.html após jQuery 3.7.1. A fachada está em [sqlite-client.js](sqlite-client.js) e o núcleo em [jquery.sqlite.js](jquery.sqlite.js). A inicialização é explícita; todas as chamadas da fachada retornam Promise. Não há hash nem revisão de registros. UPDATE envia apenas os campos solicitados. IDs são permanentes. O armazenamento OPFS depende de navegador compatível e contexto seguro; não há fallback volátil.

## API proposta e exposta (49 funções)

```js
// Banco
$.sqlite.init(database, options)
$.sqlite.createTable(table, schema, options)
$.sqlite.updateTable(table, changes)
$.sqlite.dropTable(table)
$.sqlite.listTables()
$.sqlite.describeTable(table)
// CRUD
$.sqlite.create(table, data)
$.sqlite.read(table, filters, options)
$.sqlite.update(table, id, changes)
$.sqlite.delete(table, id)
$.sqlite.count(table, filters)
$.sqlite.exists(table, filters)
$.sqlite.transaction(operations)
// Servidores
$.sqlite.addServer(id, url, options)
$.sqlite.updateServer(id, changes)
$.sqlite.removeServer(id)
$.sqlite.listServers()
$.sqlite.enableServer(id)
$.sqlite.disableServer(id)
$.sqlite.checkServer(id)
$.sqlite.setServerPriority(id, priority)
$.sqlite.setTableServers(table, serverIds)
// Fila
$.sqlite.enqueue(operation, table, id, data, dependencies)
$.sqlite.getQueue(filters)
$.sqlite.processQueue(serverId)
$.sqlite.retryOperation(operationId, serverId)
$.sqlite.confirmOperation(operationId, serverId, response)
$.sqlite.removeOperation(operationId)
$.sqlite.getQueueStatus(serverId)
// Sincronização
$.sqlite.sync()
$.sqlite.syncServer(serverId)
$.sqlite.syncTable(table, serverId)
$.sqlite.push(serverId, options)
$.sqlite.pull(serverId, table, filters)
$.sqlite.applyRemote(serverId, operations)
$.sqlite.startSync(interval)
$.sqlite.stopSync()
$.sqlite.getSyncStatus(serverId)
// AJAX
$.sqlite.request(serverId, method, endpoint, data, options)
$.sqlite.sendOperation(serverId, operation)
$.sqlite.sendBatch(serverId, operations)
$.sqlite.receiveUpdates(serverId, table, cursor)
$.sqlite.checkConnection(serverId)
$.sqlite.abortRequest(requestId)
// Manutenção
$.sqlite.backup(options)
$.sqlite.restore(file, options)
$.sqlite.checkIntegrity()
$.sqlite.optimize()
$.sqlite.getStorageInfo()
```

As assinaturas acima representam a interface pretendida. Alguns parâmetros ainda não têm efeito no núcleo: opções de criação de tabela, filtros de pull e opções de backup. restore rejeita a operação nesta versão. updateTable somente adiciona colunas de tipos básicos.

## Exemplo de teste manual (dados fictícios)

Execute node server.js e abra http://127.0.0.1:3000. No console do navegador:

```js
await $.sqlite.init("dotas_teste", {autoSync:false});
await $.sqlite.createTable("pedidos", {cliente:"TEXT", status:"TEXT", valor:"REAL"});
const id = await $.sqlite.create("pedidos", {cliente:"Teste",status:"pendente",valor:50});
await $.sqlite.update("pedidos",id,{status:"coletado"});
await $.sqlite.read("pedidos",{id});
await $.sqlite.checkIntegrity();
```

Recarregue a página, inicialize o mesmo banco e consulte novamente. Este roteiro ainda não foi executado. Sem vínculo a servidor, os registros são exclusivamente locais.

## Fila e comunicação

Tabelas internas: _dotas_servers, _dotas_links, _dotas_queue, _dotas_cursor. Cada destino possui uma entrada de fila própria, com ID de operação, servidor, payload, estado e erro. CREATE, UPDATE e DELETE locais são gravados na mesma transação da fila. READ consulta localmente; consultas remotas usam pull/receiveUpdates, não são enfileiradas automaticamente. Confirmação exige confirmed:true e operationId correspondente; remove apenas a entrada do destino confirmado. Falhas permanecem na fila. Atualizações remotas não geram novas operações.

Contrato HTTP preliminar, ainda sem servidor implementado:
- POST operations: operação individual.
- POST operations/batch: conjunto de operações.
- GET updates: table e cursor; resposta com operations e cursor.
- GET health: disponibilidade.

O servidor futuro deverá validar permissões, contratos e dependências, executar transações e deduplicar IDs de operação. O modelo de autoridade entre servidores ainda não está definido.

## Pontos para revisão do código

- Validar carregamento real do pacote SQLite WASM e abertura OPFS, persistência após recarga e concorrência entre abas.
- Verificar transações, rollback, IDs, validação de tipos e alterações parciais.
- Dependências são armazenadas, mas ainda não há execução garantida por ordem de dependências entre servidores nem envio transacional de grupos.
- Evitar sincronizações concorrentes por servidor, duplicação de operações remotas e bloqueio de outros destinos quando um falha.
- Resolver conflito de campos iguais e conciliação de alterações remotas com pendências locais; o código atual bloqueia aplicação remota do registro pendente.
- Definir carga inicial de registros ao vincular servidor, consultas remotas e datas automáticas de controle (ainda não implementadas nos registros).
- Revisar segurança do transporte, configuração de servidores, confirmação de gravação e validação de contratos.
- Implementar restauração segura de backup; validar exportação e integridade.
- Testar disponibilidade offline da aplicação completa: scripts CDN e ausência de service worker impedem garantir recarga offline.
- Executar testes de regressão e versionamento. O cache do Worker está fixado em 0.0.1 e precisa acompanhar futuras versões.

Nenhum teste de navegador ou integração MySQL foi executado. Não há autorização real nem publicação de produção. A documentação descreve o estado inicial e não constitui aceite técnico.

## Histórico do módulo

- 0.0.1 — implementação inicial das 49 assinaturas, Worker, fila e AJAX; validação prática pendente. Regras locais de manutenção e versionamento estabelecidas.
