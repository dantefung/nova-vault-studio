---
title: "Sol（@solllin）：Captae 开源全能视频下载器——全平台无损抓取、离线文稿检索、本地素材库与 Agent 一键接入"
date: "2026-11-28"
source: "X/Twitter"
author: "Sol (@solllin)"
url: "https://x.com/solllin/status/2126583398101897672"
coverImage: "../images/solllin-captae-open-source-video-downloader/001.webp"
---

# Sol（@solllin）：Captae 开源全能视频下载器——全平台无损抓取、离线文稿检索、本地素材库与 Agent 一键接入

> 14 岁独立开发者 Sol（@solllin）开源了全平台本地媒体下载与管理工具 Captae（AGPL-3.0，Rust 构建）。支持 YouTube、B 站（含分 P/直播录制）、X、抖音、TikTok、Instagram 等平台视频无损抓取；整合本地素材库、离线 faster-whisper 台词转写与全文检索，并原生开放 MCP Server 接口供 Claude、Cursor 等 AI Agent 实现“一句话下载与整理视频”，探索了本地工具与 Agentic 基础设施协同的新范式。

<!-- more -->

## 推文原文

我做了世界上最好的视频下载器

YouTube / B 站 / X / 抖音 / TikTok / INS 全部支持无损下载，支持 B 站选 P、直播随时录

自动进本地素材库，本机离线转文稿，搜一句台词就能找回视频

支持一键接入本地Agent，一句话帮你下载整理视频

剪片段、拼接、换音轨、烧字幕，一站搞定

macOS (Apple 芯片) / Windows / Linux 全平台支持

GitHub 仓库：https://github.com/sol1560/Captae

---

## 项目全景与核心架构特性

Captae 是由 14 岁独立开发者 Sol 使用 Rust 编写的一款本地优先（Local-First）桌面媒体下载器、素材库与 Agent 调度中心。在保持极低系统开销的同时，Captae 兼具了专业下载器、多媒体编辑工具与 AI Agent 基础设施三重角色：

- **开源协议**：AGPL-3.0 许可证，代码、登录态与素材完全留存在用户本地设备，零隐私上传风险。
- **底层驱动引擎**：底层基于深度定制的 `yt-dlp` 处理复杂网页音视频解析，结合 `ffmpeg` 实现极速无损格式流拷贝与音画混流。
- **全平台支持**：针对 macOS（Apple Silicon 原生架构优化）、Windows 与 Linux 全面打包分发。
- **Agentic 原生**：内置 MCP（Model Context Protocol）标准服务器，可让 Claude、Cursor、Codex 等大模型 Agent 作为工具直连调用，执行自动化下载、语义检索与剪辑操作。

---

## 核心功能矩阵深度拆解

### 1. 全平台无损抓取与流媒体录制
- **主流社交与视频平台覆盖**：全面支持 YouTube、B 站、X（Twitter）、抖音、TikTok、Instagram 等，解析最高规格原画质（4K/8K/HDR/ProRes/无损音频）。
- **细粒度选集与直播保存**：
  - **分 P 挑选**：自动解析 B 站分 P 视频、YouTube 播放列表、多图多视频帖子，允许勾选按需下载。
  - **画质容量预估**：下载前即时列出不同分辨率（1080P、2K、4K 等）的码率与预估体积。
  - **直播实时录制**：监测到正在直播的推流或网络电台时，支持「从现在开始录制」，并在需要时安全完成「停止并封装保存」。
- **登录凭证穿透**：提供内置独立沙盒登录窗口，或配合配套浏览器插件一键读取浏览器 Cookies 状态，无缝抓取会员专享、私密限制或需鉴权的高清资源。

### 2. 友好可解释的状态机与错误诊断
告别以往脚本工具抛出的晦涩堆栈或笼统的「下载失败」：
- 精准分类错误原因：需登录鉴权、人机滑块验证、区域 IP 封锁、链接失效/已删除、DRM 版权加密保护等。
- 提供对应的一键下一步解决方案引导（如弹出专用登录窗口、提示切换网络代理或跳过加密流）。

### 3. 本地智能素材库与离线语音转写
- **自动归档入库**：下载完成的素材自动按时间、来源与元数据注入本地媒体库，支持按标题、标签全文检索。
- **离线 faster-whisper 转文字**：对于缺乏官方字幕的视频，调用本机量化模型离线推理提取高精度字幕与台词文字稿，音频信号全程不上传云端。
- **台词倒排语义检索**：用户输入记忆中的某句台词或关键词，即可精确定位至对应视频及其精确时间戳秒数。
- **本地 LLM 自动分类**：支持配置用户自己的 API Key（DeepSeek、OpenAI 或本机 Ollama），仅发送视频标题、简介与首段字幕（上限 300 字）由模型进行自动标签化与层级整理。

