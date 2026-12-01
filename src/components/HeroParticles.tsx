import { useEffect, useRef } from 'react';

type Particle = { x: number; y: number; phaseX: number; phaseY: number; speedX: number; speedY: number; rangeX: number; rangeY: number; size: number; opacity: number };

const random = (column: number, row: number, seed: number) => {
    const value = Math.sin(column * 127.1 + row * 311.7 + seed * 74.7) * 43758.5453;
    return value - Math.floor(value);
};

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
            for (let row = 0; row * gap < height; row++) {
                for (let column = 0; column * gap < width; column++) {
                    if (random(column, row, 1) < .11) continue;
                    const addParticle = (offset: number) => {
                        particles.push({
                            x: (column + .5) * gap + (random(column, row, 2 + offset) - .5) * 50,
                            y: (row + .5) * gap + (random(column, row, 3 + offset) - .5) * 50,
                            phaseX: random(column, row, 4 + offset) * Math.PI * 2,
                            phaseY: random(column, row, 5 + offset) * Math.PI * 2,
                            speedX: .00045 + random(column, row, 6 + offset) * .0005,
                            speedY: .0004 + random(column, row, 7 + offset) * .00055,
                            rangeX: 7 + random(column, row, 8 + offset) * 9,
                            rangeY: 6 + random(column, row, 9 + offset) * 8,
                            size: .8 + random(column, row, 10 + offset) * .6,
                            opacity: .11 + random(column, row, 11 + offset) * .1,
                        });
                    };
                    addParticle(0);
                    if (random(column, row, 12) > .94) addParticle(20);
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
            const lightTheme = document.documentElement.dataset.theme === 'light';

            if (energy > .01) {
                const glow = context.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 250);
                glow.addColorStop(0, lightTheme ? `rgba(35, 93, 145, ${(energy * .12).toFixed(3)})` : `rgba(77, 151, 185, ${(energy * .13).toFixed(3)})`);
                glow.addColorStop(1, 'rgba(77, 151, 185, 0)');
                context.fillStyle = glow;
                context.fillRect(pointerX - 250, pointerY - 250, 500, 500);
            }

            for (const point of particles) {
                const driftX = Math.sin(time * point.speedX + point.phaseX) * point.rangeX;
                const driftY = Math.cos(time * point.speedY + point.phaseY) * point.rangeY;
                const dx = energy > .01 ? point.x + driftX - pointerX : 0;
                const dy = energy > .01 ? point.y + driftY - pointerY : 0;
                const distance = energy > .01 ? Math.hypot(dx, dy) : 0;
                const influence = energy > .01 ? Math.max(0, 1 - distance / 250) * energy : 0;
                const pulse = (Math.sin(time * .0011 + point.phaseX + point.phaseY) + 1) / 2;
                const push = 28 * influence;
                const x = point.x + driftX + (dx / (distance || 1)) * push;
                const y = point.y + driftY + (dy / (distance || 1)) * push;
                const radius = point.size + pulse * .55 + influence * 1.8 + (lightTheme ? .35 : 0);
                context.beginPath();
                context.arc(x, y, radius, 0, Math.PI * 2);
                const alpha = point.opacity + pulse * .2 + influence * .58 + (lightTheme ? .16 : 0);
                context.fillStyle = lightTheme
                    ? `rgba(35, 93, 145, ${alpha.toFixed(3)})`
                    : `rgba(158, 210, 235, ${alpha.toFixed(3)})`;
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
