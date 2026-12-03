import { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Project } from '../types/project';
import { projects } from '../data/projects';
import { CaseImageLightbox } from './CaseImageLightbox';
import { ProjectBackButton } from './ProjectBackButton';
import { ProjectDetailIntro } from './ProjectDetailIntro';
import case03Article from '../content/case-03.md?raw';
import case08Article from '../content/case-08.md?raw';
import aiConversationArticle from '../content/case-ai-conversation.md?raw';
import housingSafetyArticle from '../content/case-housing-safety.md?raw';

const case03Chapters = [
    { id: 'article-summary', label: '摘要' },
    { id: 'article-overview', label: '产品概述' },
    { id: 'article-goals', label: '建设目标' },
    { id: 'article-process', label: '建设流程' },
    { id: 'article-results', label: '运营成效' },
    { id: 'article-outlook', label: '结语与展望' },
];

const case08Chapters = [
    { id: 'article-background', label: '建设背景' },
    { id: 'article-value', label: '主要价值' },
    { id: 'article-method', label: '推进思路' },
    { id: 'article-competition', label: '竞品分析' },
    { id: 'article-deliverables', label: '最终产出内容' },
    { id: 'article-outcomes', label: '成果物' },
];

const aiConversationChapters = [
    { id: 'article-background', label: '设计背景与目标' },
    { id: 'article-features', label: '核心功能体系' },
    { id: 'article-competition', label: '竞品分析' },
    { id: 'article-examples', label: '设计案例' },
];

const housingSafetyChapters = [
    { id: 'article-background', label: '背景介绍' },
    { id: 'article-platform', label: '房屋安全数字化监管平台' },
    { id: 'article-portal', label: '公共服务门户' },
    { id: 'article-mobile', label: '移动应用' },
    { id: 'article-visualization', label: '全省房屋建筑一张图可视化大屏' },
];

function chapterId(title: string, isDesignSystem: boolean, isAiConversation: boolean, isHousingSafety: boolean) {
    if (isHousingSafety) return housingSafetyChapters.find((chapter) => chapter.label === title)?.id;
    if (isAiConversation) return aiConversationChapters.find((chapter) => title === chapter.label || title.includes(chapter.label))?.id;
    if (isDesignSystem) return case08Chapters.find((chapter) => chapter.label === title)?.id;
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
    const isDesignSystem = project.slug === 'construction-design-system';
    const isAiConversation = project.slug === 'ai-conversation-design';
    const isHousingSafety = project.slug === 'jiangsu-housing-safety';
    const article = isHousingSafety ? housingSafetyArticle : isAiConversation ? aiConversationArticle : isDesignSystem ? case08Article : case03Article;
    const chapters = isHousingSafety ? housingSafetyChapters : isAiConversation ? aiConversationChapters : isDesignSystem ? case08Chapters : case03Chapters;
    const articleImages = [...article.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)].map((match) => ({ alt: match[1], src: match[2] }));
    const images = [
        ...(project.cover ? [{ src: project.coverFull ?? project.cover, alt: project.coverAlt ?? `${project.title} 文章封面` }] : []),
        ...articleImages,
    ];
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);
    const closePreview = useCallback(() => setPreviewIndex(null), []);

    return <main className={`project-detail project-detail--article${isAiConversation ? ' project-detail--ai-conversation' : ''}`} id="top" aria-label={`${project.title} 案例详情`}>
        <ProjectBackButton />
        <ProjectDetailIntro project={project} />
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
                    h1: ({ children }) => <h2 id={chapterId(String(children), isDesignSystem, isAiConversation, isHousingSafety)}>{children}</h2>,
                    h2: ({ children }) => <h3>{children}</h3>,
                    h3: ({ children }) => <h4>{children}</h4>,
                    h4: ({ children }) => <h5>{children}</h5>,
                    table: ({ children }) => <div className="article-table-scroll"><table>{children}</table></div>,
                    img: ({ src, alt }) => <button className={`article-image-button${src?.endsWith('/design-system-transparent.png') ? ' article-image-button--transparent' : ''}${isAiConversation && /image-(17|18|19|20)\.png$/.test(src ?? '') ? ' article-image-button--mobile' : ''}`} type="button" onClick={() => setPreviewIndex(images.findIndex((image) => image.src === src))} aria-label={`放大查看：${alt ?? '文章配图'}`}><img src={src} alt={alt ?? '文章配图'} loading="lazy" decoding="async" /><span aria-hidden="true">↗ 放大查看</span></button>,
                }}>{article}</ReactMarkdown>
            </article>
        </div>
        <div className="next-project section-shell"><span className="eyebrow">CONTINUE EXPLORING</span><Link to={`/projects/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>下一个案例 <span aria-hidden="true">↗</span></Link></div>
        {previewIndex !== null && <CaseImageLightbox images={images} index={previewIndex} onIndexChange={setPreviewIndex} onClose={closePreview} />}
    </main>;
}
