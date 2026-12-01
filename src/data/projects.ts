import type { Project } from '../types/project';
import { case01CaseStudy } from './case01CaseStudy';
import { costCloudCaseStudy } from './costCloudCaseStudy';
import { floorModelCaseStudy } from './floorModelCaseStudy';

// 01–06 使用用户提供的项目资料；07 是可替换的概念示例。
export const projects: Project[] = [
    {
        slug: 'hengqin-construction-approval', index: '01', title: '工程建设项目审批管理平台',
        summary: '面向横琴粤澳深度合作区的工程建设审批场景，梳理项目流程与信息呈现，覆盖网厅、审批后台与资质备案管理。',
        category: '网站 / 政务服务', context: '横琴粤澳深度合作区', kind: 'website', theme: 'signal',
        cover: '/images/case-01-cover.webp',
        coverFull: '/images/case-01-cover.png',
        coverAlt: '工程建设项目审批管理平台多页面界面设计稿矩阵',
        caseStudy: case01CaseStudy,
        services: ['需求理解', '流程梳理', '界面设计', '设计规范']
    },
    {
        slug: 'cost-software-upgrade', index: '02', title: '造价软件产品升级总结',
        summary: '围绕造价软件跨平台、云化与智能化升级，从用户研究、竞品分析到交互和视觉体系重构，梳理产品体验设计与验证过程。',
        category: '桌面软件 / 产品升级', context: '造价软件产品升级', kind: 'desktop', theme: 'frame',
        cover: '/images/case-03-cover-original.webp',
        coverFull: '/images/case-03-cover-original.png',
        coverAlt: '造价软件升级版多页面设计稿错位拼贴封面',
        article: true,
        services: ['用户研究', '产品策略', '交互设计', '视觉规范']
    },
    {
        slug: 'cost-cloud', index: '03', title: '新点造价云—造价管理系统',
        summary: '面向造价站、协会、咨询单位与施工企业，规划 SaaS 化造价云产品，连接工程造价文件的在线管理、分析与使用。',
        category: '系统 / 造价管理', context: '造价云产品设计', kind: 'system', theme: 'mesh',
        cover: '/images/case-03-cloud/cover.webp',
        coverFull: '/images/case-03-cloud/cover.png',
        coverAlt: '新点造价云—造价管理系统案例封面',
        caseStudy: costCloudCaseStudy,
        services: ['产品分析', '信息架构', '交互设计', '视觉设计']
    },
    {
        slug: 'floor-model-platform', index: '04', title: '自创3D楼层建模与发布平台',
        summary: '将楼层模型整理为可独立发布、可嵌入业务系统的三维空间查看器，支持旋转、平移、缩放与房间联动。',
        category: '3D楼层 / 空间浏览', context: '三维模型与静态发布', kind: 'floor-3d', theme: 'orbit',
        cover: '/images/case-04-floor-cover.webp',
        cardCover: '/images/case-04-card-cover.png',
        cardCoverAlt: '蓝天背景中的三维办公楼层模型',
        coverFull: '/images/case-04-floor-cover.png',
        coverAlt: '三维楼层建模与发布平台空间浏览器封面',
        caseStudy: floorModelCaseStudy,
        services: ['三维楼层', '模型查看', '静态发布', '房间联动']
    },
    {
        slug: 'floor-25d-model', index: '05', title: '2.5D楼层模型',
        summary: '楼层空间的 2.5D 模型展示。',
        category: '3D楼层 / 空间展示', kind: 'floor-3d', theme: 'orbit',
        cover: '/images/case-05-floor-cover.png',
        coverAlt: '2.5D 楼层模型俯视图',
        media: [
            { type: 'image', src: '/images/case-05-floor-01.png', alt: '2.5D 楼层模型空间展示' },
            { type: 'image', src: '/images/case-05-floor-cover.png', alt: '2.5D 楼层模型俯视图' },
        ],
        services: ['2.5D 楼层', '空间展示']
    },
    {
        slug: 'ai-night-orbit', index: '06', title: '夜景环绕视频AI生成',
        summary: '以夜景建筑为主体，探索 AI 生成的环绕镜头与科技感光效。',
        category: 'AI视频 / 夜景环绕', kind: 'ai-video', theme: 'orbit',
        cover: '/images/case-06-night-second.jpg',
        coverAlt: 'AI 生成夜景建筑环绕视频画面',
        media: [
            { type: 'video', src: '/videos/case-06-night-02.mp4', poster: '/images/case-06-night-second.jpg', title: '夜景环绕视频 AI 生成作品一' },
            { type: 'video', src: '/videos/case-06-night-01.mp4', poster: '/images/case-06-night-cover.jpg', title: '夜景环绕视频 AI 生成作品二' },
        ],
        services: ['AI 视频', '夜景环绕', '视觉表现']
    },
    {
        slug: 'resource-client', index: '07', title: '资源管理客户端',
        summary: '概念示例：让复杂资源的检索、分类与批量操作更直观。',
        category: '桌面软件 / 管理工具', kind: 'desktop', theme: 'wave', artLabel: 'RESOURCE\nSYSTEM',
        services: ['信息架构', '桌面界面', '设计系统'],
        challenge: '概念命题：高密度资源列表如何兼顾效率与辨识度？',
        approach: '统一筛选、预览和批量操作的布局与反馈方式。',
        outcome: '展示资源列表、详情与管理操作的概念设计。'
    }
];
