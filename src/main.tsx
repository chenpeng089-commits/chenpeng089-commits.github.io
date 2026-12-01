import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { App } from './App';
import './styles/base.css';
import './styles/dark.css';
import './styles/work-grid.css';
import './styles/hero-split.css';
import './styles/case-study.css';
import './styles/article.css';
import './styles/access.css';
import './styles/light.css';

// A fresh page load always starts at the page introduction. In-app hash navigation
// remains available after React mounts.
const staticHosting = import.meta.env.VITE_STATIC_HOSTING === 'true';
const Router = staticHosting ? HashRouter : BrowserRouter;

window.history.scrollRestoration = 'manual';
if (!staticHosting && window.location.hash) {
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
}
window.scrollTo({ top: 0, behavior: 'instant' });

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('motion-enabled');
}

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <Router>
            <App />
        </Router>
    </React.StrictMode>
);
