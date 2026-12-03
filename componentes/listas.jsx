import React from 'react';
    function WindowItem({ item }) {
      const Icon=window.BaseIcon;
      const body = <>
        <span className="tile-icon"><Icon name={item.icon} /></span>
        <span><strong>{item.label}</strong>{item.detail && <small>{item.detail}</small>}</span>
      </>;
      return <li>
        {item.action
          ? <button type="button" className="window-item" data-window-action={item.action}
              aria-pressed={item.pressed}>{body}</button>
          : <div className="window-item">{body}</div>}
      </li>;
    }


window.BaseWindowItem=WindowItem;

window.dispatchEvent(new Event('base-pages-ready'));
