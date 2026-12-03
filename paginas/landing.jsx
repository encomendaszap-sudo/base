import React from 'react';
function PublicPage(){const config=window.DotasConfig;return <section className="landing-simple"><img src="./icone.svg" width="64" height="64" alt=""/><h1>{config.name}</h1><p>{config.subtitle}</p><a className="landing-enter" href={window.DotasRoutes.href('public:login')}>Entrar <span aria-hidden="true">→</span></a></section>}
(window.BasePageComponents ??= {})['public:landing']=PublicPage;
window.dispatchEvent(new Event('base-pages-ready'));
