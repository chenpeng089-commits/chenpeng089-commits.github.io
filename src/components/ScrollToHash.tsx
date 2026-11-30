import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

export function ScrollToHash() {
    const { pathname, hash, key } = useLocation();
    const navigationType = useNavigationType();
    const positions = useRef(new Map<string, number>());
    const hasMounted = useRef(false);

    useEffect(() => {
        if (hash) {
            requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
        } else if (hasMounted.current && navigationType === 'POP' && positions.current.has(key)) {
            requestAnimationFrame(() => window.scrollTo({ top: positions.current.get(key)!, behavior: 'instant' }));
        } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
        hasMounted.current = true;
        return () => { positions.current.set(key, window.scrollY); };
    }, [pathname, hash, key, navigationType]);

    return null;
}
