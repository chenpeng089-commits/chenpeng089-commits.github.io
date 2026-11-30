# 设计师个人作品集

## GitHub Pages 发布

推送到 `main` 后，`.github/workflows/deploy-pages.yml` 会构建 Vite 项目并发布 `dist/`。GitHub Pages 版本使用哈希路由（例如 `/#/projects`），可直接打开案例页面。GitHub Pages 只能托管静态文件，不能运行本项目的 Node 访问控制与访客日志服务；需要这些功能时请使用支持 Node 的服务器部署。

案例一的正文现由 `src/content/case-01.json` 驱动，按七个章节展示用户提供的项目资料及 22 张本地图；图片位于 `public/images/case-01-document/`。重新导入素材可运行 `node scripts/import-case-01.mjs <源文件路径>`。

基础工程使用 React、TypeScript、Vite 和 React Router。首页首屏左侧介绍陈鹏对数字产品界面逻辑与用户体验的关注，右侧以动态流程插画呈现需求梳理、原型推演、视觉表达与重构落地；背景保留科技暗纹、漂浮粒子与鼠标响应。首页精选案例默认展示 6 项，“查看全部项目”跳转至 `/projects`，该页展示全部 8 项并支持分类筛选。前三个案例使用用户提供的项目资料：工程建设审批平台来自 `cases/项目经验分享.md`，CIM+城市驾驶舱来自 `cases/CIM+城市驾驶舱设计案例分享.md`，造价软件产品升级文章来自 `src/content/case-03.md`；其余 5 项仍为演示内容。站点英文署名为 `By Arlo Chen`。

## 本地运行

```bash
npm install
npm run dev
```

打开终端显示的 Vite 地址，通常是 [http://127.0.0.1:5173/](http://127.0.0.1:5173/)。不要用 VS Code Live Server 打开根目录的 `index.html`：浏览器不能直接执行 `src/main.tsx`，会出现空白页及 MIME 类型错误。

构建检查：`npm run build`。

## 网站访问控制

- 连续点击左上角 `By Arlo Chen` 三次，可打开访问设置。管理员验证后可设为私密，或公开一周、一月、一年；到期自动恢复私密。
- 私密访问由服务端拦截页面与图片请求。访客输入密码后获得访问会话；管理员可单独修改访客密码。初始访客密码与管理员密码相同，修改访客密码或切换为私密时，旧访客会话失效。
- 管理员可分页查看访问日志，包含服务器记录的 IP、时间、页面路径和验证事件。日志保存在本地 `data/access-log.jsonl`。
- 管理员密码的哈希保存在不纳入版本控制的 `.env.local`；部署时也可通过服务器环境变量 `ADMIN_PASSWORD_HASH` 提供。访问设置和会话密钥保存在 `data/access.json`，部署环境需保留并允许写入 `data/`。
- 生产环境使用 `npm run build` 后运行 `npm run start`，默认端口 4173。`npm run dev` 和 `npm run preview` 也接入同一访问控制。**必须通过支持 Node 的服务部署**；只上传 `dist/` 到纯静态托管平台会绕过访问限制。生产环境应启用 HTTPS；若位于可信反向代理后，可设置 `TRUST_PROXY=1` 记录代理传来的访客 IP。

## 目录

- `src/pages/`：首页、项目案例列表与案例详情路由
- `src/components/`：公共导航、页脚和案例卡片
- `src/components/ProcessIllustration.tsx`：首屏全流程动态插画
- `src/components/SelectedWork.tsx`：首页精选案例与项目案例页共用的卡片网格、分类筛选
- `src/components/CaseStudyPage.tsx`：真实项目共用的分段图文案例页
- `src/components/ArticlePage.tsx`：文章案例的阅读页
- `src/components/CaseImageLightbox.tsx`：图片放大、滚轮缩放与拖动查看
- `src/components/AccessSettings.tsx`：管理员访问设置与日志面板
- `server/access.mjs`：服务端访问校验、公开期限及日志
- `src/content/case-03.md`：第三个案例的文章正文
- `src/data/cimCaseStudy.ts`：第二个案例的章节、图片与说明
- `src/data/projects.ts`：案例内容入口
- `src/types/project.ts`：案例字段定义
- `src/styles/base.css`：视觉样式、响应式布局与动效规则
- `src/styles/dark.css`：全站深色视觉系统
- `src/styles/work-grid.css`：精选案例双列卡片与筛选样式
- `src/styles/hero-split.css`：首屏左右布局与流程动效
- `src/styles/case-study.css`：项目案例图文页样式
- `src/styles/article.css`：文章详情页样式
- `src/components/MotionEffects.tsx`：滚动显现与桌面指针视差
- `images/`、`fonts/`：后续素材目录

添加案例时，在 `src/data/projects.ts` 中替换演示数据。真实图片可放入 `public/images/` 后使用 `/images/文件名` 引用，再逐步替换 `ProjectArtwork` 中的演示视觉。
