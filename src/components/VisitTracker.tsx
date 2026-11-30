import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function VisitTracker() {
    const location = useLocation();
    const lastVisit = useRef({ initialized: false, path: '' });
    useEffect(() => {
        if (import.meta.env.VITE_STATIC_HOSTING === 'true') return;
        if (!lastVisit.current.initialized) {
            lastVisit.current = { initialized: true, path: location.pathname };
            return;
        }
        if (lastVisit.current.path === location.pathname) return;
        lastVisit.current.path = location.pathname;
        void fetch('/api/access/visit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ path: location.pathname }),
            keepalive: true,
        });
    }, [location.pathname]);
    return null;
}
