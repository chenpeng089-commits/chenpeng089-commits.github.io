import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { NavLink } from 'react-router-dom';
import { AccessSettings } from './AccessSettings';

export function SiteHeader() {
    const [settingsOpen, setSettingsOpen] = useState(false);
    const clicks = useRef({ count: 0, time: 0 });

    function handleBrandClick(event: MouseEvent<HTMLAnchorElement>) {
        if (import.meta.env.VITE_STATIC_HOSTING === 'true') return;
        const now = Date.now();
        clicks.current.count = now - clicks.current.time < 900 ? clicks.current.count + 1 : 1;
        clicks.current.time = now;
        if (clicks.current.count === 3) {
            event.preventDefault();
            clicks.current.count = 0;
            setSettingsOpen(true);
        }
    }

    return (
        <>
        <header className="site-header">
            <NavLink className="site-brand" to="/" aria-label="Arlo Chen，返回首页" onClick={handleBrandClick}><span className="brand-symbol" aria-hidden="true">✳</span><span className="brand-by">By</span><span>Arlo Chen</span></NavLink>
            <nav className="header-nav" aria-label="主导航"><NavLink to="/">首页</NavLink><NavLink to="/projects">项目案例</NavLink><NavLink to="/#about">关于</NavLink></nav>
            <NavLink className="header-cta" to="/#contact">联系我 <span aria-hidden="true">↗</span></NavLink>
        </header>
        {import.meta.env.VITE_STATIC_HOSTING !== 'true' && settingsOpen && <AccessSettings onClose={() => setSettingsOpen(false)} />}
        </>
    );
}
