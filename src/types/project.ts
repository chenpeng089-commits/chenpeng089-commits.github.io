export type ProjectKind = 'website' | 'visualization' | 'mobile' | 'desktop' | 'article';

export interface CaseStudyImage {
    src: string;
    alt: string;
    width: number;
    height: number;
    caption?: string;
}

export type CaseStudyBlock =
    | { type: 'paragraph'; text: string }
    | { type: 'subheading'; text: string }
    | { type: 'image'; src: string; alt: string };

export interface CaseStudySection {
    id: string;
    number: string;
    eyebrow: string;
    title: string;
    summary: string;
    image: string;
    imageAlt: string;
    imageWidth: number;
    imageHeight: number;
    imageCaption?: string;
    gallery?: CaseStudyImage[];
    jumpLabel?: string;
    blocks?: CaseStudyBlock[];
}

export interface Project {
    slug: string;
    title: string;
    summary: string;
    category: string;
    context?: string;
    kind: ProjectKind;
    year?: string;
    index: string;
    theme: 'signal' | 'form' | 'frame' | 'mesh' | 'orbit' | 'stack' | 'grid' | 'wave';
    artLabel?: string;
    services: string[];
    cover?: string;
    coverFull?: string;
    coverAlt?: string;
    caseStudy?: CaseStudySection[];
    article?: boolean;
    challenge?: string;
    approach?: string;
    outcome?: string;
    gallery?: string[];
}
