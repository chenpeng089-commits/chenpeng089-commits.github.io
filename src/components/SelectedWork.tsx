import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import type { ProjectKind } from '../types/project';
import { ProjectArtwork } from './ProjectArtwork';

type Filter = 'all' | ProjectKind;

const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'website', label: '网站' },
    { value: 'visualization', label: '可视化' },
    { value: 'mobile', label: '移动应用' },
    { value: 'desktop', label: '桌面软件' },
    { value: 'article', label: '文章' }
];

const previewCount = 6;

export function SelectedWork({ showAll = false }: { showAll?: boolean }) {
    const [filter, setFilter] = useState<Filter>('all');
    const filteredProjects = filter === 'all' ? projects : projects.filter((project) => project.kind === filter);
    const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, previewCount);

    function selectFilter(nextFilter: Filter) {
        setFilter(nextFilter);
    }

    return (
        <section className={`portfolio-work section-shell${showAll ? ' portfolio-work--archive' : ''}`} id={showAll ? undefined : 'work'} aria-labelledby={showAll ? 'work-title' : undefined} aria-label={showAll ? undefined : '精选案例'}>
            {showAll && <div className="portfolio-work-heading">
                <div>
                    <span className="eyebrow">PROJECT ARCHIVE / {String(projects.length).padStart(2, '0')} PROJECTS</span>
                    <h2 id="work-title">项目案例<span> / All Projects</span></h2>
                </div>
                <p>浏览全部项目记录，按类型找到感兴趣的案例。</p>
            </div>}

            <div className="portfolio-filters" role="group" aria-label="按项目类型筛选">
                {filters.map((item) => (
                    <button
                        key={item.value}
                        className={filter === item.value ? 'is-active' : ''}
                        type="button"
                        aria-pressed={filter === item.value}
                        onClick={() => selectFilter(item.value)}
                    >{item.label}</button>
                ))}
            </div>

            <div className="portfolio-grid" aria-live="polite">
                {visibleProjects.map((project) => (
                    <article className="portfolio-card" key={project.slug}>
                        <Link className="portfolio-card-art" to={`/projects/${project.slug}`} aria-label={`查看 ${project.title} 案例详情`}>
                            <ProjectArtwork project={project} />
                            <span className="portfolio-card-arrow" aria-hidden="true">↗</span>
                        </Link>
                        <div className="portfolio-card-meta">
                            <span className="eyebrow">{project.index} / {project.category}{project.caseStudy ? '' : ' / 概念示例'}</span>
                            <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
                            <p>{project.summary}</p>
                        </div>
                    </article>
                ))}
                {visibleProjects.length === 0 && <p className="portfolio-empty">文章内容正在整理，敬请期待。</p>}
            </div>

            {!showAll && projects.length > previewCount && (
                <Link className="portfolio-more" to="/projects">
                    查看全部项目<span aria-hidden="true">↗</span>
                </Link>
            )}
        </section>
    );
}
