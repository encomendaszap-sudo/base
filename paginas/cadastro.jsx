import React from 'react';
function PublicPage(){const {Intro,Tiles}=window.BasePageUI;const config=window.DotasConfig;return <><Intro title="Cadastro" description="Página pública · visualização demonstrativa"/><p className="empty">Interface de cadastro reservada; nenhum dado é coletado.</p><a className="nav-button" href={window.DotasRoutes.href(window.DotasConfig.phase==="development"?"public:home":"public:login")}>Voltar à entrada</a></>}
(window.BasePageComponents ??= {})['public:cadastro']=PublicPage;
window.dispatchEvent(new Event('base-pages-ready'));
