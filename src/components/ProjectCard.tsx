import { Link } from 'react-router-dom';
import type { Project } from '../types/project';
import { ProjectArtwork } from './ProjectArtwork';

interface Props {
    project: Project;
}

export function ProjectCard({ project }: Props) {
    return (
        <article className="project-card" data-reveal>
            <Link to={`/projects/${project.slug}`} aria-label={`查看 ${project.title} 案例详情`}>
                <ProjectArtwork project={project} />
                <div className="project-card-content"><div><span className="eyebrow">{project.index} / {project.category}</span><h3>{project.title}</h3><p>{project.summary}</p></div><span className="card-open" aria-hidden="true">↗</span></div>
            </Link>
        </article>
    );
}
