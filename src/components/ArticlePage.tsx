import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Project } from '../types/project';
import { projects } from '../data/projects';
import { CaseImageLightbox } from './CaseImageLightbox';
import { ProjectBackButton } from './ProjectBackButton';
import case03Article from '../content/case-03.md?raw';

const chapters = [
    { id: 'article-summary', label: '摘要' },
    { id: 'article-overview', label: '产品概述' },
    { id: 'article-goals', label: '建设目标' },
    { id: 'article-process', label: '建设流程' },
    { id: 'article-results', label: '运营成效' },
    { id: 'article-outlook', label: '结语与展望' },
];

function chapterId(title: string) {
    if (title === '摘要') return 'article-summary';
    if (title === '关键词') return 'article-keywords';
    if (title.startsWith('1 ')) return 'article-overview';
    if (title.startsWith('2 ')) return 'article-goals';
    if (title.startsWith('3 ')) return 'article-process';
    if (title.startsWith('4 ')) return 'article-results';
    if (title.startsWith('5 ')) return 'article-outlook';
    return undefined;
}

export function ArticlePage({ project }: { project: Project }) {
    const article = case03Article;
    const articleImages = [...article.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)].map((match) => ({ alt: match[1], src: match[2] }));
    const images = [
        ...(project.cover ? [{ src: project.coverFull ?? project.cover, alt: project.coverAlt ?? `${project.title} 文章封面` }] : []),
        ...articleImages,
    ];
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const closePreview = useCallback(() => setPreviewIndex(null), []);

    return <main className="project-detail project-detail--article" id="top" aria-label={`${project.title} 案例详情`}>
        <ProjectBackButton />
        <header className="article-intro section-shell">
            <div className="article-intro-inner">
                <span className="eyebrow">CASE STUDY / {project.index} · DESKTOP SOFTWARE</span>
                <h1>{project.title}</h1>
                <p>{project.summary}</p>
                <ul className="story-tags" aria-label="文章主题">{project.services.map((service) => <li key={service}>{service}</li>)}</ul>
            </div>
        </header>
        {project.cover && <div className="article-cover section-shell">
            <button className="article-cover-button" type="button" onClick={() => setPreviewIndex(0)} aria-label="放大查看文章封面">
                <img src={project.cover} alt={project.coverAlt ?? `${project.title} 文章封面`} />
                <span aria-hidden="true">↗ 放大查看</span>
            </button>
        </div>}
        <div className="article-layout section-shell">
            <nav className="article-toc" aria-label="文章目录">
                <span className="eyebrow">CONTENTS / 目录</span>
                {chapters.map((chapter, index) => <a href={`#${chapter.id}`} key={chapter.id}><span>{String(index + 1).padStart(2, '0')}</span>{chapter.label}</a>)}
            </nav>
            <article className="article-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={{
                    h1: ({ children }) => <h2 id={chapterId(String(children))}>{children}</h2>,
                    h2: ({ children }) => <h3>{children}</h3>,
                    h3: ({ children }) => <h4>{children}</h4>,
                    h4: ({ children }) => <h5>{children}</h5>,
                    table: ({ children }) => <div className="article-table-scroll"><table>{children}</table></div>,
                    img: ({ src, alt }) => <button className="article-image-button" type="button" onClick={() => setPreviewIndex(images.findIndex((image) => image.src === src))} aria-label={`放大查看：${alt ?? '文章配图'}`}><img src={src} alt={alt ?? '文章配图'} loading="lazy" decoding="async" /><span aria-hidden="true">↗ 放大查看</span></button>,
                }}>{article}</ReactMarkdown>
            </article>
        </div>
        <div className="next-project section-shell"><span className="eyebrow">CONTINUE EXPLORING</span><Link to={`/projects/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>下一个案例 <span aria-hidden="true">↗</span></Link></div>
        {previewIndex !== null && <CaseImageLightbox images={images} index={previewIndex} onIndexChange={setPreviewIndex} onClose={closePreview} />}
    </main>;
}
