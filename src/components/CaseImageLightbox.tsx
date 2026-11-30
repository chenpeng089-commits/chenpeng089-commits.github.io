import { useEffect, useRef, useState } from 'react';

type PreviewImage = { src: string; alt: string };
type Zoom = { scale: number; x: number; y: number };
const initialZoom: Zoom = { scale: 1, x: 0, y: 0 };

export function CaseImageLightbox({ images, index, onIndexChange, onClose }: {
    images: PreviewImage[];
    index: number;
    onIndexChange: (index: number) => void;
    onClose: () => void;
}) {
    const viewportRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const closeRef = useRef<HTMLButtonElement>(null);
    const dragRef = useRef<{ pointerId: number; x: number; y: number; startX: number; startY: number } | null>(null);
    const zoomRef = useRef<Zoom>(initialZoom);
    const [zoom, setZoom] = useState<Zoom>(initialZoom);

    function updateZoom(next: Zoom) {
        zoomRef.current = next;
        setZoom(next);
    }

    function clampPan(next: Zoom): Zoom {
        const viewport = viewportRef.current;
        const image = imageRef.current;
        if (!viewport || !image) return next;
        const maxX = Math.max(0, (image.offsetWidth * next.scale - viewport.clientWidth) / 2);
        const maxY = Math.max(0, (image.offsetHeight * next.scale - viewport.clientHeight) / 2);
        return { ...next, x: Math.max(-maxX, Math.min(maxX, next.x)), y: Math.max(-maxY, Math.min(maxY, next.y)) };
    }

    function changeScale(nextScale: number, clientX?: number, clientY?: number) {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const current = zoomRef.current;
        const scale = Math.max(1, Math.min(6, nextScale));
        const rect = viewport.getBoundingClientRect();
        const px = (clientX ?? rect.left + rect.width / 2) - rect.left - rect.width / 2;
        const py = (clientY ?? rect.top + rect.height / 2) - rect.top - rect.height / 2;
        const ratio = scale / current.scale;
        updateZoom(clampPan({ scale, x: px - (px - current.x) * ratio, y: py - (py - current.y) * ratio }));
    }

    useEffect(() => {
        updateZoom(initialZoom);
        dragRef.current = null;
    }, [index]);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        document.body.style.overflow = 'hidden';
        closeRef.current?.focus();
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            if (event.key === 'ArrowRight') onIndexChange((index + 1) % images.length);
            if (event.key === 'ArrowLeft') onIndexChange((index - 1 + images.length) % images.length);
            if (event.key === '+' || event.key === '=') changeScale(zoomRef.current.scale * 1.25);
            if (event.key === '-') changeScale(zoomRef.current.scale / 1.25);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', onKeyDown);
            previousFocus?.focus();
        };
    }, [images.length, index, onClose, onIndexChange]);

    useEffect(() => {
        const viewport = viewportRef.current;
        if (!viewport) return;
        const onWheel = (event: WheelEvent) => {
            event.preventDefault();
            const factor = Math.exp(-event.deltaY * 0.0015);
            changeScale(zoomRef.current.scale * factor, event.clientX, event.clientY);
        };
        viewport.addEventListener('wheel', onWheel, { passive: false });
        return () => viewport.removeEventListener('wheel', onWheel);
    }, []);

    return <div className="case-study-lightbox" role="dialog" aria-modal="true" aria-label="图片预览">
        <div className="case-study-lightbox-toolbar">
            <span>{String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span>
            <div className="case-study-lightbox-tools" aria-label="图片缩放控制">
                <button type="button" onClick={() => changeScale(zoom.scale / 1.25)} disabled={zoom.scale <= 1} aria-label="缩小图片">−</button>
                <span aria-live="polite">{Math.round(zoom.scale * 100)}%</span>
                <button type="button" onClick={() => changeScale(zoom.scale * 1.25)} disabled={zoom.scale >= 6} aria-label="放大图片">＋</button>
                <button className="case-study-lightbox-reset" type="button" onClick={() => updateZoom(initialZoom)} disabled={zoom.scale === 1} aria-label="恢复适合窗口大小">适合窗口</button>
            </div>
            <button ref={closeRef} className="case-study-lightbox-close" type="button" onClick={onClose} aria-label="关闭图片预览">关闭 ✕</button>
        </div>
        <div ref={viewportRef} className="case-study-lightbox-viewport" onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
            <img
                ref={imageRef}
                src={images[index].src}
                alt={images[index].alt}
                draggable={false}
                className={zoom.scale > 1 ? 'is-zoomed' : ''}
                style={{ transform: `translate3d(${zoom.x}px, ${zoom.y}px, 0) scale(${zoom.scale})` }}
                onPointerDown={(event) => {
                    if (zoomRef.current.scale <= 1) return;
                    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, startX: zoomRef.current.x, startY: zoomRef.current.y };
                    event.currentTarget.setPointerCapture(event.pointerId);
                }}
                onPointerMove={(event) => {
                    const drag = dragRef.current;
                    if (!drag || drag.pointerId !== event.pointerId) return;
                    updateZoom(clampPan({ ...zoomRef.current, x: drag.startX + event.clientX - drag.x, y: drag.startY + event.clientY - drag.y }));
                }}
                onPointerUp={(event) => {
                    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
                    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
                }}
                onPointerCancel={() => { dragRef.current = null; }}
            />
        </div>
        <button className="case-study-lightbox-arrow case-study-lightbox-arrow--prev" type="button" onClick={() => onIndexChange((index - 1 + images.length) % images.length)} aria-label="上一张图片">←</button>
        <button className="case-study-lightbox-arrow case-study-lightbox-arrow--next" type="button" onClick={() => onIndexChange((index + 1) % images.length)} aria-label="下一张图片">→</button>
        <p className="case-study-lightbox-caption">{images[index].alt}</p>
    </div>;
}
