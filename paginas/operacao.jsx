import React from 'react';
function ProfilePage({item}) {
 const {ProfileLayout}=window.BasePageUI;
 return <ProfileLayout item={item}/>;
}
(window.BasePageComponents ??= {})['operacao']=ProfilePage;
window.dispatchEvent(new Event('base-pages-ready'));
