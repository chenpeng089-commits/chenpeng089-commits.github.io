import type { CaseStudyBlock, CaseStudySection } from '../types/project';
import chapters from '../content/case-01.json';

const metadata = [
    { id: 'background', eyebrow: 'BACKGROUND', summary: '明确工改网厅、审批后台与资质备案系统的建设范围，并以体验升级回应客户诉求。', jumpLabel: '项目背景' },
    { id: 'research', eyebrow: 'DESIGN REVIEW', summary: '回看长期未改版的标准产品，梳理旧版在结构、操作和表达上的关键问题。', jumpLabel: undefined },
    { id: 'direction', eyebrow: 'DESIGN DIRECTION', summary: '在项目前期与用户沟通设计方向，形成双方认可的设计基调。', jumpLabel: undefined },
    { id: 'strategy', eyebrow: 'DESIGN STRATEGY', summary: '从交互效率与视觉体验两条主线制定升级策略。', jumpLabel: '设计策略' },
    { id: 'visual', eyebrow: 'VISUAL LANGUAGE', summary: '通过视觉理念和界面示意，确定产品升级后的表达方式。', jumpLabel: '视觉理念' },
    { id: 'delivery', eyebrow: 'SCHEME DELIVERY', summary: '围绕首页信息秩序与申报主流程，将策略落实到具体界面和操作节点。', jumpLabel: '方案落地' },
    { id: 'screens', eyebrow: 'DESIGN SCREENS', summary: '汇集项目中的部分界面设计稿，展示整体体验与视觉系统的落地效果。', jumpLabel: '设计稿' },
] as const;

export const case01CaseStudy: CaseStudySection[] = chapters.map((chapter, index) => {
    const blocks = (chapter.blocks as CaseStudyBlock[]).map((block): CaseStudyBlock => block.type === 'image' && block.src.startsWith('/images/case-01-document/') && /\.png(?:\?|$)/.test(block.src)
        ? { ...block, src: block.src.replace(/\.png(?=\?|$)/, '.webp'), fullSrc: block.src }
        : block);
    const firstImage = blocks.find((block) => block.type === 'image');
    if (!firstImage || firstImage.type !== 'image') throw new Error(`Missing image in case 01 chapter ${chapter.title}`);
    return {
        id: metadata[index].id,
        number: String(index + 1).padStart(2, '0'),
        eyebrow: metadata[index].eyebrow,
        title: chapter.title,
        summary: metadata[index].summary,
        jumpLabel: metadata[index].jumpLabel,
        image: firstImage.src,
        imageAlt: firstImage.alt,
        imageWidth: 1600,
        imageHeight: 900,
        blocks,
    };
});
