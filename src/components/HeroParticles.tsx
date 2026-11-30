import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; phase: number };

export function HeroParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const stage = canvas?.parentElement;
        const context = canvas?.getContext('2d');
        if (!canvas || !stage || !context ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const finePointer = window.matchMedia('(pointer: fine)').matches;
        let width = 0;
        let height = 0;
        let frame = 0;
        let visible = true;
        let active = false;
        let energy = 0;
        let pointerX = 0;
        let pointerY = 0;
        let particles: Particle[] = [];
        let lastDraw = 0;

        const resize = () => {
            const bounds = stage.getBoundingClientRect();
            const ratio = Math.min(window.devicePixelRatio || 1, 1.25);
            width = bounds.width;
            height = bounds.height;
            canvas.width = Math.round(width * ratio);
            canvas.height = Math.round(height * ratio);
            context.setTransform(ratio, 0, 0, ratio, 0, 0);
            particles = [];
            const gap = width < 700 ? 68 : 76;
            for (let y = gap / 2; y < height; y += gap) {
                for (let x = gap / 2; x < width; x += gap) {
                    const phase = Math.sin(x * .017 + y * .031);
                    particles.push({ x: x + phase * 9, y: y + Math.cos(x * .023 - y * .019) * 9, phase });
                }
            }
        };

        const draw = (time: number) => {
            if (time - lastDraw < 32) {
                frame = requestAnimationFrame(draw);
                return;
            }
            lastDraw = time;
            energy += ((active ? 1 : 0) - energy) * .075;
            context.clearRect(0, 0, width, height);

            if (energy > .01) {
                const glow = context.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 250);
                glow.addColorStop(0, `rgba(77, 151, 185, ${(energy * .13).toFixed(3)})`);
                glow.addColorStop(1, 'rgba(77, 151, 185, 0)');
                context.fillStyle = glow;
                context.fillRect(pointerX - 250, pointerY - 250, 500, 500);
            }

            for (const point of particles) {
                const dx = energy > .01 ? point.x - pointerX : 0;
                const dy = energy > .01 ? point.y - pointerY : 0;
                const distance = energy > .01 ? Math.hypot(dx, dy) : 0;
                const influence = energy > .01 ? Math.max(0, 1 - distance / 250) * energy : 0;
                const pulse = (Math.sin(time * .0011 + point.phase * 7) + 1) / 2;
                const drift = Math.sin(time * .0008 + point.phase * 5) * 3.5;
                const push = 28 * influence;
                const x = point.x + (dx / (distance || 1)) * push + drift;
                const y = point.y + (dy / (distance || 1)) * push + Math.cos(time * .0009 + point.phase * 6) * 3.5;
                const radius = .9 + pulse * .65 + influence * 1.8;
                context.beginPath();
                context.arc(x, y, radius, 0, Math.PI * 2);
                context.fillStyle = `rgba(158, 210, 235, ${(.15 + pulse * .22 + influence * .58).toFixed(3)})`;
                context.fill();
            }

            if (visible && !document.hidden) frame = requestAnimationFrame(draw);
            else frame = 0;
        };

        const wake = () => { if (!frame && visible && !document.hidden) frame = requestAnimationFrame(draw); };
        const move = (event: PointerEvent) => {
            const bounds = stage.getBoundingClientRect();
            pointerX = event.clientX - bounds.left;
            pointerY = event.clientY - bounds.top;
            active = true;
            wake();
        };
        const leave = () => { active = false; };
        const visibility = () => {
            if (document.hidden || !visible) {
                cancelAnimationFrame(frame);
                frame = 0;
            } else wake();
        };

        resize();
        const observer = new ResizeObserver(resize);
        observer.observe(stage);
        const viewportObserver = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            visibility();
        });
        viewportObserver.observe(stage);
        if (finePointer) {
            stage.addEventListener('pointerenter', move);
            stage.addEventListener('pointermove', move);
            stage.addEventListener('pointerleave', leave);
        }
        document.addEventListener('visibilitychange', visibility);
        wake();

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            viewportObserver.disconnect();
            stage.removeEventListener('pointerenter', move);
            stage.removeEventListener('pointermove', move);
            stage.removeEventListener('pointerleave', leave);
            document.removeEventListener('visibilitychange', visibility);
        };
    }, []);

    return <canvas className="hero-particles" ref={canvasRef} aria-hidden="true" />;
}
