import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
import { projects } from '../data/projects';
import { CaseImageLightbox } from './CaseImageLightbox';
import { ProjectBackButton } from './ProjectBackButton';

export function CaseStudyPage({ project }: { project: Project }) {
    const sections = project.caseStudy ?? [];
    const images = [
        ...(project.cover ? [{ src: project.coverFull ?? project.cover, alt: project.coverAlt ?? `${project.title} 案例封面` }] : []),
        ...sections.flatMap((section) => section.blocks
            ? section.blocks.filter((block) => block.type === 'image').map((block) => ({ src: block.fullSrc ?? block.src, alt: block.alt }))
            : [
                { src: section.image, alt: section.imageAlt },
                ...(section.gallery ?? []).map((image) => ({ src: image.src, alt: image.alt })),
            ]),
    ];
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const closePreview = useCallback(() => setPreviewIndex(null), []);

    return (
        <main className={`project-detail project-detail--case-study project-detail--${project.slug}`} id="top" aria-label={`${project.title} 案例详情`}>
            <ProjectBackButton />
            <header className="story-intro section-shell">
                <div className="story-intro-content">
                    <span className="eyebrow">CASE STUDY / {project.index} · {project.context ?? project.category}</span>
                    <h1>{project.title}</h1>
                    <p>{project.summary}</p>
                    <ul className="story-tags" aria-label="设计内容">
                        {project.services.map((service) => <li key={service}>{service}</li>)}
                    </ul>
                </div>
            </header>
            <div className="case-study-body">
                {project.cover && <div className="case-study-cover section-shell">
                    <figure className="case-study-figure">
                        <button className="case-study-image-button" type="button" onClick={() => setPreviewIndex(0)} aria-label={`放大查看：${project.coverAlt ?? `${project.title} 案例封面`}`}>
                            <img src={project.cover} alt={project.coverAlt ?? `${project.title} 案例封面`} loading="eager" decoding="async" />
                            <span className="case-study-zoom-hint" aria-hidden="true">↗ 放大查看</span>
                        </button>
                    </figure>
                </div>}
                <div className="case-study-layout section-shell">
                    <nav className="article-toc" aria-label="案例目录">
                        <span className="eyebrow">CONTENTS / 目录</span>
                        {sections.filter((section) => /^\d+$/.test(section.number)).map((section) => <a href={`#${section.id}`} key={section.id}><span>{section.number}</span>{section.jumpLabel ?? section.title}</a>)}
                    </nav>
                    <div className="case-study-chapters">
                {sections.map((section, index) => (
                    <section className="case-study-section section-shell" id={section.id} key={section.id} aria-labelledby={`${section.id}-title`}>
                        <div className="case-study-section-inner">
                            <div className="case-study-section-heading">
                                <span className="case-study-number">{section.number} / {section.eyebrow}</span>
                                <h2 id={`${section.id}-title`}>{section.title}</h2>
                                <p>{section.summary}</p>
                            </div>
                            {section.blocks ? <div className="case-study-rich-blocks">
                                {section.blocks.map((block, blockIndex) => block.type === 'paragraph'
                                    ? <p className="case-study-rich-paragraph" key={blockIndex}>{block.text}</p>
                                    : block.type === 'subheading'
                                        ? <h3 className="case-study-rich-subheading" key={blockIndex}>{block.text}</h3>
                                        : block.type === 'viewer'
                                            ? <div className="case-study-viewer" key={block.src}>
                                                <iframe src={block.src} title={block.title} loading="lazy" allowFullScreen />
                                                <div className="case-study-viewer-footer"><span>左键旋转 · 右键平移 · 滚轮缩放</span><a href={block.src} target="_blank" rel="noopener noreferrer">独立窗口查看 ↗</a></div>
                                            </div>
                                        : <figure className="case-study-figure case-study-rich-image" key={block.src}>
                                            <button className="case-study-image-button" type="button" onClick={() => setPreviewIndex(images.findIndex((image) => image.src === (block.fullSrc ?? block.src)))} aria-label={`放大查看：${block.alt}`}>
                                                <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
                                                <span className="case-study-zoom-hint" aria-hidden="true">↗ 放大查看</span>
                                            </button>
                                        </figure>)}
                            </div> : <><figure className="case-study-figure">
                                <button className="case-study-image-button" type="button" onClick={() => setPreviewIndex(images.findIndex((image) => image.src === section.image))} aria-label={`放大查看：${section.imageAlt}`}>
                                    <img src={section.image} alt={section.imageAlt} width={section.imageWidth} height={section.imageHeight} loading={index === 0 && !project.cover ? 'eager' : 'lazy'} decoding="async" />
                                    <span className="case-study-zoom-hint" aria-hidden="true">↗ 放大查看</span>
                                </button>
                                {section.imageCaption && <figcaption>{section.imageCaption}</figcaption>}
                            </figure>
                            {section.gallery && <div className="case-study-gallery">
                                {section.gallery.map((image) => <figure className="case-study-figure" key={image.src}>
                                    <button className="case-study-image-button" type="button" onClick={() => setPreviewIndex(images.findIndex((item) => item.src === image.src))} aria-label={`放大查看：${image.alt}`}>
                                        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" />
                                        <span className="case-study-zoom-hint" aria-hidden="true">↗ 放大查看</span>
                                    </button>
                                    {image.caption && <figcaption>{image.caption}</figcaption>}
                                </figure>)}
                            </div>}</>}
                        </div>
                    </section>
                ))}
                    </div>
                </div>
            </div>
            <div className="next-project section-shell"><span className="eyebrow">CONTINUE EXPLORING</span><Link to={`/projects/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>下一个案例 <span aria-hidden="true">↗</span></Link></div>
            {previewIndex !== null && <CaseImageLightbox images={images} index={previewIndex} onIndexChange={setPreviewIndex} onClose={closePreview} />}
        </main>
    );
}
