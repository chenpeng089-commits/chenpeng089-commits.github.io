import type { Project } from '../types/project';

export function ProjectDetailIntro({ project }: { project: Project }) {
    return <header className="story-intro section-shell">
        <div className="story-intro-content">
            <span className="eyebrow">CASE STUDY / {project.index} · {project.context ?? project.category}</span>
            <h1>{project.title}</h1>
            <p>{project.summary}</p>
            <ul className="story-tags" aria-label="设计内容">
                {project.services.map((service) => <li key={service}>{service}</li>)}
            </ul>
        </div>
    </header>;
}
