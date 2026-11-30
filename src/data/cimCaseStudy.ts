import type { CaseStudySection } from '../types/project';

// Source: cases/CIM+城市驾驶舱设计案例分享.md. Images are local copies of the source article assets.
const image = (number: number) => `/images/case-02/image-${String(number).padStart(2, '0')}.png`;

export const cimCaseStudy: CaseStudySection[] = [
    {
        id: 'cim-background', number: '01', eyebrow: 'BACKGROUND & CAPABILITY', title: '从城市信息模型出发',
        summary: 'CIM 将 GIS、BIM 与物联网数据连接到同一城市空间。项目聚焦其中的城市驾驶舱，选择渣土车治理和智慧工地两个场景，探索从空间感知到业务处置的路径。',
        image: image(2), imageAlt: 'CIM 基础能力与应用场景的思维导图', imageWidth: 1133, imageHeight: 1044, imageCaption: 'CIM 基础能力与应用场景',
        gallery: [{ src: image(3), alt: 'CIM 基础平台、示范应用系统与城市驾驶舱的总体规划图', width: 1075, height: 699, caption: '基础平台、示范应用与城市驾驶舱的总体规划' }],
        jumpLabel: '项目背景'
    },
    {
        id: 'vehicle-context', number: '02', eyebrow: 'CONSTRUCTION TRUCK GOVERNANCE', title: '渣土车治理：建立处置闭环',
        summary: '传统平面地图能展示车辆位置，却难以连接预警研判与后续处置。方案借助三维城市模型、实时车辆数据和周边监控资源，让风险识别、核实与任务分配形成闭环。',
        image: image(4), imageAlt: '渣土车违规倾倒、超速超载和违停造成的安全与环境问题', imageWidth: 1448, imageHeight: 421, imageCaption: '治理场景中的主要风险',
        gallery: [
            { src: image(5), alt: '传统 GIS 平面地图中的渣土车路线展示', width: 861, height: 446, caption: '原有平面化监控方式' },
            { src: image(6), alt: 'CIM 渣土车治理的拟真展示、虚实融合、AI 推荐与治理闭环优势', width: 1439, height: 380, caption: 'CIM 能力带来的设计机会' },
            { src: image(7), alt: '渣土车治理从全局视图到预览、处置及移动协同的产品架构', width: 1417, height: 633, caption: '全局感知、预警预览、综合处置与移动协同' }
        ],
        jumpLabel: '渣土车治理'
    },
    {
        id: 'vehicle-overview', number: '02.1', eyebrow: 'GLOBAL & PREVIEW', title: '全局态势与预警预览',
        summary: '在城市三维空间中呈现车辆方位、路线和状态，结合预警列表与统计趋势提供全局判断。进入预览后，管理人员可拉近车辆视角，调用沿途视频和抓拍信息核实警情。',
        image: image(8), imageAlt: '渣土车治理驾驶舱全局视图，展示三维城市、车辆和预警数据', imageWidth: 1266, imageHeight: 710, imageCaption: '全局视图：车辆、预警与趋势同屏呈现',
        gallery: [{ src: image(9), alt: '渣土车预览视图，展示车辆状态、行驶路径与沿途监控', width: 1266, height: 705, caption: '预览视图：拉近视角核实车辆状态' }]
    },
    {
        id: 'vehicle-response', number: '02.2', eyebrow: 'RESPONSE WORKFLOW', title: '从研判到任务处置',
        summary: '针对违规倾倒、违停和超速预警，系统结合距离、业务类型与处置资源推荐方案；管理人员核实后分配任务，处理人通过移动端确认并反馈结果。',
        image: image(10), imageAlt: '渣土车预警处置视图，展示周边人员与监控资源推荐', imageWidth: 1266, imageHeight: 697, imageCaption: '综合处置：结合空间分析推荐可调配资源',
        gallery: [
            { src: image(11), alt: '移动端待办详情、任务处置与结果反馈界面', width: 1255, height: 711, caption: '移动端任务接收与处置反馈' },
            { src: image(12), alt: '车辆超速预警与最佳拦截点分析界面', width: 1265, height: 713, caption: '超速场景中的拦截点与人员推荐' }
        ]
    },
    {
        id: 'site-overview', number: '03', eyebrow: 'SMART CONSTRUCTION SITE', title: '智慧工地：看见项目与环境',
        summary: '把工地分布、噪声和扬尘监测放入城市三维空间，支持从全区态势进入具体项目，并查看不同监测指标的空间影响。',
        image: image(13), imageAlt: '智慧工地的全区视图与工地视图产品架构', imageWidth: 1427, imageHeight: 518, imageCaption: '智慧工地的两层视图结构',
        gallery: [
            { src: image(14), alt: '智慧工地全区项目分布驾驶舱界面', width: 1254, height: 709, caption: '项目点位与全区态势' },
            { src: image(15), alt: '工地噪声监测的地图分布与告警界面', width: 1266, height: 712, caption: '噪声监测与预警分布' },
            { src: image(16), alt: '噪声分贝影响范围的三维空间分析界面', width: 1266, height: 639, caption: '从分贝数据进入影响范围分析' }
        ],
        jumpLabel: '智慧工地'
    },
    {
        id: 'site-monitoring', number: '03.1', eyebrow: 'MONITORING CENTER', title: '预警中心与现场管理',
        summary: '以工地模型为入口串联设备监控、现场视频、施工进度与安全巡检；对预警点位定位、对实际与计划进度进行对比，帮助管理人员理解问题发生的位置和状态。',
        image: image(17), imageAlt: '智慧工地预警中心与工地 BIM 模型总览', imageWidth: 965, imageHeight: 554, imageCaption: '预警中心总览',
        gallery: [
            { src: image(18), alt: '工地视频监控点位与现场画面界面', width: 963, height: 548, caption: '设备点位与现场实况' },
            { src: image(19), alt: '施工实际进度与计划进度的模型对比界面', width: 963, height: 548, caption: '实际进度与计划进度对比' },
            { src: image(20), alt: '工地安全巡检点位和巡检记录界面', width: 965, height: 547, caption: '安全巡检点位与记录' }
        ]
    },
    {
        id: 'site-tour', number: '03.2', eyebrow: 'VIRTUAL TOUR', title: '云观摩与空间漫游',
        summary: '利用飞行漫游与第一人称视角，让浏览者沿工地建设模型查看节点信息和项目进展。',
        image: image(21), imageAlt: '智慧工地云观摩节点漫游界面', imageWidth: 1248, imageHeight: 707, imageCaption: '模型中的观摩路线与节点',
        gallery: [{ src: image(22), alt: '智慧工地云观摩第一人称漫游视图', width: 964, height: 542, caption: '第一人称空间漫游' }]
    },
    {
        id: 'cim-delivery', number: '04', eyebrow: 'DELIVERY & REFLECTION', title: '落地与设计复盘',
        summary: '原文记录：渣土车治理场景已开发并落地到项目，智慧工地开发工作基本结束，业务系统仍待后续补全。设计复盘强调以图形化、可视化操作连接空间模型与业务流程，并通过产品、交互、视觉和开发协作不断校准实现效果。',
        image: image(23), imageAlt: '渣土车治理已落地、智慧工地与业务系统仍在完善的项目状态图', imageWidth: 1155, imageHeight: 272, imageCaption: '原资料记录的阶段性落地状态',
        gallery: [{ src: image(24), alt: '在三维建筑模型中发起质量监督的操作示意', width: 1102, height: 622, caption: '图形化操作如何连接模型查看与业务发起' }],
        jumpLabel: '落地与复盘'
    }
];
