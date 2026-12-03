import React from 'react';
function PublicPage(){const {Intro,Tiles}=window.BasePageUI;const config=window.DotasConfig;return <><Intro title="Login" description="Página pública · visualização demonstrativa"/><p className="empty">Interface de login reservada; autenticação ainda não implementada.</p><a className="nav-button" href={window.DotasRoutes.href("public:landing")}>Voltar à entrada</a></>}
(window.BasePageComponents ??= {})['public:login']=PublicPage;
window.dispatchEvent(new Event('base-pages-ready'));
