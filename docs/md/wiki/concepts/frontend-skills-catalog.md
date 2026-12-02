---
title: "前端与 UI 设计 Skills 全景地图"
date: "2026-12-02"
source: "本机已安装 Skills 盘点与整理"
url: ""
---

# 前端与 UI 设计 Skills 全景地图

> 按「页面实现、视觉设计、审查规范、浏览器自动化、图表与资产工具」五类盘点本机已安装的前端与 UI 相关 Skills，并给出不同开发场景下的推荐组合（纯后端、内容写作与运维类 Skill 不在本文范围内）。

<!-- more -->

## 核心结论

- **最常用的 8 个核心前端 Skills**：`frontend-design`、`html`、`react-best-practices`（或 `vercel-react-best-practices`）、`webapp-testing`、`fixing-accessibility`、`figma-implement-design`、`design-review`、`baseline-ui`。
- **分工原则**：实现类 Skill 管「结构、组件与代码质量」，风格/设计类 Skill 管「视觉语言、配色与排版气质」，测试与审查类 Skill 管「无障碍、SEO 与真机验收」。

---

## 一、前端实现与框架

| Skill ID | 专注做什么 |
|---|---|
| `frontend-design` | 创建生产级 Web 页面、Landing Page、Dashboard、React 组件和 HTML/CSS 界面，强调高质量视觉与反模板化设计 |
| `anthropic-frontend-design` | 提供有辨识度、刻意设计的 UI 美学与排版指导，适合新建界面或重塑现有页面 |
| `react-best-practices` / `vercel-react-best-practices` | 按 Vercel Engineering 指南优化 React / Next.js 性能、组件结构、数据获取和 Bundle 体积 |
| `html` | 创建单文件自包含 HTML 交付物（报告、解释页、Landing Page、工具、演示稿），并负责路由到专精子技能 |
| `html-prototype` | 创建高保真、响应式、可交互的 HTML 原型和产品 Mockup |
| `html-wireframe` | 创建低保真 HTML 线框图，在视觉设计前先验证信息层级、导航、任务流与响应式结构 |
| `html-plan` | 将复杂计划整理成层级清晰、可追踪、可审查的自包含 HTML 计划页 |
| `html-diagram` | 用自包含 HTML 制作澄清关系、时序、拓扑、状态或层级结构的交互式图表 |
| `shadcn` | 使用 Shadcn/ui 风格构建极简、干净、utility-first 的可复用界面组件 |
| `ant` | 使用结构化、企业级设计语言构建数据密集型后台与管理系统 |
| `material` | 使用 Google Material Design 构建分层表面、动态主题与内置动效界面 |
| `stitch` | 为数据驱动工作流构建高对比度企业界面、拖拽交互与结构化布局 |
| `stitch-skill` | 为 Google Stitch 生成防通用化（anti-generic）的语义化 `DESIGN.md` 设计系统规范 |
| `figma-implement-design` | 将 Figma 设计稿转换成生产级应用代码，追求 1:1 视觉还原 |
| `image-to-code-skill` | 先生成或深度分析设计图，再将视觉稿高保真还原为网页代码 |
| `redesign-skill` | 审计并升级现有网站或应用，识别通用 AI 套路并在不破坏功能的前提下提升设计品质 |
| `clone-website` | 按区块提取资源、CSS 与内容并并行派发构建代理，用于逆向分析与复刻网站 |
| `baseline-ui` | 快速清理 UI 代码中的粗糙感，修复间距、层级、排版与小布局问题 |
| `minimal-code-discipline` | 用最小正确 diff 写代码，遵循存在性优先与复用原则，避免过度抽象 |

---

## 二、视觉设计与设计风格

此类 Skill 主要决定「页面应该长什么样」，通常与 `frontend-design`、`html` 或 `huashu-design` 配合使用。

### 2.1 设计系统与评审驱动

