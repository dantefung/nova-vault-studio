---
title: "Movez：Gemini 4 Neon 八步搭建 AI Agent 战队完全实战手册"
date: "2026-12-05"
source: "X/Twitter"
author: "Movez (@0xMovez) / shadouyoua 译"
url: "https://x.com/shadouyoua/status/2129103604921606176"
coverImage: "../images/shadouyoua-gemini-neon-8-step-agent-army/001.jpg"
---

# Movez：Gemini 4 Neon 八步搭建 AI Agent 战队完全实战手册

> 万字译介：Gemini 4 Neon 生来是战队指挥官（Orchestrator），同一权重单打 SWE-sweep 12.8%、装进 harness 飙到 39.0%。8 步：① 4 种接入门路（Antigravity/agy CLI 订阅制、T3 Code 走 ACP、Gemini API/ADK 按量、Workspace 企业账号用付费 Key）；② Orchestrator 开关——Neon 规划 + 半价 Hydrogen 执行，撞阻力交回 Neon 修计划；思考档位 low1x/medium2.5x/high5x/xhigh8.6x（xhigh 比 high 贵 72% 且多数评测提升极微，GDP.pdf 反降 5.4 分）；③ 战队写进 .agents/（agents/rules/skills/hooks/mcp_config）；④ /swarm 提示词靠跨厂商核验员上线前拦错；⑤ Claude Code/Codex 里调 Gemini 多模态；⑥ ADK 2.0 写成生产代码；⑦ 附 9 条提示词。核心：规划者高判断力、执行者半价成本、独立核验员避思维盲区。17 张配图。

<!-- more -->

