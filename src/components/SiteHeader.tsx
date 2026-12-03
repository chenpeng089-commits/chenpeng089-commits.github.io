import { useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { NavLink } from 'react-router-dom';
import { AccessSettings } from './AccessSettings';

export function SiteHeader() {
    const [settingsOpen, setSettingsOpen] = useState(false);
    const [theme, setTheme] = useState<'dark' | 'light'>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    const clicks = useRef({ count: 0, time: 0 });

    useEffect(() => {
        const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
        const followSystem = (event: MediaQueryListEvent) => {
            try {
                if (window.localStorage.getItem('portfolio-theme') === 'light' || window.localStorage.getItem('portfolio-theme') === 'dark') return;
            } catch { /* Follow the system if storage is unavailable. */ }
            const next = event.matches ? 'light' : 'dark';
            document.documentElement.dataset.theme = next;
            document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#F6F8FA' : '#0E0F11');
            setTheme(next);
        };
        systemTheme.addEventListener('change', followSystem);
        return () => systemTheme.removeEventListener('change', followSystem);
    }, []);

    function toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#F6F8FA' : '#0E0F11');
        try { window.localStorage.setItem('portfolio-theme', next); } catch { /* Storage may be unavailable. */ }
        setTheme(next);
    }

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
            <nav className="header-nav" aria-label="主导航"><NavLink to="/">首页</NavLink><NavLink to="/#work">项目案例</NavLink><NavLink to="/#contact">联系我</NavLink></nav>
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`切换到${theme === 'dark' ? '浅色' : '深色'}主题`} title={`切换到${theme === 'dark' ? '浅色' : '深色'}主题`}>
                <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span><span>{theme === 'dark' ? '浅色' : '深色'}</span>
            </button>
        </header>
        {import.meta.env.VITE_STATIC_HOSTING !== 'true' && settingsOpen && <AccessSettings onClose={() => setSettingsOpen(false)} />}
        </>
    );
}
