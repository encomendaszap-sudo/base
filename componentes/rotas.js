(function(){
 const config=window.DotasConfig;
 const routes=[
 {hash:'#desenvolvimento',key:'public:home',title:'Dotas Sistema Base · Painel inicial',group:'development',icon:'screen',private:true,aliases:['#publico/home','#home']},
 ...config.publicPages.map(p=>({hash:'#publico/'+p.id,key:'public:'+p.id,title:p.title,group:'public',icon:p.icon,aliases:['#'+p.id]})),
 {hash:'#acesso',key:'AccessPage',title:'Seletor de perfis',icon:'users',group:'private',private:true,aliases:['#privado']},
 ...config.profiles.map(p=>({hash:'#perfil/'+encodeURIComponent(p.id),key:p.id,title:p.title,icon:p.icon,group:'private',private:true,profile:p})),
 ...config.profiles.filter(p=>p.admin).map(p=>({hash:'#perfil/'+encodeURIComponent(p.id)+'/configuracoes',key:'SettingsPage',title:'Configurações',icon:'settings',group:'private',private:true,profile:p}))
 ];
 const pageVersions={'public:home':'0.0.0','public:landing':'0.0.0','public:login':'0.0.0','public:cadastro':'0.0.0',AccessPage:'0.0.0',usuario:'0.0.0',operacao:'0.0.0',gestao:'0.0.0',administracao:'0.0.0',SettingsPage:'0.0.0'};
 routes.forEach(r=>{r.version=pageVersions[r.key]||'0.0.0'});
 const byKey=key=>routes.find(r=>r.key===key);
 const fallback=()=>byKey(config.phase==='development'?'public:home':'public:landing');
 function resolve(hash){const normalized=hash.replace(/^#\//,'#').replace(/\/$/,'');const route=routes.find(r=>r.hash===normalized||r.aliases?.includes(normalized));return route&&(!route.private||config.phase==='development')?route:fallback()}
 window.DotasRoutes=Object.freeze({routes,resolve,href:key=>byKey(key)?.hash||fallback().hash,profile:id=>byKey(id)?.hash||fallback().hash});
})();
