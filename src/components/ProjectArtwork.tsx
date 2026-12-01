import type { Project } from '../types/project';

interface Props {
    project: Project;
    compact?: boolean;
}

export function ProjectArtwork({ project, compact = false }: Props) {
    const artwork = project.cardCover ?? project.cover;
    if (artwork) {
        return (
            <div className={`project-art project-art--cover${compact ? ' project-art--compact' : ''}`}>
                <img src={artwork} alt={project.cardCoverAlt ?? project.coverAlt ?? `${project.title} 案例封面`} loading="lazy" decoding="async" />
            </div>
        );
    }

    return (
        <div className={`project-art project-art--concept project-art--${project.theme}${compact ? ' project-art--compact' : ''}`} aria-hidden="true">
            <span className="concept-kicker">ARLO CHEN / CONCEPT {project.index}</span>
            <span className="concept-figure"><i /><b /></span>
            <strong className="concept-label">{project.artLabel ?? project.title}</strong>
            <span className="concept-footer">DESIGN EXPLORATION — {project.index}</span>
        </div>
    );
}
