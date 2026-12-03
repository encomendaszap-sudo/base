const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
function boot(phase,preview){
 const store=new Map(preview?[['dotas.base.preview','production']]:[]);
 const window={DotasEnvironment:{phase}};
 let reloads=0, destination;
 const ctx=vm.createContext({window,URL,sessionStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},location:{href:'https://example.test/base/',reload:()=>reloads++},history:{replaceState:(_,__,url)=>destination=url}});
 vm.runInContext(read('configuracoes.js'),ctx);
 vm.runInContext(read('componentes/rotas.js'),ctx);
 return {window,store,reloads:()=>reloads,destination:()=>destination};
}
for(const [phase,preview,expected] of [['development',false,'development'],['development',true,'production'],['production',true,'production'],[undefined,false,'production']]){
 test('ambiente '+phase+' preview='+preview,()=>{
 const {window:w}=boot(phase,preview);
 assert.equal(w.DotasConfig.phase,expected);
 assert.equal(w.DotasConfig.previewProduction,phase==='development'&&preview);
 assert.equal(w.DotasRoutes.resolve('').hash,expected==='development'?'#desenvolvimento':'#publico/landing');
 for(const r of w.DotasRoutes.routes)assert.equal(w.DotasRoutes.resolve(r.hash).hash,r.private&&expected==='production'?'#publico/landing':r.hash);
 });
}
test('entrada e saída da prévia',()=>{
 const a=boot('development',false);
 assert.equal(a.window.DotasPreview.set('production'),true);
 assert.equal(a.store.get('dotas.base.preview'),'production');
 assert.ok(a.destination().endsWith('#publico/landing'));
 const b=boot('development',true);
 assert.equal(b.window.DotasPreview.set('development'),true);
 assert.equal(b.store.has('dotas.base.preview'),false);
 assert.ok(b.destination().endsWith('#desenvolvimento'));
 assert.equal(b.reloads(),1);
});
test('produção não permite transição e modo inválido é recusado',()=>{
 assert.equal(boot('production',true).window.DotasPreview.set('development'),false);
 assert.equal(boot('development',false).window.DotasPreview.set('invalid'),false);
});
