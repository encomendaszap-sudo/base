const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try {
 const context=await browser.newContext();
 const page=await context.newPage();
 page.on('console',m=>console.log('browser:',m.text()));
 page.on('pageerror',e=>console.error(e));
 await page.goto('http://127.0.0.1:3000');
 await page.waitForFunction(()=>!!window.jQuery?.sqlite);
 const run=async(name,fn)=>{await fn();console.log('PASS:',name);};
 const call=(method,...args)=>page.evaluate(([m,a])=>window.jQuery.sqlite[m](...a),[method,args]);
 await run('78 funções e inicialização OPFS',async()=>{assert.equal(await page.evaluate(()=>Object.keys(jQuery.sqlite).length),78);await call('init','ci_sqlite');});
 const migration={id:'001',name:'Clientes',dependencies:[],up:[{action:'createTable',table:'clientes',schema:{nome:'TEXT'}}],down:[{action:'dropTable',table:'clientes'}]};
 await run('migração inicial e idempotência',async()=>{await call('registerMigration',migration);assert.deepEqual(await call('migrate'),['001']);assert.deepEqual(await call('migrate'),[]);});
 let id;
 await run('CRUD',async()=>{id=await call('create','clientes',{nome:'Teste'});await call('update','clientes',id,{nome:'Alterado'});assert.equal((await call('read','clientes',{id}))[0].nome,'Alterado');assert.equal(await call('count','clientes'),1);assert.equal(await call('exists','clientes',{id}),true);});
 await run('migração dependente e preservação',async()=>{await call('registerMigration',{id:'002',name:'Telefone',dependencies:['001'],up:[{action:'addColumn',table:'clientes',column:'telefone',type:'TEXT'}],down:[{action:'removeColumn',table:'clientes',column:'telefone'}]});assert.deepEqual(await call('migrate'),['002']);assert.equal((await call('read','clientes',{id}))[0].nome,'Alterado');await assert.rejects(call('rollbackMigration','001',{confirmDestructive:true}));});
 await run('transação revertida',async()=>{await assert.rejects(call('transaction',[{operation:'create',table:'clientes',data:{nome:'Temporário'}},{operation:'update',table:'clientes',id:'inexistente',data:{nome:'x'}}]));assert.equal(await call('count','clientes'),1);});
 await run('persistência após recarga',async()=>{await page.reload();await page.waitForFunction(()=>!!window.jQuery?.sqlite);await call('init','ci_sqlite');assert.equal((await call('read','clientes',{id}))[0].nome,'Alterado');assert.deepEqual(await call('getSchemaVersion'),['001','002']);});
 await run('rollback e integridade',async()=>{await assert.rejects(call('rollback',1));await call('rollback',1,{confirmDestructive:true});assert.deepEqual(await call('getSchemaVersion'),['001']);assert.equal(await call('count','clientes'),1);assert.ok((await call('checkIntegrity')).every(r=>Object.values(r)[0]==='ok'));});
 await run('fila e proteção estrutural',async()=>{await call('addServer','teste','http://localhost:9999');await call('setTableServers','clientes',['teste']);await call('update','clientes',id,{nome:'Fila'});assert.equal((await call('getQueue')).length,1);await assert.rejects(call('addColumn','clientes','extra','TEXT'));await assert.rejects(call('removeServer','teste'));});
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