### 4. 原生 MCP Server：AI Agent 的多媒体“手与眼”
Captae 彻底打破了传统下载工具仅作为终端 UI 的局限，将所有核心操作封装为开放的 MCP 工具集：
- **MCP 开放能力**：暴露下载链接（`download_video`）、格式转码（`convert_format`）、转写字幕（`transcribe_audio`）、截取拼接（`clip_and_concat`）、素材库查询（`query_library`）等原子能力。
- **自然语言调度链路**：在 Claude Desktop、Cursor 或本地 Agent Team 中，用户仅需下达「帮我把这个技术演说的第 12 到 15 分钟切出来，提取中文字幕并把原视频存进素材库」，Agent 即可直接调起 Captae 完成全流程管线。

### 5. 网页存盘、整站复刻与 Magpie AI 代码工程化逆向
- **单文件完整网页保存**：浏览器插件支持一键将当前页面保存为独立 `.html`，完整内嵌 CSS、字体、图片与视频关键帧，脱网环境可完好打开。
- **整站请求级录制与本地回放**：支持将目标页面及关联链接（最多 30 页）的网络请求完整录制入库，离线回放时原脚本照常运转、交互与翻页。
- **联动 Magpie 逆向生成源码**：支持与本地桌面 AI 运行框架 [magpie](https://github.com/yetone/magpie) 深度结合，由大模型对照抓取的页面截图与 DOM 结构，多轮对比重构输出整洁的 HTML/CSS 前端工程。

### 6. 轻量级多媒体后期流水线
- 支持在本地免重编码快速裁剪片段、多段无损拼接。
- 音轨快速提取与替换（MP4、WebM、MOV、ProRes、MP3、FLAC 等格式无缝互转）。
- 字幕生成、SRT 文件导出与硬字幕烧录入轨。

---

## 界面与交互设计展示

![Captae 核心下载主界面与多源解析](../images/solllin-captae-open-source-video-downloader/001.webp)
*图 1：Captae 核心下载主界面——清晰呈现多源视频抓取队列、实时速率、进度与分 P 选择*

![本地素材库与台词语义检索视图](../images/solllin-captae-open-source-video-downloader/002.webp)
*图 2：本地素材库管理界面——整合标题、标签体系与字幕全文检索，支持一句台词秒级回溯画面*

![快速上手引导与多平台登录状态穿透配置](../images/solllin-captae-open-source-video-downloader/003.webp)
*图 3：Captae 初次上手引导——涵盖环境校验、插件配对与本地离线转写引擎初始化*

![站点账号登录与凭证管理界面](../images/solllin-captae-open-source-video-downloader/004.webp)
*图 4：内置鉴权管理面板——安全承接各视频站点的独立登录态，支撑高规格 VIP 资源抓取*

![原生 MCP Server 与 AI 助手联动配置面板](../images/solllin-captae-open-source-video-downloader/005.webp)
*图 5：AI 助手与 MCP Server 交互设置——细粒度开放工具调用权限与执行审计日志*

---

## 架构启示：本地桌面工具向 Agentic Hub 的范式升级

Captae 的出现代表了桌面端独立生产力工具演进的重大转向：

1. **从单纯的“GUI 外壳”演变为“Agentic 协议枢纽”**：以往下载工具大多只是封装了 `yt-dlp` 的简易 Electron 壳子。而 Captae 从架构第一天起就以 Rust 编写核心，并同时提供图形界面、CLI、浏览器扩展和标准 MCP 协议，使得无论人类用户还是自主 Agent，都能以最高效的信道调用其底层能力。
2. **端侧智能（On-Device AI）重塑数据主权**：利用 `faster-whisper` 等本地轻量模型将“音视频内容理解”下沉至终端设备，既规避了海量多媒体上传的昂贵带宽与 API Token 账单，更守住了个人知识库与创作资产的绝对私密性。
3. **超级个体时代的高杠杆开发范本**：14 岁开发者在 Rust、本地模型与 Agent 协议交汇点上敏锐切入，创造出体验远超传统庞杂商业软件的利器，再次验证了 AI 时代单兵作战的巨大势能。

---

## 相关页面

- [[sources/tw93-silicon-employee-mac-mini-m6-hiring-report]]
- [[sources/antivo-dsh-subagent-dispatch-and-control-decoupling]]
- [[patterns/silicon-employee-roi-and-device-matrix]]
- [[sources/meow-orca-multi-agent-orchestration-architecture]]
- [[sources/uber-evals-one-million-agent-skills]]
