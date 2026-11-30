import type { CaseStudyBlock, CaseStudySection } from '../types/project';

const image = (number: number) => `/images/case-03-cloud/image-${String(number).padStart(2, '0')}.webp`;
const original = (number: number) => `/images/case-03-cloud/image-${String(number).padStart(2, '0')}.png`;
const paragraph = (text: string): CaseStudyBlock => ({ type: 'paragraph', text });
const subheading = (text: string): CaseStudyBlock => ({ type: 'subheading', text });
const figure = (number: number, alt: string): CaseStudyBlock => ({ type: 'image', src: image(number), fullSrc: original(number), alt });

export const costCloudCaseStudy: CaseStudySection[] = [
    {
        id: 'cloud-overview', number: '01', eyebrow: 'PRODUCT OVERVIEW', title: '产品概述',
        summary: '围绕造价政策改革和数据应用需求，规划面向不同客户的 SaaS 化造价云产品。',
        image: image(1), imageAlt: '造价云产品设计机会', imageWidth: 1078, imageHeight: 713,
        blocks: [
            subheading('产品背景'),
            paragraph('造价政策改革不断推进，造价大数据热度也越来越高。造价站、协会、咨询单位、施工企业等各方，都希望建立能用且适配自身要求的造价大数据平台。各方需求多样，对造价大数据的要求差异显著，因此需要针对不同客户提供不同的产品解决方案，满足实际所需。'),
            subheading('产品定位'),
            paragraph('造价云产品是一款重点的 SaaS 化营运产品。用户无需购买、安装、更新或维护硬件、中间件及软件，可通过 Web 浏览器登录账户使用服务。为满足运营要求，产品规划为个性化前台用户界面与基于 F9 框架的后台管理系统相结合，主要实现工程造价文件的在线管理、分析和使用。'),
        ],
    },
    {
        id: 'cloud-analysis', number: '02', eyebrow: 'DESIGN ANALYSIS', title: '设计分析',
        summary: '从用户特点、设计机会与用户画像出发，明确产品的关键方向和核心功能。',
        image: image(1), imageAlt: '造价云设计机会分析', imageWidth: 1078, imageHeight: 713,
        blocks: [
            subheading('用户特点'),
            paragraph('• 有大量工程造价文件积累。\n• 尚未开展清单、材价、指标分析，或相关分析工作开展难度大。\n• 工程、材价、清单、指标积累缺少统一平台和有效方案，通常存放在 Excel 或工程文件中，不易管理。\n• 业务开展需借助指标、清单和材价数据提高效率与质量，例如自动组价、快速载价、审核工程文件质量、快速估算和模拟清单。\n• 业务开展高度依赖员工个人经验与能力，老员工离职可能造成数据资产流失，新人接手慢。'),
            subheading('设计机会'),
            figure(1, '造价云产品设计机会分析图'),
            subheading('用户画像'),
            paragraph('基于用户角色分类，抽象出两类用户模型。'),
            figure(2, '造价云用户画像一'),
            figure(3, '造价云用户画像二'),
            subheading('三个关键方向'),
            paragraph('打通生态闭环，建造产品护城河；拓展数据应用场景，让数据发挥价值；打造贴合业务需求的信息呈现，提升产品体验。'),
            subheading('产品核心功能汇聚'),
            paragraph('产品规划设计并非一蹴而就。设计侧与产品线多轮深入探讨，结合前期分析产出的用户诉求与痛点，权衡设计利弊及成本后，对产品推出的目标达成一致。'),
            figure(4, '造价云产品核心功能规划图'),
        ],
    },
    {
        id: 'cloud-execution', number: '03', eyebrow: 'DESIGN EXECUTION', title: '设计执行',
        summary: '走查既有产品，梳理典型场景，并将信息架构与概念设计逐步落实。',
        image: image(5), imageAlt: '现有造价云产品体验走查', imageWidth: 2544, imageHeight: 1399,
        blocks: [
            subheading('现有产品体验走查'),
            paragraph('共提取共性问题 11 例、可用性问题 4 例、体验问题 10 例、美观度问题 5 例、建议类问题 8 例。'),
            figure(5, '现有产品体验走查问题汇总'),
            subheading('典型场景总结'),
            paragraph('梳理典型场景页面，为整体框架设计打下基础。场景包括：分步填写海量信息、伴随项目层级结构操作、双表格查看和操作、复杂数据筛选、多 Tab 详情查看、指标设计器及文件管理。'),
            subheading('概念设计（部分）'),
            figure(6, '造价云产品概念设计'),
            subheading('架构设计'),
            paragraph('对整个产品的功能架构进行梳理，优化信息层级。'),
            figure(7, '造价云产品功能架构图'),
        ],
    },
    {
        id: 'cloud-visual', number: '04', eyebrow: 'VISUAL DESIGN', title: '视觉表现',
        summary: '以连续的界面设计图展示造价云产品的视觉语言和核心页面。',
        image: image(8), imageAlt: '造价云视觉表现一', imageWidth: 2395, imageHeight: 1376,
        blocks: [
            figure(8, '造价云视觉表现一'),
            figure(9, '造价云视觉表现二'),
            figure(10, '造价云视觉表现三'),
            figure(11, '造价云视觉表现四'),
            figure(12, '造价云视觉表现五'),
        ],
    },
    {
        id: 'cloud-screens', number: '05', eyebrow: 'DESIGN SCREENS', title: '部分设计稿',
        summary: '展示产品方案中的部分完整设计稿与关键页面。',
        image: image(13), imageAlt: '造价云部分设计稿一', imageWidth: 1821, imageHeight: 1000,
        blocks: [
            figure(13, '造价云部分设计稿一'),
            figure(14, '造价云部分设计稿二'),
            figure(15, '造价云部分设计稿三'),
            figure(16, '造价云部分设计稿四'),
            figure(17, '造价云部分设计稿五'),
        ],
    },
];
