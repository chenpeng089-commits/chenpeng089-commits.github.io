import type { Project } from '../types/project';
import { cimCaseStudy } from './cimCaseStudy';
import { case01CaseStudy } from './case01CaseStudy';

// 01–03 使用用户提供的项目资料；04–08 是可替换的概念示例。
export const projects: Project[] = [
    {
        slug: 'hengqin-construction-approval', index: '01', title: '工程建设项目审批管理平台',
        summary: '面向横琴粤澳深度合作区的工程建设审批场景，梳理项目流程与信息呈现，覆盖网厅、审批后台与资质备案管理。',
        category: '政务网站 / UX·UI', context: '横琴粤澳深度合作区', kind: 'website', theme: 'signal',
        cover: '/images/case-01-cover.png',
        coverAlt: '工程建设项目审批管理平台多页面界面设计稿矩阵',
        caseStudy: case01CaseStudy,
        services: ['需求理解', '流程梳理', '界面设计', '设计规范']
    },
    {
        slug: 'cim-city', index: '02', title: 'CIM+城市驾驶舱',
        summary: '围绕城市信息模型，设计渣土车治理与智慧工地两类驾驶舱场景，将三维空间、实时监测和任务处置连接为可视化流程。',
        category: '城市可视化 / 数字孪生', context: '渣土车治理 · 智慧工地', kind: 'visualization', theme: 'form',
        cover: '/images/case-02/image-08.png',
        coverAlt: 'CIM 城市驾驶舱渣土车治理全局视图，展示三维城市与预警数据',
        caseStudy: cimCaseStudy,
        services: ['CIM场景规划', '三维交互', '数据可视化', '处置流程']
    },
    {
        slug: 'cost-software-upgrade', index: '03', title: '造价软件产品升级总结',
        summary: '围绕造价软件跨平台、云化与智能化升级，从用户研究、竞品分析到交互和视觉体系重构，梳理产品体验设计与验证过程。',
        category: '文章 / 产品体验设计', context: '造价软件产品升级', kind: 'article', theme: 'frame',
        cover: '/images/case-03-cover-original.png?v=2',
        coverFull: '/images/case-03-cover-original.png',
        coverAlt: '造价软件升级版多页面设计稿错位拼贴封面',
        article: true,
        services: ['用户研究', '产品策略', '交互设计', '视觉规范']
    },
    {
        slug: 'analytics', index: '04', title: '运营指标分析平台',
        summary: '概念示例：让趋势、异常和关键指标在分析流程中更容易被发现。',
        category: '数据可视化 / 分析', kind: 'visualization', theme: 'mesh', artLabel: 'ANALYTICS',
        services: ['指标结构', '交互设计', '图表规范'],
        challenge: '概念命题：密集数据如何保持可读并支持深入查看？',
        approach: '建立概览到明细的渐进层级，使用一致的筛选和对比方式。',
        outcome: '展示分析首页与指标详情的概念设计。'
    },
    {
        slug: 'booking-app', index: '05', title: '服务预约移动应用',
        summary: '概念示例：把预约、确认与进度查询整理为顺畅的移动流程。',
        category: '移动应用 / 服务流程', kind: 'mobile', theme: 'orbit', artLabel: 'BOOKING\nAPP',
        services: ['用户流程', '移动交互', '界面设计'],
        challenge: '概念命题：如何减少预约过程中的反复填写与信息遗漏？',
        approach: '以任务进度、分步填写和关键确认节点组织操作。',
        outcome: '展示预约路径与订单状态页面的概念视觉。'
    },
    {
        slug: 'wellness-app', index: '06', title: '健康记录移动应用',
        summary: '概念示例：以简洁的记录方式帮助用户回顾日常状态变化。',
        category: '移动应用 / 信息体验', kind: 'mobile', theme: 'stack', artLabel: 'DAILY\nLOG',
        services: ['体验策略', '移动界面', '视觉系统'],
        challenge: '概念命题：日常记录如何足够轻量，又便于回看？',
        approach: '使用低负担输入、时间线与状态摘要连接记录和回顾。',
        outcome: '展示记录、趋势与个人档案页面的概念设计。'
    },
    {
        slug: 'workspace', index: '07', title: '设计协作工作台',
        summary: '概念示例：在桌面端统一文件、任务与团队反馈的工作路径。',
        category: '桌面软件 / 工作台', kind: 'desktop', theme: 'grid', artLabel: 'WORK\nSPACE',
        services: ['工作流设计', '桌面交互', '组件规范'],
        challenge: '概念命题：多任务并行时如何维持清晰的工作上下文？',
        approach: '以项目空间、任务状态和内容预览组织桌面信息。',
        outcome: '展示协作工作台及文件详情的概念视觉。'
    },
    {
        slug: 'resource-client', index: '08', title: '资源管理客户端',
        summary: '概念示例：让复杂资源的检索、分类与批量操作更直观。',
        category: '桌面软件 / 管理工具', kind: 'desktop', theme: 'wave', artLabel: 'RESOURCE\nSYSTEM',
        services: ['信息架构', '桌面界面', '设计系统'],
        challenge: '概念命题：高密度资源列表如何兼顾效率与辨识度？',
        approach: '统一筛选、预览和批量操作的布局与反馈方式。',
        outcome: '展示资源列表、详情与管理操作的概念设计。'
    }
];
