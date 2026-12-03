import type { Project } from '../types/project';
import { case01CaseStudy } from './case01CaseStudy';
import { costCloudCaseStudy } from './costCloudCaseStudy';
import { floorModelCaseStudy } from './floorModelCaseStudy';

// 内容案例优先，图像与视频案例排在最后。
export const projects: Project[] = [
    {
        slug: 'hengqin-construction-approval', index: '01', title: '横琴工程建设项目审批管理系统',
        summary: '面向横琴粤澳深度合作区的工程建设审批场景，梳理项目流程与信息呈现，覆盖网厅、审批后台与资质备案管理。',
        category: '系统 / 网站', context: '横琴粤澳深度合作区', kind: 'system', tags: ['system', 'website'], theme: 'signal',
        cover: '/images/case-01-cover.webp',
        cardCover: '/images/case-01/card-cover.png',
        cardCoverAlt: '横琴工程建设项目审批管理系统封面，展示工改网厅、资质备案管理与审批端',
        coverFull: '/images/case-01-cover.png',
        coverAlt: '工程建设项目审批管理平台多页面界面设计稿矩阵',
        caseStudy: case01CaseStudy,
        services: ['需求理解', '流程梳理', '界面设计', '设计规范']
    },
    {
        slug: 'cost-software-upgrade', index: '02', title: '造价软件产品升级总结',
        summary: '围绕造价软件跨平台、云化与智能化升级，从用户研究、竞品分析到交互和视觉体系重构，梳理产品体验设计与验证过程。',
        category: '桌面软件', context: '造价软件产品升级', kind: 'desktop', theme: 'frame',
        cover: '/images/case-03-cover-original.webp',
        cardCover: '/images/case-02/card-cover.png',
        cardCoverAlt: '新点清单造价软件标准版 V11 案例封面',
        coverFull: '/images/case-03-cover-original.png',
        coverAlt: '造价软件升级版多页面设计稿错位拼贴封面',
        article: true,
        services: ['用户研究', '产品策略', '交互设计', '视觉规范']
    },
    {
        slug: 'ai-conversation-design', index: '03', title: 'AI 会话式交互设计',
        summary: '围绕 EUI4.0 迭代，梳理 AI 对话界面的核心功能与竞品设计，并通过住政通、智能问办等场景探索助理式 AI 的产品体验。',
        category: '网站', context: 'CUI 会话式交互设计', kind: 'website', theme: 'frame',
        cover: '/images/case-ai-conversation/cover.png',
        coverAlt: 'AI agent 与 CUI 会话式交互设计案例封面',
        article: true,
        services: ['功能架构', '竞品分析', '会话交互', '多场景设计']
    },
    {
        slug: 'jiangsu-housing-safety', index: '04', title: '江苏省房屋安全数字化监管平台',
        summary: '围绕房屋安全全生命周期管理，设计监管平台、公共服务门户、移动应用与全省房屋建筑一张图，支撑多角色协同和隐患消险闭环。',
        category: '系统 / 网站 / 移动端 / 可视化', context: '江苏省房屋安全数字化监管', kind: 'system', tags: ['system', 'website', 'mobile', 'visualization'], theme: 'mesh',
        cover: '/images/case-housing-safety/cover-v2.png',
        coverAlt: '江苏省房屋安全数字化监管平台案例封面',
        article: true,
        services: ['业务梳理', '多角色适配', '跨端设计', '可视化大屏']
    },
    {
        slug: 'cost-cloud', index: '05', title: '新点造价云—造价管理系统',
        summary: '面向造价站、协会、咨询单位与施工企业，规划 SaaS 化造价云产品，连接工程造价文件的在线管理、分析与使用。',
        category: '系统', context: '造价云产品设计', kind: 'system', theme: 'mesh',
        cover: '/images/case-03-cloud/cover.webp',
        coverFull: '/images/case-03-cloud/cover.png',
        coverAlt: '新点造价云—造价管理系统案例封面',
        caseStudy: costCloudCaseStudy,
        services: ['产品分析', '信息架构', '交互设计', '视觉设计']
    },
    {
        slug: 'construction-design-system', index: '06', title: '建设业务场景定制化组件',
        summary: '从业务场景与竞品分析出发，建立契合建设行业的交互、视觉与业务组件体系，并在多个产品中推广复用。',
        category: '设计系统', context: '建设业务场景定制化组件', kind: 'design-system', theme: 'stack',
        cover: '/images/case-08-design-system/cover-v3.png',
        coverAlt: '建设业务场景定制化组件案例封面',
        article: true,
        services: ['业务场景分析', '竞品分析', '设计规范', '业务组件']
    },
    {
        slug: 'cim-product-design', index: '07', title: 'CIM 产品设计总结',
        summary: '围绕城市信息模型平台，梳理 CIM 基础概念、设计要素与应用参考，呈现数据查询、空间分析和三维模拟等核心能力。',
        category: 'CIM/可视化', context: 'CIM 产品设计总结', kind: 'visualization', theme: 'mesh',
        cover: '/images/case-09-cim/cover-v2.png',
        coverAlt: 'CIM 产品设计总结案例封面',
        imageSequence: [
            { src: '/images/case-09-cim/01-introduction.png', alt: 'CIM 介绍与基础概念' },
            { src: '/images/case-09-cim/02-design-elements.png', alt: 'CIM 设计要素与平台案例' },
            { src: '/images/case-09-cim/03-references.png', alt: 'CIM 设计参考与案例地址' },
        ],
        services: ['CIM 基础概念', '产品设计要素', '三维可视化', '设计参考']
    },
    {
        slug: 'floor-model-platform', index: '08', title: '自创3D楼层建模与发布平台',
        summary: '将楼层模型整理为可独立发布、可嵌入业务系统的三维空间查看器，支持旋转、平移、缩放与房间联动。',
        category: '3D楼层', context: '三维模型与静态发布', kind: 'floor-3d', tags: ['other'], theme: 'orbit',
        cover: '/images/case-04-floor-cover.webp',
        cardCover: '/images/case-04-card-cover.png',
        cardCoverAlt: '蓝天背景中的三维办公楼层模型',
        coverFull: '/images/case-04-floor-cover.png',
        coverAlt: '三维楼层建模与发布平台空间浏览器封面',
        caseStudy: floorModelCaseStudy,
        services: ['三维楼层', '模型查看', '静态发布', '房间联动']
    },
    {
        slug: 'floor-25d-model', index: '09', title: '2.5D楼层模型',
        summary: '楼层空间的 2.5D 模型展示。',
        category: '3D楼层', kind: 'floor-3d', tags: ['other'], theme: 'orbit',
        cover: '/images/case-floor-25d/01.png',
        coverAlt: '2.5D 楼层模型空间展示',
        media: [
            { type: 'image', src: '/images/case-floor-25d/01.png', alt: '2.5D 楼层模型空间展示一' },
            { type: 'image', src: '/images/case-floor-25d/02.png', alt: '2.5D 楼层模型空间展示二' },
            { type: 'image', src: '/images/case-floor-25d/03.png', alt: '2.5D 楼层模型平面展示' },
            { type: 'image', src: '/images/case-floor-25d/04.png', alt: '2.5D 楼层模型可视化应用' },
        ],
        services: ['2.5D 楼层', '空间展示']
    },
    {
        slug: 'ai-night-orbit', index: '10', title: '夜景环绕视频AI生成',
        summary: '以夜景建筑为主体，探索 AI 生成的环绕镜头与科技感光效。',
        category: 'AI视频 / 夜景环绕', kind: 'ai-video', tags: ['other'], theme: 'orbit',
        cover: '/images/case-06-night-second.jpg',
        coverAlt: 'AI 生成夜景建筑环绕视频画面',
        media: [
            { type: 'video', src: '/videos/case-06-night-02.mp4', poster: '/images/case-06-night-second.jpg', title: '夜景环绕视频 AI 生成作品一' },
            { type: 'video', src: '/videos/case-06-night-01.mp4', poster: '/images/case-06-night-cover.jpg', title: '夜景环绕视频 AI 生成作品二' },
        ],
        services: ['AI 视频', '夜景环绕', '视觉表现']
    }
];
