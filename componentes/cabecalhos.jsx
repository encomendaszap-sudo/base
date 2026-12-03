import React from 'react';
const config = window.DotasConfig;
    function Intro({title, description}) {
      return <header className="intro"><p className="eyebrow">{config.subtitle}</p><h1 tabIndex={-1}>{title}</h1><p className="intro-description" hidden={!description}>{description}</p></header>;
    }

(window.BasePageUI ??= {}).Intro = Intro;

function ProfileLayout({item,children}) {
 const {Toolbar}=window.BasePageUI;
 return <><Toolbar href={window.DotasRoutes.href('AccessPage')} label="Trocar perfil"/><Intro title={item.title} description={config.name}/>{children ?? <p className="empty">Nenhuma ferramenta configurada neste perfil.</p>}</>;
}
window.BasePageUI.ProfileLayout=ProfileLayout;
window.dispatchEvent(new Event('base-pages-ready'));
