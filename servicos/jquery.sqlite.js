/* Dotas SQLite — versão do módulo 0.0.1. Contrato: servicos/README.md. Regras: servicos/AGENTS.md. */
self.jQuery={};
/* Dotas: extensão jQuery SQLite, armazenamento OPFS, sem fallback volátil. */
(function($){
'use strict';
if(!$) throw Error('jQuery indisponível');
let db, engine, opening, timer, running, name;
const requests=new Map(), uid=()=>crypto.randomUUID(), now=()=>new Date().toISOString();
const ident=s=>{if(typeof s!=='string'||!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(s)||s.startsWith('_dotas_')||s.startsWith('sqlite_'))throw Error('Identificador inválido');return '"'+s+'"';};
const exec=(sql,bind=[])=>{if(!db)throw Error('SQLite não inicializado');return db.exec({sql,bind,rowMode:'object',returnValue:'resultRows'});};
const tx=fn=>{exec('BEGIN IMMEDIATE');try{const v=fn();exec('COMMIT');return v;}catch(e){exec('ROLLBACK');throw e;}};
const json=JSON.stringify, parse=JSON.parse;
const rows=(table,filters={},options={})=>{const keys=Object.keys(filters||{}), bind=[];let sql='SELECT * FROM '+ident(table);if(keys.length)sql+=' WHERE '+keys.map(k=>{if(filters[k]===null)return ident(k)+' IS NULL';bind.push(filters[k]);return ident(k)+' = ?';}).join(' AND ');if(options.orderBy)sql+=' ORDER BY '+ident(options.orderBy)+(options.order==='DESC'?' DESC':' ASC');if(options.limit!==undefined){if(!Number.isSafeInteger(options.limit)||options.limit<0)throw Error('Limite inválido');sql+=' LIMIT ?';bind.push(options.limit);}return exec(sql,bind);};
const server=id=>{const r=exec('SELECT * FROM _dotas_servers WHERE id=?',[id])[0];if(!r)throw Error('Servidor inexistente');return {...parse(r.config),id:r.id};};
const targets=table=>exec('SELECT server_id FROM _dotas_links WHERE table_name=?',[table]).map(r=>r.server_id);
function enqueue(operation,table,id,data,dependencies=[]){ident(table);const op={operationId:uid(),operation,table,id,data,dependencies,createdAt:now()};for(const s of targets(table))exec('INSERT INTO _dotas_queue VALUES (?,?,?,?,?)',[op.operationId,s,json(op),'pending',null]);return op;}
function mutate(operation,table,id,data,remote=false){const t=ident(table);if(operation==='create'){data={...data,id:data.id||id||uid()};const keys=Object.keys(data);exec('INSERT INTO '+t+' ('+keys.map(ident).join(',')+') VALUES ('+keys.map(()=>'?').join(',')+')',keys.map(k=>data[k]));id=data.id;}else if(operation==='update'){if(Object.hasOwn(data,'id'))throw Error('ID imutável');const keys=Object.keys(data);if(!keys.length)throw Error('Alteração vazia');if(!rows(table,{id}).length)throw Error('Registro inexistente');exec('UPDATE '+t+' SET '+keys.map(k=>ident(k)+'=?').join(',')+' WHERE id=?',[...keys.map(k=>data[k]),id]);}else if(operation==='delete'){exec('DELETE FROM '+t+' WHERE id=?',[id]);}else throw Error('Operação inválida');if(!remote)enqueue(operation,table,id,data);return id;}
const api={
async init(database='dotas',options={}){if(!/^[a-zA-Z0-9_-]+$/.test(database))throw Error('Nome inválido');if(db){if(name!==database)throw Error('Banco já aberto');return api;}if(opening)return opening;opening=(async()=>{engine=await import('https://cdn.jsdelivr.net/npm/@sqlite.org/sqlite-wasm@3.50.4-build1/index.mjs').then(m=>m.default());const pool=await engine.installOpfsSAHPoolVfs({name:'dotas-'+database});db=new pool.OpfsSAHPoolDb('/'+database+'.sqlite3');name=database;exec('PRAGMA foreign_keys=ON');exec('CREATE TABLE IF NOT EXISTS _dotas_servers(id TEXT PRIMARY KEY,config TEXT NOT NULL); CREATE TABLE IF NOT EXISTS _dotas_links(table_name TEXT,server_id TEXT,PRIMARY KEY(table_name,server_id)); CREATE TABLE IF NOT EXISTS _dotas_queue(operation_id TEXT,server_id TEXT,payload TEXT,state TEXT,error TEXT,PRIMARY KEY(operation_id,server_id)); CREATE TABLE IF NOT EXISTS _dotas_cursor(server_id TEXT,table_name TEXT,cursor TEXT,PRIMARY KEY(server_id,table_name));');if(options.autoSync)api.startSync(options.interval||5000);return api;})();try{return await opening;}catch(e){db?.close();db=null;throw e;}finally{opening=null;}},
createTable(table,schema,options={}){const fields={id:'TEXT PRIMARY KEY',...schema};const defs=Object.entries(fields).map(([k,v])=>{if(!/^(TEXT|INTEGER|REAL|BLOB|NUMERIC)( PRIMARY KEY)?( NOT NULL)?$/i.test(v))throw Error('Tipo inválido');return ident(k)+' '+v;});return exec('CREATE TABLE IF NOT EXISTS '+ident(table)+' ('+defs.join(',')+')');},
updateTable(table,changes){return tx(()=>{for(const [k,v] of Object.entries(changes)){if(!/^(TEXT|INTEGER|REAL|BLOB|NUMERIC)$/i.test(v))throw Error('Tipo inválido');exec('ALTER TABLE '+ident(table)+' ADD COLUMN '+ident(k)+' '+v);}});},
dropTable(table){return tx(()=>{if(api.getQueue().some(x=>x.table===table)||targets(table).length)throw Error('Tabela vinculada ou pendente');exec('DROP TABLE '+ident(table));});},
listTables(){return exec("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE '_dotas_%' AND name NOT LIKE 'sqlite_%'").map(r=>r.name);},
describeTable(table){return exec('PRAGMA table_info('+ident(table)+')');},
create(table,data){return tx(()=>mutate('create',table,null,data));},
read:rows,update(table,id,changes){return tx(()=>mutate('update',table,id,changes));},
delete(table,id){return tx(()=>mutate('delete',table,id,null));},
count(table,filters){return rows(table,filters).length;},exists(table,filters){return rows(table,filters,{limit:1}).length>0;},
transaction(operations){return tx(()=>operations.map(o=>mutate(o.operation,o.table,o.id,o.data)));},
addServer(id,url,options={}){const u=new URL(url);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error('URL insegura');exec('INSERT INTO _dotas_servers VALUES (?,?)',[id,json({priority:1,enabled:true,...options,url:u.href})]);},
updateServer(id,changes){const old=server(id);if(changes.url){const u=new URL(changes.url);if(u.protocol!=='https:'&&!(u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname)))throw Error('URL insegura');}exec('UPDATE _dotas_servers SET config=? WHERE id=?',[json({...old,...changes,id}),id]);},
removeServer(id){return tx(()=>{if(api.getQueue({serverId:id}).length)throw Error('Servidor com pendências');exec('DELETE FROM _dotas_links WHERE server_id=?',[id]);exec('DELETE FROM _dotas_cursor WHERE server_id=?',[id]);exec('DELETE FROM _dotas_servers WHERE id=?',[id]);});},
listServers(){return exec('SELECT id FROM _dotas_servers').map(r=>server(r.id)).sort((a,b)=>a.priority-b.priority);},
enableServer(id){api.updateServer(id,{enabled:true});},disableServer(id){api.updateServer(id,{enabled:false});},checkServer(id){return api.checkConnection(id);},setServerPriority(id,priority){api.updateServer(id,{priority});},
setTableServers(table,serverIds){ident(table);return tx(()=>{for(const id of serverIds)server(id);exec('DELETE FROM _dotas_links WHERE table_name=?',[table]);for(const id of new Set(serverIds))exec('INSERT INTO _dotas_links VALUES (?,?)',[table,id]);});},
enqueue(operation,table,id,data,dependencies){return tx(()=>enqueue(operation,table,id,data,dependencies));},
getQueue(filters={}){return exec('SELECT * FROM _dotas_queue ORDER BY rowid').map(r=>({...parse(r.payload),serverId:r.server_id,state:r.state,error:r.error})).filter(r=>Object.entries(filters).every(([k,v])=>r[k]===v));},
async processQueue(serverId){return api.syncServer(serverId);},
retryOperation(operationId,serverId){exec("UPDATE _dotas_queue SET state='pending',error=NULL WHERE operation_id=? AND server_id=?",[operationId,serverId]);},
confirmOperation(operationId,serverId,response){if(response?.confirmed!==true||response.operationId!==operationId)throw Error('Confirmação inválida');exec('DELETE FROM _dotas_queue WHERE operation_id=? AND server_id=?',[operationId,serverId]);},
removeOperation(operationId){if(api.getQueue({operationId}).length)throw Error('Operação ainda não confirmada');},
getQueueStatus(serverId){const q=api.getQueue(serverId?{serverId}:{});return {pending:q.length,failed:q.filter(x=>x.state==='error').length};},
async sync(){if(running)return running;running=(async()=>{for(const s of api.listServers().filter(s=>s.enabled))await api.syncServer(s.id);})();try{return await running;}finally{running=null;}},
async syncServer(serverId){if(!server(serverId).enabled)return;await api.push(serverId);for(const r of exec('SELECT table_name FROM _dotas_links WHERE server_id=?',[serverId]))await api.pull(serverId,r.table_name);},
async syncTable(table,serverId){await api.push(serverId,{table});return api.pull(serverId,table);},
async push(serverId,options={}){for(const op of api.getQueue({serverId})){if(options.table&&op.table!==options.table)continue;try{const result=await api.sendOperation(serverId,op);api.confirmOperation(op.operationId,serverId,result);}catch(e){exec("UPDATE _dotas_queue SET state='error',error=? WHERE operation_id=? AND server_id=?",[String(e.message||e),op.operationId,serverId]);break;}}},
async pull(serverId,table,filters={}){const cursor=exec('SELECT cursor FROM _dotas_cursor WHERE server_id=? AND table_name=?',[serverId,table])[0]?.cursor||null;const result=await api.receiveUpdates(serverId,table,cursor);if(!Array.isArray(result.operations)||typeof result.cursor!=='string')throw Error('Resposta inválida');return tx(()=>{apply(serverId,result.operations);exec('INSERT INTO _dotas_cursor VALUES (?,?,?) ON CONFLICT(server_id,table_name) DO UPDATE SET cursor=excluded.cursor',[serverId,table,result.cursor]);});},
applyRemote(serverId,operations){return tx(()=>apply(serverId,operations));},
startSync(interval=5000){api.stopSync();timer=setInterval(()=>api.sync().catch(e=>console.warn('SQLite sync:',e.message)),Math.max(1000,interval));},stopSync(){clearInterval(timer);timer=null;},
getSyncStatus(serverId){return {...api.getQueueStatus(serverId),automatic:!!timer};},
request(serverId,method,endpoint,data,options={}){const s=server(serverId),requestId=options.requestId||uid();const url=new URL(endpoint,s.url.endsWith('/')?s.url:s.url+'/');if(url.origin!==new URL(s.url).origin)throw Error('Destino inválido');return self.dotasRequest({requestId,url:url.href,method,data,timeout:options.timeout||15000});},
sendOperation(serverId,operation){return api.request(serverId,'POST','operations',operation);},sendBatch(serverId,operations){return api.request(serverId,'POST','operations/batch',{operations});},
receiveUpdates(serverId,table,cursor){return api.request(serverId,'GET','updates',{table,cursor});},checkConnection(serverId){return api.request(serverId,'GET','health');},abortRequest(requestId){self.postMessage({abort:requestId});},
backup(){return new Blob([engine.capi.sqlite3_js_db_export(db.pointer)],{type:'application/x-sqlite3'});},
async restore(file,options={}){if(!options.confirm)throw Error('Confirmação obrigatória');if(api.getQueue().length)throw Error('Fila pendente');throw Error('Restauração OPFS requer fechamento e validação externa; não habilitada nesta versão');},
checkIntegrity(){return exec('PRAGMA integrity_check');},optimize(){exec('PRAGMA optimize');},getStorageInfo(){return navigator.storage.estimate();}
};
function apply(serverId,operations){for(const op of operations){if(!targets(op.table).includes(serverId))throw Error('Tabela não vinculada');if(api.getQueue().some(q=>q.table===op.table&&q.id===op.id))throw Error('Alteração local pendente');if(op.operation==='create'&&rows(op.table,{id:op.id}).length)throw Error('Registro remoto já existe');mutate(op.operation,op.table,op.id,op.data,true);}}
$.sqlite=Object.freeze(api);
})(self.jQuery);

const pending=new Map();let seq=0;
self.dotasRequest=options=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});self.postMessage({network:id,options});});
self.onmessage=async ({data:m})=>{if(m.networkResult){const p=pending.get(m.networkResult);pending.delete(m.networkResult);if(p)m.error?p.reject(Error(m.error)):p.resolve(m.value);return;}try{const fn=self.jQuery.sqlite[m.method];if(typeof fn!=='function')throw Error('Método inválido');let value=await fn(...m.args);if(m.method==='init')value=true;self.postMessage({id:m.id,value});}catch(e){self.postMessage({id:m.id,error:e.message});}};
