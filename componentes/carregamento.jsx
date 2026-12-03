import React from 'react';
function Carregamento({variant='cards'}){
 return <section className="page-skeleton" role="status" aria-label="Carregando página"><span className="skeleton-sr">Carregando página…</span><div aria-hidden="true" className="skeleton-header"><div className="skeleton-line short"/><div className="skeleton-line heading"/><div className="skeleton-line medium"/></div><div aria-hidden="true" className={'skeleton-grid '+(variant==='form'?'skeleton-form':'')}>{Array.from({length:variant==='form'?3:6},(_,i)=><div className="skeleton-card" key={i}><div className="skeleton-icon"/><div className="skeleton-line medium"/><div className="skeleton-line short"/></div>)}</div></section>
}
window.BaseLoading=Carregamento;
window.dispatchEvent(new Event('base-pages-ready'));
