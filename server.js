'use strict';
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.jsx':'text/javascript','.webmanifest':'application/manifest+json','.svg':'image/svg+xml'};
const allowed=/^(?:index\.html|theme\.(?:css|js)|configuracoes\.js|manifest\.webmanifest|icone\.svg|componentes\/rotas\.js|servicos\/(?:dotas\.js|extensions\/(?:ajax|migration|sqlite)\.js|jquery\.(?:sqlite|min)\.js)|(?:paginas|componentes)\/[a-z]+\.jsx)$/;
const environment=require('./ambiente.js').script();
const server=http.createServer((req,res)=>{
res.setHeader('X-Content-Type-Options','nosniff');
if(!['GET','HEAD'].includes(req.method))return res.writeHead(405,{Allow:'GET, HEAD'}).end();
const send=(status,type,body)=>res.writeHead(status,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-cache'}).end(req.method==='HEAD'?undefined:body);
const url=req.url.split('?')[0];
if(url==='/ambiente-publico.js')return send(200,'text/javascript',environment);
if(url==='/api/health')return send(200,'application/json','{"status":"ok"}');
const file=url==='/'?'index.html':url.slice(1);
if(!allowed.test(file))return send(404,'text/plain','Página não encontrada.');
try{return send(200,types[path.extname(file)],fs.readFileSync(path.join(__dirname,file)));}catch{return send(404,'text/plain','Página não encontrada.');}
});
server.listen(Number(process.env.PORT||3000),process.env.HOST||'127.0.0.1',()=>console.log('Dotas Sistema Base disponível na porta '+server.address().port));