原作者：Movez（[@0xMovez](https://x.com/0xMovez)，AI 研究者与 Agent 构建者，@beyond_xai CEO，专栏 [substack.com/@0xmovez](https://substack.com/@0xmovez)）

原文链接：[https://x.com/0xmovez/status/2125577359269019791](https://x.com/0xmovez/status/2125577359269019791)

Gemini 4 Neon 是这个月最被低估的 AI 模型，而且 99% 的人只榨出了它三分之一不到的功力：

- 一半人在聊天窗里随便试了两句，拿到个还凑合的答案就切回了 Claude；
- 另一半人开着 xhigh 单挑干重活，结果还没到午饭点就把套餐额度烧了个精光。

如果你觉得 Neon 不过是 Google 拿来对标 Opus 的平价替代品，别不好意思，我一开始也这么想。

可 Google 造 Neon 从头到尾就没打算把它当聊天机器人。它是生来当战队指挥官的：拆解计划、分发任务、核验结果、最后签字放行。

看一组 Google 官方公布的硬数据：同一个模型权重，单打独斗跑 SWE-sweep 只拿到 12.8%；装进它对应的战队底座（harness）里，成绩直接飙到 39.0%。权重一字未改，战力翻了 3 倍。

开发者 Theo 亲自按这套打法跑过：不到 10 小时，他的 Neon 蜂群战队直接碾压了另一个模型苦苦折腾 7 天多都没打下来的指标，编译产物体积缩小了 5.95 倍，测试套件运行提速 48.6%。

花一个晚上搭完下面这 8 步，你就能拿到整套实战能力：

- 接入 Neon 的 4 种门路（含 19.99 美元/月订阅方案，以及 Workspace 企业账号绕过限制的 API Key 路径）
- 让 Neon 带半价工人协同干活的核心设置 Orchestrator
- 把整支 AI 战队（规划者、执行工人、独立核验员）写进一个 .agents/ 文件夹
- 一套靠核验员在上线前当场拦下 2 处错误结论的 /swarm 提示词
- 在 Claude Code 和 Codex 里直接调用 Gemini 最新多模态工具链（11 月 23 日刚上线支持视频、音频和文档作为工具返回结果）
- 用 ADK 2.0 把整支战队写成可部署的生产代码，再顺手搭出一间代码驱动的动态设计工作室
- 附赠 9 条可直接复制的实战提示词

建议先存下来，搭环境时一定用得上。

### 全局地图：一支 Neon 战队里谁干什么

Google 官方发布公告里用一句话点透了它的设计定位：一位高速、高判断力的 Orchestrator（总编排），指挥一群并行的 Hydrogen 子代理。

![图注：完整战队的一次闭环流转：你丢进 1 条指令（1）→ 编排器发简报到共享板（2）→ 工人并行完工并汇报给核验员（3）→ 按需调用 gemini-api 媒体工具（4）→ 产出经核验的最终结果（5）→ 回到你手里只审一次（6）。](../images/shadouyoua-gemini-neon-8-step-agent-army/002.jpg)

四个核心席位分工明确：

- 总编排｜Gemini 4 Neon（High 档）：读懂代码库、派发任务简报、工人卡壳时修补计划、最后把关签字。
- 执行工人｜Gemini 4 Hydrogen：每人领一件边界清晰的窄任务、各拿一份独立工作副本，没被 @ 提及的时候静默休眠，零 Token 消耗。
- 独立核验员｜跨厂商模型 + 干净上下文：专门核对文件路径、行号和真实测试结果；刻意换用不同厂商模型，彻底避开跟执行工人踩进同一个思维盲区。
- 外挂媒体库｜gemini-api CLI：深度调研（Deep Research）、生图、视频、语音、配乐，凡是带 Shell 的 Agent 都能随手调用。

### 01. 安装与选定你的主战场

拿到 Neon 有四扇门，选哪扇决定了你怎么付钱：

- Antigravity 桌面端与 agy CLI：走你的 Google AI Pro 或 Ultra 订阅额度。
- T3 Code：通过官方 ACP 协议驱动同一套 Antigravity 运行时，同样吃你的订阅额度。
- Gemini API 与 ADK：按 Token 实耗计费。

现在先挑一个主力入口上手就行，后面随时可以叠加上其他入口，完全不用重头配置，因为它们读的都是同一套 .agents/ 目录和 AGENTS.md。

### 路线 A：Antigravity 桌面端或 agy CLI（订阅制）

桌面端最适合肉眼围观蜂群任务板运转；服务器或 SSH 远程开发则用 CLI。两分钟就能装好 CLI：

![图注：终端安装 agy 1.5.12、选定 Orchestrator（Neon High + Hydrogen），并实时看到共享任务板里 @verifier 拦下 @landing 价格不一致错误的界面示例。](../images/shadouyoua-gemini-neon-8-step-agent-army/003.jpg)

```
# macOS / Linux（安装至 ~/.local/bin/agy）
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Windows PowerShell
irm https://antigravity.google/cli/install.ps1 | iex

# 校验版本并启动
agy --version
agy
```

桌面端路径：New Project → Add Folder → Create，模式选 Local 或 New worktree。首次启动时会弹窗询问是否「从其他 Agent 开发工具导入现有配置」，如果你原本在 Claude Code、Codex、Cursor 或 Gemini CLI 里配好了 MCP、Skills 或 Rules，直接点同意，省掉手动搬家。

### 路线 B：用付费 API Key 绕过订阅限制

如果你用的是无法购买 AI Pro 的 Google Workspace 企业账号，直接让 agy CLI 走付费 Gemini API Key。在 ~/.gemini/antigravity-cli/settings.json 里写一行：

```
{ "modelProvider": "gemini" }
```

然后导出密钥启动，顶部状态栏显示 Gemini API key 即切换成功：

```
export GEMINI_API_KEY="your-key"
agy
```

### 路线 C：T3 Code（把所有大模型厂商装进同一个窗口）

第 05 步会展开细讲。如果你平时主力就是 T3 Code，直接进 Settings → Providers → Antigravity 装好运行时登录，Neon 就会和你的 Claude、GPT 席位并排出现。

![图注：T3 Code 里同时挂上 Antigravity、Claude Code 和 Codex 三家原生运行时，在同一窗口自由混搭所有主流模型。](../images/shadouyoua-gemini-neon-8-step-agent-army/004.jpg)

提醒一句：Antigravity 里 Neon 正面向付费 AI Pro / Ultra 订阅和企业版推送；但 /swarm 机制本身对所有套餐开放，免费版也能先拿现有模型把整套协同流程跑熟，升级后一键把 Orchestrator 切到 Neon 即可。

### 02. 配好大脑：Orchestrator 与思考档位

整篇教程里最值钱的一个开关，压根藏不在提示词里，就藏在模型下拉菜单的 Orchestrator 选项里。

![图注：在对话框下方模型选择器选中 Orchestrator · Gemini 4 Neon High，由 Neon 统筹、Hydrogen 执行。](../images/shadouyoua-gemini-neon-8-step-agent-army/005.jpg)

开启 Orchestrator 会在同一个会话里自动联动两个模型：Neon 负责规划，Hydrogen 负责敲代码执行。 一旦 Hydrogen 在执行中撞到阻力，控制权立刻交回给 Neon 检查状态、修正计划再继续推进。结果就是：决策享受 Neon 的高判断力，敲键盘的体力活只花 Hydrogen 的半价成本。

配置步骤：

1. 点开输入框下方的模型选择器，选中 Orchestrator · Gemini 4 Neon High。
2. 如需微调组合，前往 Settings → Models → Orchestrator Settings：规划者可选 Gemini 4 Neon（默认）、Carbon、Argon 和 Claude Opus 5.5；执行者可选 Gemini 4 Hydrogen（默认）和 Claude Sonnet 5.5。
3. 第一周保持默认组合即可，只有做跨天长周期硬核工程时，再考虑把规划者换成 Carbon。

### 按任务挑思考档位，别凭习惯乱开

Neon 提供四个思考档位：low、medium、high（默认）和 xhigh。注意：Gemini 3.x 时代的老参数 thinking_budget 和 MINIMAL 已经彻底废弃，传给 API 会直接报 HTTP 400，迁移旧代码时务必删干净。

![图注：相对于 low 的单任务成本倍数为 1x / 2.5x / 5x / 8.6x；从 high 硬拉到 xhigh 成本暴涨 72%，但多数常规评测提升极微，GDP.pdf 甚至倒扣 5.4 分。](../images/shadouyoua-gemini-neon-8-step-agent-army/006.png)

思考档位 相对单任务成本 推荐用途 实测性价比说明 low 1x 分类、路由、边界清晰的小函数 速度极快、最省钱 medium 2.5x 你在场实时来回沟通的轻量开发 交互流畅 high（默认） 5x 日常主力、编程 Agent、工具调用循环 Google DeepMind Philipp Schmid 推荐起步档位 xhigh 8.6x 复杂架构、疑难排错、评测与科研 相比 high 多花约 72% 成本（Terminal-Bench Science +4.3、FrontierCode +1.1、AutomationBench +0.1、GDP.pdf -5.4）

### 03. 把整支战队写进 .agents/ 目录

没有书面规矩的蜂群，每次开跑都要重新摸一遍你的仓库。Antigravity 启动任何 Agent 之前都会自动读取固定目录，你的整支战队就住在这里（仓库根目录及上层的 AGENTS.md、GEMINI.md，外加 .agents/ 全套配置；个人默认偏好放在 ~/.gemini/config/）：

```
your-repo/
├── AGENTS.md                 # 通用共享规则：所有 Agent、所有工具都读
├── GEMINI.md                 # Gemini 专属补充说明（可选）
└── .agents/
    ├── agents/               # 自定义子代理，每个角色一份 .md
    │   ├── planner.md
    │   ├── implementer.md
    │   ├── verifier.md
    │   └── motion-designer.md
    ├── rules/*.md
    ├── skills/`<name>`/SKILL.md
    ├── hooks.json
    └── mcp_config.json
```

Antigravity 默认向下扫描一层；如果某个子代理需要自带辅助文件，也可以建成 .agents/agents/`<name>`/agent.md。

### 面向蜂群写 AGENTS.md，别按给人看的文档写

蜂群任务板上的每一份简报都只有三块：归属目录、禁碰红线、完成标准。把 AGENTS.md 写成一模一样的结构，后面每一份简报都能自动继承：

```
# AGENTS.md

## Project
<一段话讲清：仓库定位、技术栈、怎么本地跑起来>

## Commands (agents may run these without asking)
- install: pnpm install
- test: pnpm test
- typecheck: pnpm tsc --noEmit
- lint: pnpm lint

## Ownership
- app/(marketing)/  → 仅限落地页改动
- content/          → 仅限 Markdown 文案
- lib/billing/      → 未经 @verifier 签字，任何人不得修改

## Done means
- 单测与类型检查全部通过
- 汇报里的每一条结论都附带仓库相对路径 + 从 1 开始的行号
- 发帖 "@verifier [done]" 并附上 15 行以内的精炼摘要

## Never
- 严禁 push、部署或触碰 .env*
- 严禁改写归属路径之外的文件
- 严禁编造数字：没实测过一律写 "not measured"
```

### 最值回票价的自定义子代理：verifier.md

每个子代理文件就是 YAML Frontmatter 配一段系统提示词（只有 name 和 description 必填）。下面这份只读核验员是最先回本的王牌：

```
---
name: verifier
description: 只读审查员。在任何产出被接受前，逐条核对工人汇报里的文件路径、行号与测试声明。
tools: [view_file, grep_search, find_by_name, run_command]
model: pro
commandExecutionPolicy: sandbox
skills: [skills/test-runner]
---
你只做审查，绝不修改任何代码。
每收到一份工人汇报：
1. 打开引用的每一个文件路径。只要路径或 1-based 行号对不上，立刻回复作者给出确切偏差。
2. 重新运行工人声称通过的所有命令（test、typecheck），贴出最后 20 行原始输出。
3. 揪出任何背后没有实测命令或文件支撑的数字。
只有上述三条全部成立，才回复 "[accepted]"；否则回复 "[rejected]" 并附上编号修复清单。
```

其他常用字段：mainAgent 与 subagent（控制可用场景）、mcpServers，以及 commandExecutionPolicy（可选 off、auto、eager 或默认 sandbox，信任建立前务必把工人锁在沙箱里）。配好后打开侧边栏 Customizations，四个角色就会整齐列出；在对话里试敲一句 @verifier check README.md，它会在独立上下文里立刻回应。

![图注：Antigravity 侧边栏 Customizations 面板，一眼管齐自定义 Agents、Rules、Skills 与 MCP Servers。](../images/shadouyoua-gemini-neon-8-step-agent-army/007.jpg)

### 04. 跑起你的第一次带核验 /swarm

敲下 /swarm 按 Tab，把工作按「独立轨道 + 一名核验员」描述清楚，当前对话立刻变身 @coordinator 总协调官。它先花一分钟扫描仓库，拉起带名字的工人，在共享任务板上公开张贴每人的简报。待命的工人不烧一分钱 Token，而你只需盯一块任务板，不用在十二个聊天标签页之间切来切去。

![图注：共享任务板实时界面：@coordinator 分发任务，@verifier 在 #6 节点精准拦截 pricing.tsx:42（$19）与 plans.ts:11（$24）价格冲突及 Lighthouse 性能超标问题。](../images/shadouyoua-gemini-neon-8-step-agent-army/008.jpg)

你的第一次蜂群运行，强烈建议设为只读（不改任何代码）。 下面这条正是 Flavio Copes 在自己网站上实测跑过的经典提示词（来自 Kevin Hou 推荐），把目标文件、输出格式和核验员职责交代得清清楚楚：

```
/swarm Audit three areas of flaviocopes.com with separate read-only workers:
(1) scripts/check-internal-links.mjs and recent drafts for broken internal links,
(2) scripts/audit-images.mjs and public/images/ for oversized or unused assets,
(3) scripts/build-site.mjs and package.json for the biggest build-time bottlenecks.
Have a verifier cross-check every reported file path and line number,
then post one ranked summary on the board.
```

把三个审计区域换成你自己的仓库模块就行，保留这套骨架：编号分轨、只读、核验员查路径与行号、最后输出一份按优先级排序的总摘要。

![图注：Flavio Copes 真实跑出的三轨只读审计板，5 名成员分工清晰，每份简报都锁死路径与行号要求。](../images/shadouyoua-gemini-neon-8-step-agent-army/009.jpg)

### 那次真实运行里到底发生了什么？

系统拉起了 5 个成员：@links-auditor、@images-auditor、@build-auditor、@verifier 和 @monitor，全跑在 gemini-4-hydrogen 上。

工人们陆续交卷后，@verifier 在第 10 号帖里当场揪出 7 号报告里的 2 处错误声明。9 分 42 秒后，@links-auditor 交出修正版，核验员签字通过，最后由 @coordinator 发出一份排序清晰的 10 条总摘要（第 14 号帖）。

![图注：完整时序复盘：#1–#4 派发简报 → #7/#8/#12 交卷 → #10 核验员拦截两处错误 → #11 耗时 9m42s 修正 → #13 全线通过 → #14 交付排序总报告。](../images/shadouyoua-gemini-neon-8-step-agent-army/010.jpg)

挖出来的全是真金白银的真问题：233 MiB 闲置或被遮蔽的图片资源、漏扫 3646 张图里 3021 张的旧脚本、对 79 个付费应用视而不见的死链检测器，以及只开了并发 2 去跑 8721 个构建产物的老流程。换作单个聊天窗口，它早就信心满满把那两条错误结论一块儿糊弄给你了。

![图注：成员状态视图：总协调跑 gemini-4-neon，一线工人跑 gemini-4-hydrogen，独立核验员可跨厂指定 claude-opus-5-5，待命成员静默不耗费额度。](../images/shadouyoua-gemini-neon-8-step-agent-army/011.jpg)

### 只读跑顺后，放手让它写代码

下面两条写代码蜂群提示词改编自 Antigravity 官方文档，特别注意第二条里把核验员显式指定成「不同于工人的另一个模型」，这样才能拿到真正不共享盲区的第二意见：

```
/swarm Add input validation to the three API handlers in src/routes/users.ts,
src/routes/orders.ts and src/routes/products.ts. Give each handler its own worker,
add tests next to each handler, and have a verifier run npm test when they finish.
```

```
/swarm Add retry with exponential backoff to the HTTP client in pkg/httpclient
and the webhook sender in pkg/webhooks. Run the verifier on a different model
than the workers, and have it check for race conditions and run go test -race ./...
```

### 05. 在 T3 Code 里跨厂商混搭最强战队

我见过最狠的 Neon 玩家，从不拿 Neon 包打天下，只把 Neon 放在它稳赢的席位上，剩下的活交回给其他大模型厂商，而且全部走各自现有订阅。

T3 Code 让这套混搭丝滑得离谱，因为它能把各家原生底座并排跑在同一个窗口里：Claude Code、Codex，以及通过官方 ACP 接入的 Antigravity（t3dotgg PR #9348）。

Theo 的排兵布阵极有参考价值：他实测发现 Neon 文笔好、极听负面约束指令（专门测试让它无视某条 Skill 的写作风格，它照单全收）；做代码审查给出了 21 条有效发现、5 条小提示、0 条误报；但在宏大架构问答里 72 条断言错了 10 条。于是他的分工极其清醒：Neon 负责写方案和审代码，另一家模型带队实现，第三家扮演真实用户挑刺。

接入步骤：

1. 在 T3 Code 打开 Settings → Providers，启用 Antigravity 并点击安装运行时（需 1.5+，推荐 1.5.12，约 1.25 GiB）。
2. 四种登录方式任选：Google 账号、Gemini Enterprise、Gemini API Key 或 Vertex Agent Platform（Workspace 用户走 API Key 或 Enterprise）。
3. 在模型列表选中 Gemini 4 Neon，旁边紧挨着思考档位开关。
4. 原生指令 /plan、/compact、/goal 全部透传，Skills 直接复用第 03 步的 .agents/skills。

![图注：T3 Code 同一会话中由 Gemini 4 Neon High 统筹，并行拉起 Gemini（文案与视频）、Claude（落地页开发）和 GPT（最终审查）四路子代理。](../images/shadouyoua-gemini-neon-8-step-agent-army/012.jpg)

一套久经考验的选角模板：

- 规划与审查：Neon（High 档），判断稳、文笔好，便宜到每个 PR 都能跑
- 大批量代码实现：Orchestrator 里的 Hydrogen，或你已付费的 Claude 席位
- 真实用户试玩测试（Playtester）：彻底换另一家厂商模型，且绝不让它偷看原始计划
- 重度 3D 与着色器（Shader）开发：别单靠 Neon 扛全场，Theo 吐槽它的纯 3D 表现偏弱，那些惊艳全网的演示背后都有人类定死的视觉规范

Theo 亲身经历的一个小插曲最能证明「战队」威力：他让 Neon 在 Windows 电脑上自己配好 Antigravity 鉴权、进 T3 Code 验收、再通知另一条线程，全程只花了 8 分钟；干活途中 Neon 居然顺手抓出了 T3 Code 适配器丢帧 html_render 的 Bug，自己绕开并顺手提了个 PR。

### 06. 给所有 Agent 装上 Gemini 的全套多模态工具

最近 72 小时落地的两项更新，彻底拓宽了 Neon 战队能触达的边界：

1. 11 月 23 日：Gemini API 正式支持把视频、音频和办公文档直接作为函数调用结果（function result）返回。
2. 11 月 24 日：Google 开源的 gemini-api CLI 刷爆全网，现在连你的 Claude Code 或 Codex 也能直接在 Shell 里白嫖 Gemini 整套媒体与调研工具链。

网上很多标题喊着「再见 Antigravity」，其实理解偏了。真正的变化在于：你战队里属于 Gemini 的那一半能力，不再被锁死在 Antigravity 客户端里面了。

### 安装 gemini-api CLI（v0.5.0）

```
# macOS / Linux
curl -fsSL https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.sh | bash

# Windows PowerShell
iwr -useb https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.ps1 | iex

# 或者用 Go 安装
go install github.com/google-gemini/gemini-api-cli/cmd/gemini-api@latest

# 把密钥存进系统钥匙串并验证
gemini-api configure --api-key "YOUR_API_KEY"
gemini-api whoami
gemini-api generate "Hello from my agent" --dry-run
```

### 教会你的 Agent 调用它

把官方 README 里这段话直接粘贴进 AGENTS.md、CLAUDE.md 或 .cursorrules：

```
You have access to gemini-api through the shell.
Use it to call Gemini models, generate or edit media, analyze files, or launch managed agents.
1. Inspect --help or --usage to choose a command, and --schema when building a --body JSON payload.
2. Preview API calls with --dry-run (or --dry-run --output-format json).
3. For discrete JSON output or --jq filtering on streaming commands (generate, agent run, agent status --stream), pass --stream=false --output-format json (--background on agent run returns a single interaction without streaming unless --stream is passed).
4. Capture returned file paths (from media commands) and interaction IDs (from agent/model runs) to continue multi-step tasks.
```

它天生无状态：计划和上下文依然归你的主力 Agent 管，gemini-api 只负责执行调用并吐回本地文件路径或交互 ID。战队最常用的命令都在这儿：

```
# 后台启动 Deep Research 深度调研，立刻拿到交互 ID
ID=$(gemini-api agent run "Research competing pricing pages for dev tools and cite sources" \
  --agent deep-research-preview-04-2026 --background --jq '.id')
gemini-api agent status "$ID" --stream=false --output-format json

# 读 PDF 需求文档 / 对比改版前后截图
gemini-api analyze --input product-brief.pdf "What should we build first, and why?" > plan.md
gemini-api analyze --input before.png --input after.png "Summarize the visual design changes"

# 媒体全家桶：Nano Banana 2.1 生图、Omni 1.2 Flash 视频、3.8 Flash TTS、Lyria 配乐
gemini-api image "A friendly robot mascot, soft studio lighting" --out ./assets/mascot.jpg
gemini-api video "A slow camera move through a sunlit workshop" --out ./assets/
gemini-api tts "Welcome. Let's build something together." --out ./assets/welcome.wav
gemini-api music "Warm ambient music for a product walkthrough" --out ./assets/
```

### 11 月 23 日杀手级特性：工具可直接返回视频

过去，工具只能往 Neon 嘴里喂纯文本；如今，一个负责测 UI 的子代理可以把线上 Bug 直接录成一段 .mp4 作为函数结果交回来，Neon 自己把视频看一遍，直接指出第几秒哪里坏了，再也不用隔着别人写的文字描述瞎猜。通话录音、.docx 需求文档、表格标签页同理。

![图注：UI 子代理录制 bug.mp4 直接放进 function_result（配合 media_processing="agentic"）回传给 Neon 亲眼诊断。唯一铁律：媒体必须留在工具返回体里，绝不要当成新的一轮用户消息贴回去，否则会扯断函数调用链。](../images/shadouyoua-gemini-neon-8-step-agent-army/013.png)

### 07. 用 ADK 2.0 把整支战队写成生产代码

Antigravity 适合你自己用；一旦这支战队要服务更多人（比如挂成 Slack 机器人、每晚定时任务或对外 API），就用 ADK 2.0 把同一张工作流图写成代码，一键部署到 Cloud Run。角色完全不变：Neon 负责规划与核验，Hydrogen 工人并发扇出，不通过的条件边自动打回重写。

![图注：前端经 Cloud Run 接入 ADK 2.0 Workflow，Neon 拆解并扇出三个无状态 Hydrogen 工人，经 JoinNode 汇总给 Neon Verifier 审核，不通过沿条件边退回重规划。](../images/shadouyoua-gemini-neon-8-step-agent-army/014.png)

### 最轻量的模型接力：Interactions API

直接取自 Google 官方 Neon 开发者指南：Neon 先出方案，Hydrogen 通过 previous_interaction_id 原地接手同一条上下文，省得把整份方案重发一遍：

```
from google import genai

client = genai.Client(enterprise=True, project="PROJECT_ID", location="global")

plan_turn = client.interactions.create(
    model="gemini-4-neon",
    input="Design a 3-step plan to migrate our REST order service to gRPC in Go.",
    store=True,
)
exec_turn = client.interactions.create(
    model="gemini-4-hydrogen",
    input="Implement step 1 (.proto service definition) from the plan.",
    previous_interaction_id=plan_turn.id,
)
print(exec_turn.output_text)
```

### 完整生产级战队图：ADK 2.0 Workflow

在 ADK 2.0 里，元组代表并发扇出，JoinNode 等齐所有分支打包成字典交给下游，字典路由构成条件边（只要回退边带条件就允许闭环）：

```
from pydantic import BaseModel
from google.adk import Agent, Workflow, Event
from google.adk.workflow import START, JoinNode
from google.genai import types

HIGH = types.GenerateContentConfig(thinking_config=types.ThinkingConfig(thinking_level="HIGH"))

class Verdict(BaseModel):
    accepted: bool
    fixes: list[str]

planner = Agent(name="planner", model="gemini-4-neon", generate_content_config=HIGH,
    instruction="Split the request into api, ui and tests briefs. Each brief: owns / must not touch / done.")
worker_api   = Agent(name="worker_api",   model="gemini-4-hydrogen", instruction="Do only the api brief.")
worker_ui    = Agent(name="worker_ui",    model="gemini-4-hydrogen", instruction="Do only the ui brief.")
worker_tests = Agent(name="worker_tests", model="gemini-4-hydrogen", instruction="Do only the tests brief.")
join = JoinNode(name="join")
verifier = Agent(name="verifier", model="gemini-4-neon", generate_content_config=HIGH,
    output_schema=Verdict, instruction="Check every claim against the code. Reject anything unverified.")

def check(node_input: Verdict):
    yield Event(route="pass" if node_input.accepted else "revise")

def respond(node_input):
    return "Done. Summary for the user."

root_agent = Workflow(
    name="neon_team",
    edges=[
        (START, planner, (worker_api, worker_ui, worker_tests), join, verifier, check),
        (check, {"pass": respond, "revise": planner}),
    ],
)
```

工作流里的 Agent 节点默认就是 mode="single_turn"（看不到前面乱七八糟的历史对话），正好给一线工人一块干干净净的简报白板。如果你想直接从 ADK 驱动真正的 Antigravity Agent，可以用 google.adk.labs.antigravity 里的 AntigravityAgent。

### 08. 顺手搭出一间代码驱动的动态设计工作室

这周全网转发最疯的 Neon 作品压根轮不到普通 App，全都是视频。而且每一条惊艳出圈的视频背后都是纯代码：单份 HTML 文件里写 Canvas、Three.js 或 WebGL，按帧离线渲染成片。

![图注：全网刷屏的 6 组纯代码渲染作品：15 秒踩点广告、60fps 动效集锦、手机拆解动画、单图变 60fps 雨景、机甲踏过纽约以及三模型科普片。](../images/shadouyoua-gemini-neon-8-step-agent-army/015.jpg)

用代码拍视频天生适合战队来干，因为视频写成代码之后，就能像代码一样做硬核校验：精确时长、每个切镜有没有踩中节拍点、音频有没有爆音破音。

看看那批出圈创作者实际敲了什么指令：

- @IshanJX（Extra Effort）：用单个纯代码文件（HTML/CSS/JS + WebGL/Canvas）做一条 15 秒 60FPS 动效展示片，零外部库与素材，拉满 3D 镜头切换、动态排版、程序化着色器、物理粒子和踩点音效。
- @atomtanstudio：纯代码生成介绍 Gemini 4 Neon 的动态宣传片，零外部资源。
- @cfenghub：让 Neon 自己写提示词再自己成片，一条 15 秒单页 Three.js + GLSL 广告，全程零人工修改。
- @Jonathascosta89（XHIGH）：只扔了一个项目文件夹过去，说一句「给我的项目做条演示视频」，其他一字没写。

最炸裂的是那个雨景案例：没人教 Neon 去下深度模型，它自己判断画面缺景深层次，主动拉来 Depth Anything V2 Large 在本地跑出深度分层。给一支战队清晰的目标和核验员，它连趁手的工具都会自己造。 至于有人吐槽它审美偶尔千篇一律，问题其实出在简报上：你不给色值和节拍表，它就只能套默认渐变色；把品牌色板和卡点时间写进简报，质感立马回来。

![图注：简报 → Neon 写 film.html → Playwright 逐帧 + ffmpeg 合成 → gemini-api 生成配音与配乐 → 核验员按硬指标（时长误差 ±0.2 秒、卡点、零削波）验收，不通过只重写翻车的那一幕。](../images/shadouyoua-gemini-neon-8-step-agent-army/016.png)

先把简报存为 film/brief.md，再直接丢出这条蜂群指令：

```
/swarm Make a 20-second launch film for this repo from film/brief.md.
Workers:
(1) @film writes film/film.html: one file, Canvas + Three.js, no external assets,
    exposes window.seek(t) so frames can be rendered deterministically.
(2) @copy writes film/script.md: 4 lines of voiceover, max 9 words each, timed to the beats in the brief.
(3) @sound runs: gemini-api tts -f film/script.md --voice-prompt "calm, warm narrator" --out film/vo.wav
    and gemini-api music "minimal pulse, 120 bpm, 20 seconds" --out film/
(4) @render uses Playwright to call seek(t) at 60 fps, then ffmpeg to mux frames + vo + music into film/out.mp4.
Verifier on a different model: duration 20.0s ±0.2s, every cut lands on a beat in the brief,
brand colors only from brief.md, audio peak below -1 dBFS. Reject with the scene number, not "make it better".
```

### 9 条可直接复制的实战提示词包

尖括号 <...> 换成你自己的项目内容即可开跑：

### 1. 编排器摸底开场（进任何新仓库的第一句话）

```
Read AGENTS.md and the repo. Don't edit anything yet.
Give me: (1) a 10-line map of the codebase, (2) the 3 riskiest files and why, with paths and line numbers,
(3) which commands prove the project works. Then propose how you would split <goal> into 2-4 worker tracks
with owned paths, forbidden paths and a done condition for each.
```

### 2. 只读多轨审计蜂群

```
/swarm Audit <N> areas of <repo> with separate read-only workers:
(1) <files> for <problem>, (2) <files> for <problem>, (3) <files> for <problem>.
Every finding needs a repo-relative path and 1-based line number.
Have a verifier on a different model cross-check every path and line, then post one ranked summary.
```

### 3. 明确归属的功能开发蜂群

```
/swarm Build <feature>. One worker per track:
@api owns <paths>, @ui owns <paths>, @tests owns <paths>. Nobody edits <shared files> without asking @coordinator.
Done = <test command> and <typecheck command> pass.
Verifier on a different model reads every diff and reruns both commands before accepting.
```

### 4. 通用核验员系统提示词（适配任何底座）

```
You review, you never edit. Open every cited path. Re-run every command claimed to pass.
Reject any number without a command or file behind it. Reply "[accepted]" or "[rejected]" + numbered fixes
naming the file and line. Never write "looks good".
```

### 5. 工人标准简报模板

```
You are @`<name>`. You own: `<paths>`. You must not touch: `<paths>`.
Task: <one sentence>. Done when: <command> passes and <observable result>.
When finished, post "@verifier [done]" with: files changed, commands run with last 10 lines of output,
anything you could not verify marked "not measured". If blocked for more than 2 attempts, tag @coordinator.
```

### 6. 顽固性能与疑难杂症深度排错（单兵专用，不用蜂群）

源自 Theo 排查 VPS 的真实案例：Neon 揪出 6.3 秒 worktree 延迟里有整整 3.8 秒源于他三周前按机械硬盘格式化的磁盘分区：

```
<symptom with exact numbers> happens on <machine>, not on <other machine>.
Measure before you theorize: time each stage, show me the table, then rank causes by measured share of the delay.
Check the boring layers too (disk format, mount options, DNS, CPU governor). No fix until the cause is measured.
```

### 7. 调用 Gemini 媒体全家桶做落地页

```
Build a landing page for this app. Use Gemini to create a mascot image and a welcome voiceover,
and launch a managed research agent to investigate competing products.
Incorporate the assets and findings into the page.
```

### 8. 纯代码动态宣传片生成

```
Write film/film.html: a <duration>s motion graphics film about <subject>, 1920x1080, 60 fps.
One file, Canvas + Three.js only, no external assets. Colors only from: <hex list>. Fonts: <font>.
Beats at: <0.0, 2.4, 4.8 ...> seconds; every cut lands on a beat.
Expose window.seek(t) that renders the exact frame at time t. Add a 2-line comment per scene with its time range.
```

### 9. 终极收口摘要（让你只读一次就够）

```
Summarize this run for someone who saw none of it: what changed (files + one line each), what was verified
and how, what was rejected and why, what is still unverified, and the one thing I should check by hand.
Max 15 lines. No adjectives.
```

### 真实成本账本：别被单 Token 标价骗了

两种付费方式脾气完全不同：

- 订阅制（Antigravity 桌面端、agy、T3 Code）：Google AI Pro 为 19.99 美元/月。包月会把思考 Token 吸收掉，所以开 xhigh 感觉像免费，其实暗藏陷阱：蜂群耗额度是单 Agent 的 4 到 5 倍，很容易跑一半触顶断粮。
- 按量 API 计费（每百万 Token 标价）：

模型 计费项（Global 全局节点） 常规价格 缓存读取价格（降幅 95%） 缓存写入价格 Gemini 4 Neon 输入（文本/图/视频/音频） 3.00 美元 0.15 美元 3.75 美元 Gemini 4 Neon 输出（含思考推理 Token） 15.00 美元 15.00 美元 15.00 美元 Gemini 4 Hydrogen 输入（文本/图/视频/音频） 1.50 美元 0.075 美元 1.875 美元 Gemini 4 Hydrogen 输出（含思考推理 Token） 7.50 美元 7.50 美元 7.50 美元 Gemini 4 Carbon 输入 / 输出（12 月 1 日起） 4.00 / 20.00 美元 11 月底前尝鲜价为 2 / 10 美元 需注意 12 月涨价账单

注：非 Global 区域节点单价略高约 10%；只要前缀达到 4,096 Token 以上就会自动触发隐式缓存（95% 折扣），务必把 AGENTS.md 和固定简报钉在提示词最顶部。

最扎心的一课：单 Token 便宜，绝不等于单次回答便宜。 Neon 思考起来极能吐字：在 SimpleBench 上它平均每题输出 2,385 个 Token，而 Opus 5.5 只要 575 个。结果尽管 Neon 标价更低，跑完一整套 SimpleBench 花了 7.99 美元（得分 94.4%），反而贵过 Opus 5.5 的 2.74 美元（得分 88.4%）。

![图注：SimpleBench 实测对照（人类基线 83.7%）：Fable 5.2（94.9%，$5.15）、Gemini 4 Neon（94.4%，$7.99）、Carbon（92.6%，$16.21）、Hydrogen（91.7%，$4.71）、Opus 5.5（88.4%，$2.74）。](../images/shadouyoua-gemini-neon-8-step-agent-army/017.png)

落到日常最划算的钱花法：规划和审稿上 Neon High（每一分钱都在买判断力），体力输出交给 Hydrogen，xhigh 只留给晚上真卡死的时候。 这也跟 Google 官方数据严丝合缝：在 High 档下，Neon 单任务成本比 Carbon 便宜 32%。

### 今晚就能跑完的 105 分钟上手计划

1. 15 分钟：装好 agy 或 Antigravity 桌面端，登录并选中 Orchestrator · Neon High。
2. 10 分钟：拿你的主力仓库跑一遍提示词 #1，读一遍它交回来的 10 行项目地图。
3. 25 分钟：写好 AGENTS.md（常用命令、目录归属、完成定义）以及 .agents/agents/verifier.md。
4. 30 分钟：跑起你的第一次三轨只读 /swarm 审计，只读最后的总摘要，人工抽查其中两条结论。
5. 15 分钟：装上 gemini-api，把说明块粘进 AGENTS.md，让你平时顺手的 Agent 跑一份竞品深度调研。
6. 10 分钟：从刚才的审计报告里挑一条问题，跑起第一次带写权限的蜂群修复，记得把核验员设成另一个模型。

### 结语：写提示词的时代过去了，排兵布阵的时代来了

同一个模型权重从 12.8% 飙到 39.0%，靠的是底座；Theo 从 7 天打进 10 小时，靠的是目标清晰的战队；Flavio 拿到的是一份真报告还是一份自信胡扯，差的就是那个逐行查路径的核验员。

过去用好模型拼的是提示词手艺；从这周开始，拼的是画组织架构图的手艺：谁定计划、谁敲代码、谁来核验、什么叫真正完工。

让 Neon 拍板，让 Hydrogen 干活，让一位陌生模型把关。

## 相关页面

- [[sources/timojoy-dangerously-good-with-ai-agents-guide]]
- [[concepts/agentic-architectures]]
