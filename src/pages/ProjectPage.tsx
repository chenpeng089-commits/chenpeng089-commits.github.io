import { lazy, Suspense } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { CaseStudyPage } from '../components/CaseStudyPage';
import { MediaProjectPage } from '../components/MediaProjectPage';
import { ProjectBackButton } from '../components/ProjectBackButton';

const ArticlePage = lazy(() => import('../components/ArticlePage').then((module) => ({ default: module.ArticlePage })));

export function ProjectPage() {
    const { slug } = useParams();
    const project = projects.find((item) => item.slug === slug);

    if (slug === 'signal') return <Navigate to="/projects/hengqin-construction-approval" replace />;

    if (!project) {
        return <main className="section-shell missing-page"><h1>案例尚未添加</h1><Link to="/">返回首页</Link></main>;
    }

    if (project.media?.length) return <MediaProjectPage project={project} />;
    if (project.caseStudy?.length) return <CaseStudyPage project={project} />;
    if (project.article) return <Suspense fallback={<main className="section-shell missing-page" aria-busy="true">案例加载中…</main>}><ArticlePage project={project} /></Suspense>;

    return (
        <main className="project-detail" id="top">
            <header className="project-intro section-shell" data-reveal>
                <div className="project-intro-top"><ProjectBackButton className="project-inline-back" /><span>PROJECT / {project.index}</span><span>概念演示{project.year ? ` · ${project.year}` : ''}</span></div>
                <div className="project-intro-main"><div><span className="eyebrow">CASE STUDY — {project.category}</span><h1>{project.title}</h1></div><p>{project.summary}</p></div>
            </header>
            <div className="detail-art-wrap section-shell" data-reveal><ProjectArtwork project={project} /></div>
            <div className="concept-layout section-shell">
                <nav className="article-toc" aria-label="案例目录">
                    <span className="eyebrow">CONTENTS / 目录</span>
                    <a href="#concept-overview"><span>01</span>项目概览</a>
                    <a href="#concept-process"><span>02</span>案例过程</a>
                    <a href="#concept-gallery"><span>03</span>视觉展示</a>
                </nav>
                <div className="concept-chapters">
                    <section className="case-overview" id="concept-overview" data-reveal><div><span className="eyebrow">THE PROJECT / 项目概览</span><h2>关于这个<span>想法</span></h2></div><p>{project.summary} 本页面用于展示案例详情的视觉与内容结构，项目资料为示例内容。</p><div className="service-list"><span className="eyebrow">设计内容</span>{project.services.map((service) => <span key={service}>{service}</span>)}</div></section>
                    <section className="case-story" id="concept-process" aria-label="案例过程"><article data-reveal><span>01 / CHALLENGE</span><h2>项目挑战</h2><p>{project.challenge}</p></article><article data-reveal><span>02 / APPROACH</span><h2>设计思路</h2><p>{project.approach}</p></article><article data-reveal><span>03 / OUTCOME</span><h2>设计呈现</h2><p>{project.outcome}</p></article></section>
                    <section className="case-gallery" id="concept-gallery" aria-label="视觉展示"><div className="gallery-heading" data-reveal><span className="eyebrow">VISUAL EXPLORATION</span><h2>设计呈现</h2></div><div className="gallery-grid" data-reveal><ProjectArtwork project={project} compact /><div className={`gallery-type gallery-type--${project.theme}`}><span>STUDY / {project.index}</span><strong>{project.title}</strong><span>DESIGN IS AN OPEN QUESTION.</span></div></div></section>
                </div>
            </div>
            <div className="next-project section-shell"><span className="eyebrow">CONTINUE EXPLORING</span><Link to={`/projects/${projects[(projects.indexOf(project) + 1) % projects.length].slug}`}>下一个案例 <span aria-hidden="true">↗</span></Link></div>
        </main>
    );
}
