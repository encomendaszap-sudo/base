import React from 'react';
const config = window.DotasConfig;
const profileRoute = item => window.DotasRoutes.profile(item.id);
    function SettingsPage({item}) {
const {Intro, Tiles, Toolbar} = window.BasePageUI;

      return <><Toolbar href={profileRoute(item)} label="Administração"/><Intro title="Configurações" description={config.name}/><Tiles items={[
        {title:'Aparência',detail:'Tema claro, escuro ou automático',glyph:'sun',action:'theme'},
        {title:'Sobre o aplicativo',detail:'Nome e versão',glyph:'screen',action:'about'}
      ]}/></>;
    }


(window.BasePageComponents ??= {})['SettingsPage'] = SettingsPage;
window.dispatchEvent(new Event('base-pages-ready'));
