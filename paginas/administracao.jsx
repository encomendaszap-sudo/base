import React from 'react';
function ProfilePage({item}) {
 const {ProfileLayout,Tiles}=window.BasePageUI;
 return <ProfileLayout item={item}>{item.admin ? <Tiles items={[
 {title:'Perfis de acesso',detail:'Ver os perfis da interface',glyph:'users',action:'profiles'},
 {title:'Configurações',detail:'Aparência e informações do aplicativo',glyph:'settings',href:window.DotasRoutes.href('SettingsPage')}
 ]}/> : null}</ProfileLayout>;
}
(window.BasePageComponents ??= {})['administracao']=ProfilePage;
window.dispatchEvent(new Event('base-pages-ready'));