| Skill ID | 专注做什么 |
|---|---|
| `design-artifact` | 为 HTML 页面、报告、Landing Page、演示稿选择配色、字体搭配、布局与主题方向 |
| `create-design-md` | 从现有代码库或线上网站逆向提取设计令牌与视觉语言，生成持久化 `DESIGN.md` |
| `design-review` | 以设计师视角做 QA，排查视觉不一致、间距、层级、AI Slop 与慢交互并修复 |
| `design-shotgun` | 并行生成多种 AI 设计变体并打开对比板，收集结构化反馈后迭代 |
| `ui-skills-root` | 在 UI 相关工作开始前，通过 `ui-skills` CLI 选取最小有用的 UI 技能上下文 |
| `soft-skill` | 对标高端设计机构标准，约束字体、间距、阴影、卡片结构与动效，禁用廉价默认样式 |
| `taste-skill` | 反 AI Slop 前端技能，先读需求推断设计方向，重设计前先做审计与预检 |
| `taste-skill-v1` | 原版 v1 `taste-skill`，用于需要保持旧版行为兼容的项目 |
| `gpt-tasteskill` | 强随机布局变化、AIDA 页面结构、无间隙 Bento 网格与 GSAP ScrollTrigger 动效工程 |
| `minimalist-skill` | 干净的编辑部风格界面：暖单色配色、字体对比、扁平 Bento 网格与克制留白 |

### 2.2 风格流派预设（Style Presets）

| 类别 | Skill ID | 风格特征 |
|---|---|---|
| 极简与现代 | `minimal` / `clean` / `sleek` / `spacious` / `contemporary` | 大留白、克制配色、细线分割、Bento 网格与暗色模式支持 |
| 高端与商务 | `premium` / `refined` / `professional` / `corporate` / `enterprise` / `power` | Apple 式精密间距、可信商务网格、深色云平台玻璃面板、高档单色标题 |
| 印刷与编辑 | `editorial` / `modern` / `basic` / `paper` / `claude` / `terracotta` / `impeccable` / `riso` | 衬线标题、杂志排版、暖象牙/陶土纸面质感、双色 Risograph 印刷风 |
| 表达与创意 | `bold` / `artistic` / `creative` / `expressive` / `vibrant` / `colorful` / `gradient` | 高对比重字体、大色块、渐变层次、强角色感与动态能量 |
| 亲和与叙事 | `friendly` / `cafe` / `fiction` / `lingo` / `agentic` / `storytelling` / `immersive` / `levels` | 圆角柔和配色、手绘绘本风、连续画布叙事、转化导向去摩擦设计 |
| 粗野与工业 | `brutalism` / `brutalist-skill` / `neobrutalism` / `mono` / `geometric` | 粗边框撞色、瑞士印刷 + 军用终端美学、等宽黑客风、精确几何网格 |
| 拟物与材质 | `glassmorphism` / `claymorphism` / `neumorphism` / `skeumorphism` / `dithered` | 毛玻璃模糊、黏土立体圆角、新拟物凹凸阴影、物理材质拟真、复古点阵抖动 |
| 科幻与复古 | `cosmic` / `futuristic` / `matrix` / `dramatic` / `fantasy` / `perspective` / `pulse` / `roku` / `vintage` | 霓虹科幻、黑客帝国暗黑、等距 3D 透视、戏剧化构图、50–90 年代怀旧颗粒 |
| 手绘与游戏 | `sketch` / `doodle` / `pacman` / `sega` / `tetris` / `bento` | 铅笔手绘、涂鸦手写体、像素街机硬边按键、方块高能布局、Bento 模块化卡片 |

---

## 三、可访问性、SEO 与质量审查

| Skill ID | 专注做什么 |
|---|---|
| `fixing-accessibility` | 审计与修复 HTML 无障碍问题：ARIA 标签、键盘导航、焦点管理、对比度与表单错误 |
| `fixing-metadata` | 审计与修复页面 title、description、canonical、Open Graph、Twitter Card、favicon、JSON-LD 与 robots |
| `web-design-guidelines` | 按 Web Interface Guidelines 审查 UI 代码的可用性、可访问性与最佳实践合规性 |
| `visual-verdict` | 对比页面截图与参考设计，输出结构化的视觉 QA 验收结论 |
| `chinese-copywriting-guidelines` | 检查与修复中文界面的中英文空格、数字与标点符号排版规范 |
| `vast-agent-skill-reviewer` / `vast-skill-review` | 审查 Agent Skill 目录与 `SKILL.md` 结构质量（用于维护前端技能本身） |

---

## 四、浏览器自动化与 Web 测试

