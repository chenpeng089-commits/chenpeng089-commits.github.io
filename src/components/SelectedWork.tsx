import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import type { ProjectKind } from '../types/project';
import { ProjectArtwork } from './ProjectArtwork';

type Filter = 'all' | ProjectKind;

const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'system', label: '系统' },
    { value: 'website', label: '网站' },
    { value: 'desktop', label: '桌面软件' },
    { value: 'mobile', label: '移动端' },
    { value: 'visualization', label: 'CIM/可视化' },
    { value: 'design-system', label: '设计系统' },
    { value: 'other', label: '其他' }
];

const previewCount = 10;
const orderedProjects = [
    ...projects.filter((project) => !project.media?.length),
    ...projects.filter((project) => project.media?.length),
];

export function SelectedWork() {
    const [filter, setFilter] = useState<Filter>('all');
    const [expanded, setExpanded] = useState(false);
    const filteredProjects = filter === 'all' ? orderedProjects : orderedProjects.filter((project) => (project.tags ?? [project.kind]).includes(filter));
    const visibleProjects = filter === 'all' && !expanded ? filteredProjects.slice(0, previewCount) : filteredProjects;

    function selectFilter(nextFilter: Filter) {
        setFilter(nextFilter);
    }

    return (
        <section className="portfolio-work section-shell" id="work" aria-label="项目案例">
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
                    <article className={`portfolio-card portfolio-card--${project.slug}`} key={project.slug}>
                        <Link className="portfolio-card-art" to={`/projects/${project.slug}`} aria-label={`查看 ${project.title} 案例详情`}>
                            <ProjectArtwork project={project} />
                            <span className="portfolio-card-arrow" aria-hidden="true">↗</span>
                        </Link>
                        <div className="portfolio-card-meta">
                            <span className="eyebrow">{project.index} / {project.category}{project.caseStudy || project.article || project.media || project.imageSequence ? '' : ' / 概念示例'}</span>
                            <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
                            <p>{project.summary}</p>
                        </div>
                    </article>
                ))}
                {visibleProjects.length === 0 && <p className="portfolio-empty">该分类暂无案例。</p>}
            </div>

            {filter === 'all' && !expanded && orderedProjects.length > previewCount && (
                <button className="portfolio-more" type="button" onClick={() => setExpanded(true)} aria-label={`查看更多项目，展开剩余 ${orderedProjects.length - previewCount} 个案例`}>
                    查看更多项目<span aria-hidden="true">↓</span>
                </button>
            )}
        </section>
    );
}
