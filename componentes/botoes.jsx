import React from 'react';
function Botao({href, label, glyph, action, className='nav-button', ariaLabel}) { const Icon=window.BaseIcon; const body=<>{glyph && <Icon name={glyph}/>} {label}</>; return href ? <a href={href} className={className}>{body}</a> : <button type="button" className={className} data-open-window={action} aria-label={ariaLabel}>{body}</button>; }
window.BaseButton=Botao;

window.dispatchEvent(new Event('base-pages-ready'));