| Skill ID | 专注做什么 |
|---|---|
| `playwright` | 通过 `playwright-cli` 在终端自动化真实浏览器：导航、填表、快照、截图、数据提取与 UI 调试 |
| `webapp-testing` | 使用 Playwright 测试本地 Web 应用，验证前端功能、交互流程、截图与浏览器日志 |
| `browse` | 使用快速无头浏览器做网站 QA 测试与体验走查（gstack） |
| `scrape` | 从网页中抓取和提取数据（gstack） |
| `qiaomu-opencli-browser` | 复用现有 Chrome 登录态执行导航、点击、输入与内容提取 |
| `qiaomu-opencli-explorer` | 通过浏览器 DevTools 探索站点 API 并自动生成 OpenCLI 适配器 |
| `qiaomu-opencli-oneshot` | 针对单个 URL 快速生成一条 OpenCLI 命令 |
| `connect-chrome` | 启动带扩展的 AI 可控 Chromium 浏览器 |
| `setup-browser-cookies` | 将本地真实 Chromium 浏览器 Cookie 导入无头测试会话 |
| `web-access` | 统一处理搜索、动态渲染网页抓取与登录后交互操作 |
| `agent-reach` | 只读读取 X、B 站、YouTube、Reddit、GitHub 等多平台公开内容 |

---

## 五、原型、演示稿与设计资产工具

| Skill ID | 专注做什么 |
|---|---|
| `huashu-design` | 一体化 HTML 高保真原型、iOS/移动 App 原型、动画 Demo、设计变体、Playwright 自检与专家评审 |
| `imagegen-frontend-web` | 为营销站与落地页的每个区块单独生成横向设计参考图（单区一图） |
| `imagegen-frontend-mobile` | 生成带手机边框的 iOS/Android 移动应用界面概念参考图（纯出图不写代码） |
| `guizang-ppt-skill` | 生成横向翻页单文件 HTML 网页 PPT（电子杂志 × 水墨风 / 瑞士国际主义风） |
| `ppt-master` | 将文档转为多页 SVG 并导出 PPTX 演示文稿 |
| `any2card` | 将任意文本或网页 URL 提炼为可导出 PNG 的 HTML 信息卡片 |
| `canvas-design` | 基于设计哲学创作原创 PNG / PDF 视觉海报与平面设计 |
| `brand-guidelines` / `brandkit` | 应用品牌视觉规范，或生成品牌手册、Logo 系统与身份识别视觉板 |
| `archify` | 生成支持暗/亮主题、轨迹动画与多格式导出的交互式架构/流程/状态图 HTML |
| `vast-c4-architecture` | 使用 C4 模型 Mermaid 语法生成系统上下文、容器、组件与部署图 |
| `vast-draw-io` | 生成 `.drawio` XML 并调用本地 CLI 导出 PNG/SVG/PDF 图表 |
| `vast-draw-mermaid` | 根据场景选择图类型并输出可渲染的 Mermaid 代码块 |
| `vast-draw-tech-graph` | 创建技术架构图、数据流图、时序图并导出 SVG + PNG |
| `visual-model` | 将复杂系统或知识领域转化为可交互 SVG / D3.js 模型图 |
| `vast-draw-visual-card-designer` | 将长内容转换为逻辑模型或极简风格的竖屏视觉卡片 |
| `knowledge-map-extractor` | 将长文或方法论萃取为「静态知识树 + 动态流程轨道」的交互知识地图 HTML |

---

## 六、常见场景推荐组合

| 目标场景 | 推荐 Skill 组合 |
|---|---|
| 从零搭建高颜值网页 | `frontend-design` + `design-artifact` + `fixing-accessibility` |
| React / Next.js 项目开发与调优 | `frontend-design` + `react-best-practices` + `webapp-testing` |
| 单文件 HTML 交互 Demo / 原型 | `html` + `html-prototype` + `huashu-design` |
| 截图 / 设计稿 1:1 还原 | `image-to-code-skill` + `figma-implement-design` + `visual-verdict` |
| 已有站点重构去「AI 味」 | `redesign-skill` + `baseline-ui` + `web-design-guidelines` |
| 移动端页面与布局验收 | `frontend-design` + `imagegen-frontend-mobile` + `playwright` + `visual-verdict` |
| 企业级后台与数据看板 | `ant`（或 `enterprise`）+ `stitch` + `web-design-guidelines` |
| 品牌官网与极简展示页 | `frontend-design` + `premium` / `refined` / `minimal` |
| 网站设计系统沉淀 | `create-design-md` + `stitch-skill` + `design-artifact` |
| 复刻参考站点 | `clone-website` + `browse` + `visual-verdict` |
| 上线前无障碍与 SEO 收尾 | `fixing-accessibility` + `fixing-metadata` + `chinese-copywriting-guidelines` |

---

## 相关页面

- [[claude-skills]] — Claude Skills 技能体系与三层渐进式加载机制
- [[agent-skill]] — Agent Skill 概念与五大核心设计模式
