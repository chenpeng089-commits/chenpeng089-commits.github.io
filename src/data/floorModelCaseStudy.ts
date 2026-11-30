import type { CaseStudySection } from '../types/project';

const cover = '/images/case-04-floor-cover.png';
const viewer = '/three/floor-model-20261118030923-1l3a/index.html';

export const floorModelCaseStudy: CaseStudySection[] = [
    {
        id: 'floor-overview', number: '01', eyebrow: 'PROJECT OVERVIEW', title: '项目概览',
        summary: '以三维楼层为载体，建立可独立发布、可嵌入业务页面的空间查看体验。',
        image: cover, imageAlt: '三维楼层空间浏览器界面', imageWidth: 1920, imageHeight: 1080,
        blocks: [
            { type: 'paragraph', text: '从楼层模型到 Web 查看页，交付可静态部署的三维场景。模型包含建筑墙体、地面与家具门等图层，并配有房间数据，支持后续与业务菜单联动。' },
            { type: 'paragraph', text: '查看器以轻量交互为主：鼠标左键旋转、右键平移、滚轮缩放；页面内不放置显性的控制按钮，让模型成为视觉主体。' },
        ],
    },
    {
        id: 'floor-viewer', number: '02', eyebrow: 'INTERACTIVE MODEL', title: '三维楼层查看',
        summary: '直接在案例页面中操作模型，查看空间结构与楼层细节。',
        image: cover, imageAlt: '三维楼层空间浏览器界面', imageWidth: 1920, imageHeight: 1080,
        blocks: [
            { type: 'viewer', src: viewer, title: '自创3D楼层建模与发布平台三维模型查看器' },
        ],
    },
    {
        id: 'floor-delivery', number: '03', eyebrow: 'DELIVERY', title: '发布与房间联动',
        summary: '将模型、场景清单与房间数据整理为同源静态资源，便于嵌入和后续扩展。',
        image: cover, imageAlt: '三维楼层空间浏览器界面', imageWidth: 1920, imageHeight: 1080,
        blocks: [
            { type: 'paragraph', text: '模型以 GLB 格式发布，scene-manifest.json 定义场景与模型路径，rooms.json 保存房间清单。查看器和资源文件位于同一目录，通过相对路径加载，可作为独立页面打开，也可嵌入作品集。' },
            { type: 'paragraph', text: '当前房间清单包含 6 个房间。嵌入业务系统时，可通过 postMessage 协议获取房间列表、聚焦房间、选择对象和重置视角；具体业务菜单及权限由父级系统负责。' },
        ],
    },
];
