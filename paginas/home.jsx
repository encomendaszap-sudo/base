import React from 'react';
function PublicPage(){
 const {Intro}=window.BasePageUI;const config=window.DotasConfig;
 const rows=[['Versão',config.version],['Ambiente','Desenvolvimento'],['Arquitetura','React 19 · Babel Standalone'],['Páginas públicas',config.publicPages.length],['Perfis demonstrativos',config.profiles.length],['Autenticação','Não implementada'],['Produção','Não liberada']];
 return <><Intro title={config.name} description="Painel de desenvolvimento"/><section className="dev-dashboard" aria-label="Informações do sistema">{rows.map(([label,value])=><article key={label}><small>{label}</small><strong>{value}</strong></article>)}</section><p className="note">Use o botão flutuante para navegar pelas páginas e ferramentas. Não utilize dados privados reais neste ambiente.</p></>;
}
(window.BasePageComponents ??= {})['public:home']=PublicPage;
window.dispatchEvent(new Event('base-pages-ready'));
