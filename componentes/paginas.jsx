import React from 'react';
import {flushSync} from 'react-dom';
import {createRoot} from 'react-dom/client';
const routes=window.DotasRoutes;
const shell=document.getElementById('roleShell'),dialog=document.getElementById('app-dialog');
let root,activeKey,loadingTimer;
const ready=()=>window.BaseIcon&&window.BaseButton&&window.BaseWindows&&window.BaseWindowItem&&['Intro','Tiles','Toolbar','ProfileLayout'].every(k=>window.BasePageUI?.[k]);
function renderPage(focusHeading){
 const route=routes.resolve(location.hash);
 if(location.hash!==route.hash)history.replaceState(history.state,'',route.hash);
 const Page=window.BasePageComponents?.[route.key];
 if(!ready()||!Page){
  shell.setAttribute('aria-busy','true');
  if(root&&!loadingTimer)loadingTimer=setTimeout(()=>{loadingTimer=null;if(window.BaseLoading&&(!ready()||!window.BasePageComponents?.[routes.resolve(location.hash).key]))flushSync(()=>root.render(<window.BaseLoading/>));},180);
  return;
 }
 clearTimeout(loadingTimer);loadingTimer=null;
 if(activeKey===route.key&&shell.getAttribute('aria-busy')==='false')return;
 if(dialog.open)dialog.close();
 root??=createRoot(shell);
 shell.classList.remove('page-enter');
 flushSync(()=>root.render(<Page key={route.key} item={route.profile}/>));
 activeKey=route.key;
 shell.setAttribute('aria-busy','false');
 if(focusHeading){shell.scrollTo({top:0,behavior:'instant'});shell.querySelector('h1')?.focus({preventScroll:true});}
}
window.addEventListener('base-pages-ready',()=>renderPage(false));
window.addEventListener('hashchange',()=>renderPage(true));
renderPage(false);
