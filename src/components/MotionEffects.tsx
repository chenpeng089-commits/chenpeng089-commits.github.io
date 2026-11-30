import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function MotionEffects() {
    const { pathname } = useLocation();

    useEffect(() => {
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

        const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });

        elements.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [pathname]);

    useEffect(() => {
        const stage = document.querySelector<HTMLElement>('.hero-illustration');
        if (!stage || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;

        let frame = 0;
        const move = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const bounds = stage.getBoundingClientRect();
                const x = (event.clientX - bounds.left) / bounds.width - .5;
                const y = (event.clientY - bounds.top) / bounds.height - .5;
                stage.style.setProperty('--move-x', `${(x * 18).toFixed(1)}px`);
                stage.style.setProperty('--move-y', `${(y * 18).toFixed(1)}px`);
            });
        };
        const reset = () => {
            cancelAnimationFrame(frame);
            stage.style.setProperty('--move-x', '0px');
            stage.style.setProperty('--move-y', '0px');
        };

        stage.addEventListener('pointermove', move);
        stage.addEventListener('pointerleave', reset);
        return () => {
            cancelAnimationFrame(frame);
            stage.removeEventListener('pointermove', move);
            stage.removeEventListener('pointerleave', reset);
        };
    }, [pathname]);

    return null;
}
