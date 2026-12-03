import React from 'react';
function Toolbar({href,label}) { const Botao=window.BaseButton; return <nav className="toolbar" aria-label="Navegação"><Botao href={href} label={label} glyph="back"/><Botao className="icon-button" action="quick" glyph="settings" ariaLabel="Configurações rápidas"/></nav>; }
(window.BasePageUI ??= {}).Toolbar=Toolbar;

window.dispatchEvent(new Event('base-pages-ready'));
