import React from 'react';
    function Tile({title, detail, glyph, href, action}) {
      const Icon = window.BaseIcon;
      const body = <><span className="tile-icon"><Icon name={glyph}/></span><strong>{title}</strong><span className="tile-detail" hidden={!detail}>{detail}</span><Icon name="next"/></>;
      return href ? <a className="tile" href={href}>{body}</a> : <button type="button" className="tile" data-open-window={action}>{body}</button>;
    }
    function Tiles({items}) { return <div className="tile-grid">{items.map(item => <Tile key={item.title} {...item}/>)}</div>; }

(window.BasePageUI ??= {}).Tiles = Tiles;

window.dispatchEvent(new Event('base-pages-ready'));
