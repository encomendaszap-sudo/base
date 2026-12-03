import React from 'react';
const config = window.DotasConfig;
const profileRoute = item => window.DotasRoutes.profile(item.id);
    function AccessPage() {
const {Intro, Tiles, Toolbar} = window.BasePageUI;

      return <><Intro title={config.name} description="Escolha seu perfil demonstrativo"/><Tiles items={config.profiles.map(item=>({title:item.title,glyph:item.icon,href:profileRoute(item)}))}/><p className="note">Dotas Sistema Base · Versão {config.version}</p></>;
    }

(window.BasePageComponents ??= {})['AccessPage'] = AccessPage;
window.dispatchEvent(new Event('base-pages-ready'));
