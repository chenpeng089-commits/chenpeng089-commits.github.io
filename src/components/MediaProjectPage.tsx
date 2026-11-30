import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
import { projects } from '../data/projects';
import { CaseImageLightbox } from './CaseImageLightbox';
import { ProjectBackButton } from './ProjectBackButton';

export function MediaProjectPage({ project }: { project: Project }) {
    const media = project.media ?? [];
    const images = media.filter((item) => item.type === 'image');
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const closePreview = useCallback(() => setPreviewIndex(null), []);

    return (
        <main className="project-detail project-detail--case-study project-detail--media" id="top" aria-label={`${project.title} 案例详情`}>
            <ProjectBackButton />
            <header className="story-intro section-shell">
                <div className="story-intro-content">
                    <span className="eyebrow">CASE STUDY / {project.index} · {project.context ?? project.category}</span>
                    <h1>{project.title}</h1>
                </div>
            </header>
            <div className="media-project-gallery section-shell">
                {media.map((item) => item.type === 'image'
                    ? <figure className="media-project-item" key={item.src}>
                        <button type="button" className="case-study-image-button" onClick={() => setPreviewIndex(images.findIndex((image) => image.src === item.src))} aria-label={`放大查看：${item.alt}`}>
                            <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                            <span className="case-study-zoom-hint" aria-hidden="true">↗ 放大查看</span>
                        </button>
                    </figure>
                    : <figure className="media-project-item" key={item.src}>
                        <video src={item.src} poster={item.poster} controls playsInline preload="none" aria-label={item.title} />
                    </figure>)}
            </div>
            <div className="next-project section-shell"><span className="eyebrow">CONTINUE EXPLORING</span><Link to={`/projects/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>下一个案例 <span aria-hidden="true">↗</span></Link></div>
            {previewIndex !== null && <CaseImageLightbox images={images} index={previewIndex} onIndexChange={setPreviewIndex} onClose={closePreview} />}
        </main>
    );
}
