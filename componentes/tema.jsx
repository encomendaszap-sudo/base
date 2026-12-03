import React from 'react';
function Tema({onChange}) { const theme=window.DotasTheme; const [value,setValue]=React.useState(theme.getPreference()); return <div>{[['light','Claro'],['dark','Escuro'],['system','Automático']].map(([id,label])=><button key={id} type="button" aria-pressed={value===id} onClick={()=>{theme.set(id);setValue(id);onChange?.(id);}}>{label}</button>)}</div>; }
window.BaseThemeOptions=[{value:'light',label:'Claro',icon:'sun'},{value:'dark',label:'Escuro',icon:'moon'},{value:'system',label:'Automático',icon:'screen'}];
window.BaseTheme=Tema;

window.dispatchEvent(new Event('base-pages-ready'));
