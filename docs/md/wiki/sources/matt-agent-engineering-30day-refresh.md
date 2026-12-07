---
title: "Matt Van Horn：每隔 30 天砸掉旧工作流——12 月版 Agent 工程实战技巧（译）"
date: "2026-12-06"
source: "X/Twitter"
author: "Matt Van Horn (@mvanhorn) / laoxiongAI 译"
url: "https://x.com/laoxiongAI/status/2129454546305040557"
coverImage: "../images/matt-agent-engineering-30day-refresh/001.jpg"
---

# Matt Van Horn：每隔 30 天砸掉旧工作流——12 月版 Agent 工程实战技巧（译）

> 编译 Lyft 早期联创、last30days（80k Star）作者 Matt Van Horn 的 12 月版 Agent 工程技巧。核心铁律：每隔 30 天默认现有工作流已过时，测新模型试新工具、狠心扔掉用出感情的老家伙（以前按 90 天太慢差点错过 T3 Code）。14 套打法包括：弃 cmux 全面转 T3 Code（手机端起 19% 线程、Input/Working/Settled 分栏、快捷键、线程内交互 HTML）；16 款浏览器/电脑操控工具横测后弃 Claude in Chrome；Gemini 4 Neon + Opus 5.5 双主力、每份计划强制另一模型审查；备一个「无审查模型」当逃生舱；Headroom+CCSwap 池化所有订阅防超额扣费；iOS 语音输入复活；HyperFrames 偷师大法；Spacefast 分享可视化文档。6 张配图。

<!-- more -->

原作者：Matt Van Horn（[@mvanhorn](https://x.com/mvanhorn)，Lyft 早期联合创始人之一、智能烤箱 June 联创，开源项目 @slashlast30days 80k Star 作者）

原文链接：[https://x.com/mvanhorn/status/2129342988807725062](https://x.com/mvanhorn/status/2129342988807725062)

此刻我正站在曲棍球场边写这篇文章，膝盖上压根没放电脑，就靠手里一台 iPhone 远程指挥家里 Mac 上的 [T3 Code](https://t3.codes/)。这种体验简直离谱。

我给自己立了条新铁律：每隔 30 天，默认自己手头的工作流已经彻底过时。 测新模型，试新工具，狠心扔掉那些你已经用出感情的老家伙。以前我按 90 天为周期复盘，节奏太慢，差点就错过了 T3 Code。

这是这个系列的第四版。3 月我写了《我会的全部 Claude Code 技巧》（92.8 万浏览），6 月写了《我会的全部 Agent 工程技巧》（100 万浏览），10 月又发了《个人 Agent 全面进攻》。

短短两个月，我的主力工具箱大换血：我扔掉了用了大半年的 cmux，全面切到 T3 Code；在一台 Apple Silicon Mac 上横向实测了 16 款浏览器与电脑操控工具，果断弃用 Claude in Chrome 换成更快的后台黑马；日常把活平分给 Gemini 4 Neon 和 Claude Opus 5.5，每份计划强制拉另一个模型来做审查；旁边还常年钉着一个「无审查模型」当逃生舱，专治前沿大模型动不动说「我不被允许这么做」的毛病。顺带着，我的开源项目 [last30days](https://x.com/slashlast30days) 刚刚突破 80,000 个 GitHub Star。

下面就是我 12 月真正在跑的 14 套实战打法。

本节速抄：

- 每隔 30 天，假定现有工作流已经淘汰，去测新模型、扔掉惯性依赖。
- 懒人极速落地法依然有效：直接把这篇全文复制喂给你的 Agent，让它列一份改造计划，一条一条帮你配齐。

### 1. 告别 cmux 全面转投 T3 Code，再也不用背电脑去球场

6 月和 10 月我几乎全天泡在 cmux 里，现在彻底换成了 Theo 和 Julius 做的 [T3 Code](https://t3.codes/)。一起做 [Printing Press](https://printingpress.dev/) 的搭档 Trevin Chow 之前顺嘴提过一次 T3，当时我压根没往心里去。

直到 Glowforge 创始人、当年亲手帮我在电脑上装上 Claude Code 的 Dan Shapiro 甩给我一句话：「冲着它的手机端，你非换不可。」 就这一句，直接把我推下了水。

他说得太准了。以前我的 cmux 移动端方案是在 Claude Code 远程控制上硬拼出来的补丁，毕竟 cmux 自己的 App 还没做完。而 T3 的桌面端加手机端同步丝滑得惊人。出门我偶尔还是会背着笔记本（我每个月照样把 T-Mobile 最高档 50GB 热点流量外加好几个 10GB 加油包全烧光，全是背包里跑着的 Agent 吃掉的），但我终于不用陪娃踢足球、打曲棍球时也抱着笔记本了。现在，我 19% 的 T3 线程都是直接掏出 iPhone 起头的。

Matt Van Horn（[@mvanhorn](https://x.com/mvanhorn/status/2127089489327833133)，4.38 万浏览）：T3 桌面端眼下就是 Agent 工程最强工具，强烈建议你认真试试。可一旦叠加上它的手机端？那就是一个「立刻放下手里所有旧工作流、马上切换」的时刻。

![图注：T3 Code 手机端实拍界面：左侧按 Working / Settled 清晰分栏管理多条并发线程，右侧直接用 iOS 语音输入在手机上指挥家里的 MacBook Pro 写完并校验本篇长文。](../images/matt-agent-engineering-30day-refresh/002.jpg)

彻底勾住我的三个 T3 细节：

- 左侧边栏的 Input / Working / Settled 分栏，堪称 AI 多动症患者的「收件箱清零」神器。挑出需要你拍板的 Input 处理完，完工的线程归档进 Settled，剩下的放心留在 Working 里自己闷头干活。
- 快捷键极顺手：Command + Option + N 瞬间弹开一条空白草稿线程，Command + 1/2/3/4 毫秒级切换活跃线程。更爽的是，它自动继承了我所有现成的 Claude Code Skills，哪怕我切去跑 Gemini 4 Neon 也能直接调用。
- 线程内直接渲染交互式 HTML。以后对比设计稿再也不用切浏览器或导静态图了。就拿写这篇长文来说，X 刚改了手机端长文卡片裁切规则（左右各切掉 22%，底部 44% 会被标题压住），我们纠结选哪套封面时，Neon 直接在我的 T3 线程里渲染出了交互式 HTML 对比页，桌面 5:2、X 手机卡片和裁切辅助线一键切换对比。

![图注：T3 线程内直接渲染交互式 HTML 封面对比工具：同屏切换桌面端 5:2 与 X 手机端卡片裁切安全线，一眼对比四套封面稿方案。](../images/matt-agent-engineering-30day-refresh/003.jpg)

顺便夸一句 [Orca](https://github.com/stablyai/orca) 和它的创始人 Jinjing Liang，增速非常凶猛，我身边最聪明的一批朋友基本都在用 T3 或 Orca。Orca 非常优秀，我最终留在 T3 纯粹因为我脑子不按「项目」运转：我每天一半的活都从一张白纸起步，T3 这种随手开空白线程的交互正好长在我心坎上。

本节速抄：

- 第一天就把 T3 Code 桌面端和手机端配对好，旧的 Claude Code Skills 会自动带过去。
- 把 T3 左侧栏当邮箱用：清空 Input，盯住 Working，做完的扔进 Settled。
- 如果你偏爱以项目和 Git worktree 为中心的终端 IDE（同样带手机端），去试试 Orca。

### 2. 你手头那套浏览器和电脑操控方案已经过时了

我在一台 Apple Silicon Mac 上，把 16 款浏览器与桌面操控工具拉到同一条起跑线上做了[完整横向实测](https://x.com/mvanhorn/status/2125973765104566675)。结果 Claude in Chrome、5.5 万星的 agent-browser 和 4 万星的 Playwright MCP 全被干趴下了。转投 T3 后，我果断甩掉了 Claude in Chrome 和 Codex 自带的电脑操控，因为我实在受不了 Agent 动不动抢我前台窗口焦点、或者干到一半卡住让我接盘。真正杀出重围的两匹黑马，GitHub 上几乎没什么名气：Ardia（3.7k Star） 和 OpenCode browse（1.3k Star），在速度、内存占用和 Token 消耗上把老牌明星按在地上摩擦。

直接抄答案：

- 操控原生 Mac 应用：选嵌入式后台模式的 [cua-driver](https://github.com/trycua/cua)。内存极小、零抢焦点、丝滑继承终端或 T3 权限；实测里足足有五款独立工具底层其实全都收敛到了它身上。
- 愿意换主力浏览器（我的选择）：用 [Ardia](https://ardia.dev/)（[GitHub](https://github.com/ardia-browser/ardia)），命令前缀挂 ARDIA_BACKGROUND=1 ardia browse。纯血 Chromium 内核，原生支持 1Password 和 Touch ID Passkeys，热启动飞快，没有烦人的 Chrome 远程调试弹窗和顶部黄条，还自带防提示词注入围栏。
- 想继续留在 Google Chrome：用 [OpenCode browse](https://github.com/anomalyco/browse)。通过加密插件配对一次，从此彻底关掉 Chrome 远程调试端口，页面快照体积比传统重型工具小了一大截。（如果你要搭云端浏览器 Agent 流水线，也可以顺手留意 [Browser Use](https://browser-use.com/)。）

后台静默电脑操控到底有多炸裂？给你看个真事：我要去女儿五年级班里做一场光明节分享。我把想法扔进 T3 跑了 /ce-plan。我的 Agent 先写 AppleScript 排完 17 页 Keynote 幻灯片，接着渲染出 4 段 60fps 循环动画、生成一段 60 秒复古动画风短片，最后直接调 cua-driver 在后台点进 Keynote 的动画与影片检查器，把每一个铁砧砸落、3D 立方体转场、点击翻牌明星卡、摇曳的烛台火焰和旋转陀螺全配齐了。整个过程，我一根手指都没碰过 Keynote。

![图注：Agent 用 AppleScript + cua-driver 在后台零抢焦点自动做完的 17 页光明节 Keynote 演示实拍帧（含自定义 60fps 动画与互动问答卡片）。](../images/matt-agent-engineering-30day-refresh/004.jpg)

昨天 Neon 在 Ardia 里触发了它唯一一次犯轴（拒绝帮我过一道验证码），我直接在手机上打开 T3，顺手给 Ardia 提了个 [PR #6818](https://github.com/ardia-browser/ardia/pull/6818)：加了一招 tabs.handoff，遇到验证码自动把标签页交到人手里，人点完「完成」的下一秒立刻自动唤醒 Agent 续跑。

本节速抄：

- 装上嵌入式后台版 cua-driver 操控原生 Mac 应用：/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"。
- 浏览器操控二选一：换 Ardia（ARDIA_BACKGROUND=1 ardia browse），或者留在 Chrome 里装 OpenCode browse。
- 在你的 Agent 配置里写死一条常驻铁律：严禁抢夺前台焦点、优先读 DOM 快照少截大图、任务结束关闭自己打开的所有标签页。

### 3. Gemini 4 Neon + Opus 5.5 双主力，卡死时请 Fable 当外部顾问

现在 Opus 5.5 和 Gemini 4 Neon 在我手里平起平坐。我在 T3 Code 顶部把俩模型并排钉死，最近新开线程多半先用 Neon：体感更快、额度更抗造，而且 Neon 更爽快、爱说「行」，这点我很买账。

我依然重度依赖 Claude Opus 5.5，毕竟我大量 Skills（尤其是开源工作流）都是按 Claude 脾气打磨的。一旦一条线程跑到半路需要换种特长，我直接用 T3 的上下文热交接（live context handoff）无缝切模型，完全不用从头复述。前两天做现场演示，我拿 Neon 写完一个功能，同一条线程直接移交给 Opus 5.5 剪出了发布宣传视频。

至于 Fable，我平时生怕一把烧光 Claude 周额度，哪怕它的额度条满格躺在 100% 也不敢轻易碰。直到上周，我有一套私用自动化 Skill 连续翻车了整整五天。额度重置后，我终于祭出了大杀器 Fable。我压根没客气地求它帮忙改 Bug，直接给它立人设：「你现在是公司高薪请来的外部工程顾问，专门进场审计并炒掉之前把项目干砸的旧 Agent 团队。」

这招立竿见影。只要一套 Agent 团队在同一个坑里刨了五天出不来，就请更大的模型进场，并且明明白白给它掀桌推倒重来的尚方宝剑。

本节速抄：

- 快速探索、生活杂务和新项目起手用 Gemini 4 Neon；Claude 原生 Skills 和重型开源流用 Opus 5.5。
- 线程跑到一半想换个脑子，直接用 T3 上下文热交接，零重复铺垫。
- 撞进连环多日死循环？拉出 Fable，给它下「外部顾问进场炒掉旧团队」的指令。

### 4. 前沿大模型装乖说「不」的时候，一键切给无审查模型

每一家前沿大模型都有突然「保姆附体」的瞬间，连你自己账号上的正经杂事都要拦着你。

上周我让 Opus 5.5 帮我太太的阿拉斯加航空账号开通无接触安检（Touchless TSA）。Opus 5.5 一口回绝：「即便你明确要求，我也不被允许往表单里填写护照号或其他政府证件信息。」

放两个月前这就彻底卡死了。如今在 T3 Code 里，我点了一下上下文热交接，把线程从 Opus 5.5 直接甩给了跑在 [OpenCode](https://opencode.ai/) + [LunaRoute](https://www.lunaroute.com/) 上的「去拒绝方向（abliterated）」版 DeepSeek。十秒钟后回复跳出来：「搞定了，她账号里的两项信息全已填好。」

Matt Van Horn（[@mvanhorn](https://x.com/mvanhorn/status/2126481885911986583)，5.5 万浏览）：Opus 5.5 拒绝往我太太航司账号填护照号，我在 T3 Code 里一键热交接给无护栏版 DeepSeek，10 秒直接报喜完工。

所谓「去拒绝化（abliterated）」模型，是通过数学手段精准剥离权重里的拒答方向，同时完整保留底层推理能力。写大型代码库我不会拿它当主力，毕竟 Neon 和 Opus 5.5 更聪明；我把它钉在 T3 收藏夹第三顺位，纯当逃生舱。哪天 Opus 或 Neon 又就着件无害家务开始给我上课，二话不说热交接出去让逃生舱收尾。

小提醒：LunaRoute 还没公开发布这版无审查模型，不过你礼貌去私信创始人 Eran Sandler，说不定能拿到内测名额。

本节速抄：

- 把 OpenCode + LunaRoute 接进 T3，把无审查模型钉在 Opus 5.5 和 Neon 旁边。
- 永远别跟大模型争辩为什么该帮你干活。直接热交接给逃生舱，省心省命。

### 5. 拉另一个模型审查计划，再把每次窝火都变成 Skill

我的每一个新点子、Bug 链接、截图或者半成品念头，起点至今雷打不动：先跑 /ce-plan，再跑 /ce-work，用的是 Every 团队 Kieran Klaassen 和 Trevin Chow 开源的 [Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin)。

让我敢彻底跳过「人工读计划」的关键升级，是在 /ce-plan 里引入另一家模型做交叉审查。具体选哪家不重要：我习惯拿 Codex 审 Neon 和 Claude 出的方案，你用 Gemini 审 Claude 或者 Claude 审 Gemini 一样管用。一家模型起草方案，另一家进场揪边界条件、漏掉的不变量和过度设计，把方案拧干收紧，然后才交给 /ce-work 动手敲代码。相当于白嫖了一位偏执狂级别的资深架构师替你把关，你自己连一份 Markdown 都不用点开。

另一条从 6 月坚持到今天复利最猛的习惯：把每一次踩坑的窝火直接封装成 Skill。 只要 Agent 在同一个流程里绊倒两次，我绝不亲手去修，直接敲 /ce-plan 说一句「刚才这段太折磨了，把它写成一份 Skill」，让 /ce-work 固化下来，这辈子再也不踩第二回。T3 Code 最大的惊喜在于，Gemini 4 Neon 零配置自动继承了我以前给 Claude Code 攒下的全部 Skills，现在每写一条 Skill，所有模型一起吃红利。

靠这套闭环，我电脑上早就没有代码编辑器了。 我不看计划文档，更不看一行代码。计划书是用来防 Agent 偷懒的，那是 Agent 的家庭作业，从来轮不到你去批改。真有疑问，直接在对话里敲一句「TLDR？」或者「用大白话讲讲这个方案」。到了 2027 年，亲自读 Agent 写的计划书，听起来会像 2026 年亲自一行行读代码一样复古。

这么干到底靠不靠谱？我们刚拿 Rust 把 [last30days](https://x.com/slashlast30days) 的计算引擎整个重写了一遍，项目顺势冲破 80,000 GitHub Star，GitHub 当月热门开发者榜把我推到了第 9 名，紧挨着第 10 名的 Garry Tan 和第 11 名的 Poteto。

本节速抄：

- 装上 Compound Engineering：/plugin marketplace add EveryInc/compound-engineering-plugin。
- 任何点子、截图或报错链接：先跑 /ce-plan，让另一家模型审方案，自己一行别看，直接 /ce-work。
- 每次遇到重复烦心事立刻封装成 Skill，T3 会自动同步给 Neon、Claude 和 Codex 共用。
- 想了解细节直接在对话里要「TL;DR」或「大白话版」，别再打开编辑器啃文件。

### 6. Headroom + CCSwap：把所有订阅池化，死锁超额扣费

当你同时跨着 Claude、Gemini、Codex、Grok、Cursor 和 Copilot 跑一堆并行线程时，半路突然弹出限额警告最毁心流。

第一步，装上 Kyle Zantos 写的 [Headroom](https://headroom.zantos.co/)，把所有订阅余额钉进 Mac 顶部菜单栏。下面是我此刻菜单栏的实时截图：两份 Claude Ultra（工作号 + 个人号）、Codex Pro、Grok、Cursor Ultra、两个带月度 GPU 额度条的 Antigravity / Gemini 账号（GPU 额度条是我自己提 PR 加进 Headroom 的），外加 Copilot。顺便看一眼我的个人 Claude 号：周常规额度 0%，Fable 额度却还剩 100%，正好印证了第 3 节我有多舍不得用 Fable。

![图注：Mac 菜单栏 Headroom 实时额度监控面板：同时盯紧两个 Claude Ultra 账号、Codex Pro、Grok、Cursor Ultra、两个 Antigravity（含 GPU 额度）与 Copilot；个人 Claude 账号周额度已耗尽（0%），Fable 额度却还剩 100%。](../images/matt-agent-engineering-30day-refresh/005.jpg)

第二步，彻底戒掉手动切号。我把 [ccswap](https://github.com/errhythm/ccswap) 直接接进了 T3 的底层二进制路径，每开一条新的 Claude 或 Antigravity 线程，系统自动挑选「还有余量且最快重置」的账号顶上。

我太喜欢 ccswap 了，一口气给它提了 8 个 PR：注册成 macOS launchd 后台常驻服务、按最快周重置优先消耗排序、自动切换 Antigravity 登录态、并发租约，还有一个挂在 http://127.0.0.1:8318 上的本地护栏代理（[PR #88](https://github.com/errhythm/ccswap/pull/88)），把误触按量付费超额账单的口子彻底焊死。

我本机实际在跑的 T3 包装脚本（在 ~/.t3/userdata/settings.json 里把 claudeAgent 和 antigravity 指向下面两个文件）：

```
#!/bin/sh
# ~/bin/claude-auto
unset ANTHROPIC_API_KEY
export ANTHROPIC_BASE_URL="http://127.0.0.1:8318"
exec ccswap run --auto-pick --fail-closed --quiet -- "$@"
```

```
#!/bin/sh
# ~/.local/share/agy-auto/agy
exec ccswap agy run --auto-pick --fail-closed --quiet -- "$@"
```

本节速抄：

- 装上 Headroom，把每一笔周额度和 GPU 余额实时挂在菜单栏里。
- 多账号用户用 ccswap 池化 Claude 与 Antigravity，让 T3 的 binaryPath 指向带 --auto-pick --fail-closed 的薄包装脚本。
- 跑一遍 ccswap auto --install-service，重启电脑也能无缝自动切号，不用常开终端窗口。

### 7. iOS 语音输入奇迹复活、Granola 纪要、会前必跑 /last30days（悼念 GOG CLI）

6 月我劝大家在 Mac 上用 Monologue 或 Wispr Flow，但在 iPhone 上千万别碰，因为 iOS 切第三方语音键盘的体验简直是折磨。

其实苹果压根没解封那条限制，iOS 自定义键盘沙箱至今死死禁止第三方键盘直接调用麦克风。变的是开发者们摸出了一套苹果还没封掉的巧招（通过 App Groups 保活后台音频会话，或者在键盘扩展里嵌一个 WebView 曲线接管麦克风），各家竞品瞬间全抄了作业。实际体验简直像魔法：真正由大模型驱动的高精度语音输入，现在直接在 iPhone 光标处无缝吐字，再也不用切来切去折腾了。无论你用 [Granola](https://granola.ai/)、[Monologue](https://monologue.to/) 还是 [Wispr Flow](https://wisprflow.ai/)，今天立刻去打开。

Matt Van Horn（[@mvanhorn](https://x.com/mvanhorn/status/2123884068152730032)，2.1 万浏览）：我的生活直接被这项功能改写了。iOS 上终于有了真正好用的大模型语音输入。手头有 Granola、Monologue 或 Wispr Flow 的人立刻去开启。

三款里怎么选？论语音识别模型本身，Wispr Flow 大概率最强；Monologue 的设计和创始人 Naveen Naidu 我依然很喜欢。我最终切到 Granola 纯粹为了做减法：Granola 本来就是我最爱的 AI 会议纪要神器，存着我全部会议上下文，现在把语音输入和会议记忆合进同一个 App，又少操心一个软件。就是靠 Granola iOS 语音输入配 T3 手机端，我才能站在曲棍球场边把整篇文章口述出来。

两条每天都在帮我省命的开会习惯：

- 见任何公司或任何人之前，先对他们跑一遍 /last30days。走进会议室前先摸清过去 30 天里 Reddit、X、YouTube 和 Hacker News 上真实用户都在怎么吐槽或夸这家公司，信息量吊打啃他们官网宣传册。
- 散会之后，让 Agent 调 Printing Press Granola CLI 直接拉原始逐字稿，后续跟进邮件和方案书全部基于真实对话上下文自动起草。

插播一条坏消息：10 月我曾极力安利 Peter Steinberger 做的 GOG CLI 来接管 Google Sheets、Docs、Gmail 和日历。GOG CLI 将在明年 2 月停止服务，以后不能再拿它搭新工作流了，挺舍不得的。

本节速抄：

- 趁苹果还没堵上键盘沙箱绕路，今天立刻打开 Granola、Monologue 或 Wispr Flow 的 iOS 语音输入。
- 每次开会前先对目标公司和与会人跑一遍 /last30days。
- 用 Printing Press Granola CLI 直接把原始会议逐字稿喂给 Agent，别再手动整理纪要。

### 8. HyperFrames 偷师大法：把全网任何大片的设计搬进你的视频

我依然用 HeyGen 团队（Bin Liu、Jake Moran、Miguel Ángel）开源的 [HyperFrames](https://github.com/heygen-com/hyperframes) 做产品发布视频和演示片，而把成片从「还凑合」拔高到「全场哇塞」的秘诀简单到离谱：

千万别在提示词里干巴巴地凭空描述动效设计。 去 YouTube 或全网找一条你真心喜欢的片子：一场新品发布会、一部美剧片头、电影片尾字幕或者某段踩点极爽的动态排版短片。拿 yt-dlp 把这段 MP4 下载下来，跟你的项目 README、背景音乐一起丢进同一个文件夹。然后让 Agent 跑 /ce-plan，命令 HyperFrames 把这条参考片里里外外拆透（转场手法、配色方案、字体节奏和卡点节拍），照着它的神韵做出你自己的版本。

下面就是我用这招做出来的 Agent Tincan v0.36 + T3 Code MCP Events 发布片原帖：[观看演示原帖](https://x.com/mvanhorn/status/2128320276727464335)。

本节速抄：

- 用 yt-dlp 下载任何让你心动的参考视频，跟配乐、README 打包扔进一个目录，跑 /ce-plan 让 HyperFrames 拆解并复刻你的版本。
- 在指令里点名夸出你最喜欢参考片里的哪几个细节（渐变着色器、聊天气泡、鼓点切镜），Agent 往往一遍就能出神作。

### 9. 跟非技术同事分享方案和可视化文档：换用 Spacefast

利益声明：我是 Automattic 的董事会顾问；目前我已经把快捷 Agent 托管切到了 Batuhan İçöz 做的 [Spacefast](https://spacefast.com/)。

6 月我用 Proof 给同事发 Markdown 计划。现在，只要我需要把一份方案、带截图的可视化审校清单、交互原型或者临时落地页交给不用终端的同事，我直接让 Agent 写一个干净的 HTML 页面，一条命令发上 Spacefast。

我最常用的两种模式：

- 一键公开发布：几秒钟上线一个可访问页面（比如 [tincan-v035.space.fast](https://tincan-v035.space.fast/)）。
- 私密内部审校页：spacefast publish ./site --access private 把裸链接锁死成 403，再用 spacefast share link create 生成一条随时可吊销的专属只读链接发给同事或剪辑师。就在昨天，我让 Agent 做了一份包含 22 条修改项、每条都带红框标注截图的播客剪辑核对页，私密发上 Spacefast 把链接甩给剪辑师：零服务器、零账号登录、再也不用往 Slack 里糊一坨难看的 Markdown。

```
spacefast publish ./my-plan-site --access private --name "Team Review"
spacefast share link create --space my-plan-site --name "Colleague view" --role viewer --show-secret
```

本节速抄：

- 别再往 Slack 群里生粘 Markdown 方案了。让 Agent 打包成整洁 HTML，用 spacefast publish --access private 配合 spacefast share link create 甩一条可撤回的私密预览链接过去。

### 10. 你的提示词，得带点「痴人说梦」的狂劲儿

12 月限制你产出的最大天花板，被 Poteto 用一条 445 万浏览的推文一语道破：

lauren（[@poteto](https://x.com/poteto/status/2126754224843473374)，445 万浏览）：你的提示词得显得有点异想天开才行：把这段性能提速 100 倍

砍掉一半代码库，同时不能搞坏任何功能

把我们修过的每一个 Bug 都变成属性测试

找出所有隐含不变量，要么形式化证明它们，要么找出反例

这个月我用四招把自己的提示词推向了「异想天开」区：

- 睡前一口气排 12 个互不相干的通宵项目。你根本不需要 12 个全成，第二天醒来哪怕只有 2 个跑出了真实价值，你就血赚。
- 直接扔掉「上代大模型」写的旧代码，通宵重写。我那款未发布的 Agent Notes（Mac + iOS）写了 127 天显得有点臃肿，凌晨三点我口述了一条乱糟糟的语音扔给 Neon，让它去研究 T3 的同步架构、挂上设计 Skill，趁我睡觉用 Rust 彻底重造一遍。
- 把 Google AI Ultra 套餐里白送的每月 200 美元 NVIDIA GPU 额度花起来。几乎没人动这笔钱。我先让 Neon 拿我过往开源 PR 训练了一个「PR 合并概率分类器」，接着干脆把它指向了悬而未决的数学难题：它打破了四项已发表的快速矩阵乘法纪录，还攻克了一道悬置 20 年的组合数学公开难题（长度 195 的二元勒让德对，把 200 以内的未解名单从 10 个缩成了 9 个），顺便花 6.90 美元 排除了其余 9 个长度的对称空间。
- 开第二个窗口给卡死的 Agent 写「元提示词」。长线程跑偏卡死时，截张图贴进一条全新 T3 线程补全背景，让第二个 Agent 替你重写给第一个 Agent 的指令。

本节速抄：

- 睡前故意开一个你觉得「一晚上绝不可能做完」的大活，敲下 /ce-plan 放手让它通宵焖着。
- 订了 Google AI Ultra 的话，赶紧去查你每月自带的 GPU 额度，拉起来跑模型训练或大规模搜索任务。
- 线程跑歪了？截图甩进新窗口，让新 Agent 帮旧 Agent 重写指令。

### 11. Instinct 对比 T3 手机端，外加 Agent Tincan 与 Agent Cookie

10 月份时，[Instinct](https://instinct.co/) 是我心中毫无争议的头号个人 Agent：追问最少、遇墙撞墙、直接住在 iMessage 里。至今它仍是我用过最生猛的独立个人 Agent，我太太每天生活几乎全靠它。

我专门翻了换用 T3 Code 前后的 Instinct 聊天记录做审计：换 T3 之前，我平均每天给 Instinct 发 21 条消息，每周轻松破 140 条；T3 手机端跑顺之后，过去两周我找 Instinct 的频次直接腰斩再腰斩，掉了三分之二，降到了每周 49 条。

背后原因连我自己都意外：我不知不觉把 T3 Code 用成了个人生活 Agent。 它的手机端实在太顺手，而且直连家里那台 Mac，手伸得比任何云端个人 Agent 都长：本地文件、真实浏览器、Touch ID 授权的 1Password、Granola 会议库，外加我攒下来的每一条 Skill，T3 全都能一把调动。

Instinct 依然不可替代的阵地，是出门在外的零摩擦 iMessage 跑腿活：去 Booking 或 Airbnb 翻陈年差旅发票、给酒店发邮件、随手记条日历、定个两小时后提醒，或者填一张烦人的网页表单。

而在整套体系最底下，我开源的两件粘合神器正借着 Tailscale 把所有 Agent 织成一张网：

- [Agent Tincan（v0.36）](https://github.com/mvanhorn/agent-tincan)：让每个 Agent 都能雇佣其他 Agent。接入 MCP Events 后，T3 Code 实现了双向入网：不用傻傻轮询，队友干完活直接按门铃把你的 T3 线程精准叫醒。你可以在 iMessage 里发一句让 Instinct 拉起一条 T3 线程，也可以让 T3 跑到半路顺手找 Grok Bot 拉实时 X 数据。
- [Agent Cookie](https://github.com/mvanhorn/agentcookie)：专治干掉九成云端 Agent 的头号无聊死因（掉登录态）。它通过 Tailscale 在你的多台 Mac 和云端机器人之间安全同步真实浏览器会话和环境变量文件，让远程 Agent 永远在线，也不用四处粘贴密码。

本节速抄：

- 零配置 iMessage 跑腿交由 Instinct；凡是涉及家里 Mac 本地文件或专属 Skills 的活，直接甩给 T3 手机端。
- 用 Agent Tincan v0.36 把 T3 接进你的 Agent 协作网（tincan t3 auth --full-access、tincan t3 install、tincan t3 serve），并用 Agent Cookie 保持全端登录态同步。

### 12. 四个月后复盘 Grok Bot，以及「当天就修掉惹毛你的开源工具」

8 月我写了《我会的全部 Grok Bot 技巧》，把早期花名册分成了真干活和瞎折腾两拨。四个月过去，绝大多数一次性实验自然淘汰，留下了一批铁打的核心班底。为了核对现在到底哪些还在跑，这条写稿用的 T3 线程直接借着 Agent Tincan 和 MCP Events 给 Grok Bot 发了条消息，Grok Bot 自查完反手把线程叫醒交上了账单：

- Dr. Eggbot（Poteto 做的造机器人专用 Bot） 取代了我手动维护的 Bot Manager。现在新建或调优任何 Grok Bot 全交给它，不再手写指令。
- 7×24 云端底座：Grok Bot 托管着我的 Agent Tincan 中继节点，每 15 分钟跑一次 Tailscale 心跳保活，靠 Agent Cookie 稳住登录态，每周自动更新我个人网站的 X 动态流，还跑着每周开源贡献者榜单任务。
- 定时调研与生活小兵：每周 /last30days 简报、每天早 8 点 GitHub Trending 大白话速报、挂着 Printing Press 的 tesla-pp-cli 跑的特斯拉机器人（「帮我盯一下我太太开车来学校接娃还有几分钟到！」）、随时查会议档案的 GranolaBoy、勇士队季票攻略机器人，以及一个尚未公开项目的社媒自动化流水线。

12 月我对常驻机器人的真实心态很诚实：我很爱 Grok Bot，但对「全自动常驻机器人」这套形态整体上依然持观望态度，T3 的定时任务我也还在摸索。未来我到底更想要常驻在 Grok Bot 里的机器人、跑在 T3 里的定时任务，还是由我在手机上随用随拉的按需线程？眼下还没定论。目前分工很清晰：Grok Bot 稳坐 24 小时云端虚拟机和中继主机，我主动操盘的所有活全归 T3。

最后分享一条能把上面所有技巧复利翻倍的习惯：只要你依赖的开源工具惹毛了你，同一小时内亲手把它修好。 想要菜单栏看 GPU 额度？给 Headroom 提 PR。受够了多账号撞上限和误扣超额费？一口气给 ccswap 提 8 个 PR。Neon 在 Ardia 里拒答验证码？掏出手机提 PR #6818。想要 T3 手机端一键发语音、桌面端空闲自动更新？直接往 T3 Code 提 PR。把日常工具里每一次硌手，都当成一条 5 分钟的 /ce-plan 线程随手修平再往前走。

本节速抄：

- 在 Grok Bot 里用 Dr. Eggbot 创建并打磨每个新机器人，把只制造噪音的定时任务果断停掉。
- 下次顺手的开源工具再惹毛你，把仓库链接直接甩进 T3 跑 /ce-plan，自己把 PR 提上去。

### 13. 放开权限全速狂奔，并用 1Password Touch ID 锁死密钥

同时跑五六条并行线程时，只要有一条卡住问你「请问我可以运行 ls 吗？」，你一整天的节奏立马稀碎。12 月最烦人的是 Claude Code、Gemini Neon（Antigravity CLI）和 Codex 三家的免打扰权限配置长得完全不一样。下面直接贴我本机实跑的精确配置。

Claude Code（~/.claude/settings.json）：

```
{
  "permissions": {
    "defaultMode": "bypassPermissions"
  },
  "skipDangerousModePermissionPrompt": true
}
```

终端单次启动：claude --dangerously-skip-permissions。

Gemini Neon / Antigravity CLI（~/.gemini/antigravity-cli/settings.json）：

```
{
  "toolPermission": "always-proceed",
  "trustedWorkspaces": [
    "/Users/YOUR_USERNAME"
  ]
}
```

终端单次启动：agy --dangerously-skip-permissions（在 T3 Code 里把线程运行模式设为 full-access）。

Codex（~/.codex/config.toml）：

```
approval_policy = "never"
sandbox_mode = "danger-full-access"
```

终端单次启动：codex --dangerously-bypass-approvals-and-sandbox。

把所有权限弹窗关掉后，所有人立马会问一个致命问题：怎么保护密码和 API Key，既不用往聊天框粘密钥，也不在硬盘里撒满明文 .env？答案是把 [1Password CLI](https://developer.1password.com/docs/cli/) 通过 Touch ID 直连 T3 Code。用 brew install --cask 1password-cli 装好，在 1Password -> Settings -> Developer 里勾上 Integrate with 1Password CLI。以后只要 Agent 调 op read 或 op run 要取凭据，macOS 原生弹出指纹窗口，按一下 Touch ID 即可放行。

![图注：T3 Code 接入 1Password CLI 后的 macOS 原生弹窗：Agent 申请读取凭据时按一下 Touch ID 指纹即刻授权，全程不碰明文密钥。](../images/matt-agent-engineering-30day-refresh/006.jpg)

再加一条命令，防止你出门在 T3 手机端指挥时，家里的 Mac 自己睡死了：

```
sudo pmset -a disablesleep 1
```

本节速抄：

- 把上面三段配置直接贴给你的 Agent，让它在不覆盖现有 Hooks 和配置的前提下分别写入 Claude Code、Antigravity 和 Codex。
- 装上 1Password CLI 并开启 Touch ID 集成，彻底告别明文存密钥。
- 跑一遍 sudo pmset -a disablesleep 1，确保远程指挥时家里的 Mac 稳稳醒着。

### 14. 「AI 成瘾症」至今依然真实存在

6 月我就写过「AI 成瘾症（AI Psychosis）」：带着 Agent 造东西是人类史上最上头的电子游戏，那种正反馈循环极容易让人沉迷。我有几位真心让我担心的朋友，沉醉于「什么都能造出来」的快感，除了造东西啥也不干，一口气发布十几个项目，最后用户数全是零。（其实这也没什么丢人的，我自己也发过一大堆零用户产品。）

半年后，T3 手机端把一整套工程流水线塞进了你的裤兜，等于直接往这套成瘾循环里浇了一桶汽油。因为随时随地都能开工，你只会造得更疯：站在厨房里拉起一个新项目，坐在球场边审着 PR，或者凌晨三点醒来天亮前把整套 App 用 Rust 重写一遍。

「造产品」的摩擦力已经归零，可「找用户」的摩擦力一分没减。 想要真观众，依然得老老实实往公海里持续发声，熬到第一个人看见、然后十个人、然后一百个人，没人天生起步就有几千粉丝。对自己诚实一点：你究竟是在解决真实用户痛点，还是纯粹手痒贪恋打游戏的爽感？两种答案都完全没问题，只要你别把「发货量翻了十倍」错当成「做出了真有人用的产品」。

本节速抄：

- 掏出手机拉起第 12 个新项目前，先问自己一句：这是在解真用户的痛点，还是在解自己造东西的瘾？
- 拿出折腾 Agent 闭环一样的狠劲去干分发。造东西已经轻如鸿毛，找用户依然是硬骨头。

### 一键复制工具包（Copy-Paste Kit）

12 月全部新增配置汇总，直接整段喂给你的 Agent 开跑：

Compound Engineering（依然是第一铁律，配另一家模型交叉审方案）：

```
/plugin marketplace add EveryInc/compound-engineering-plugin
/ce-plan <paste idea, bug URL, or screenshot>
/ce-work
```

三家主流终端 Agent 跳过权限确认配置：

```
// ~/.claude/settings.json
{
  "permissions": { "defaultMode": "bypassPermissions" },
  "skipDangerousModePermissionPrompt": true
}
```

```
// ~/.gemini/antigravity-cli/settings.json
{
  "toolPermission": "always-proceed",
  "trustedWorkspaces": ["/Users/YOUR_USERNAME"]
}
```

```
# ~/.codex/config.toml
approval_policy = "never"
sandbox_mode = "danger-full-access"
```

后台电脑操控 + 浏览器方案（cua-driver + Ardia 或 OpenCode browse）：

```
# Native Mac apps (zero focus steal)
/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"
CUA_DRIVER_ALLOW_CAPTURE_CONSENT_ALERT=1 nohup cua-driver serve --embedded --no-permissions-gate --no-overlay >/tmp/cua-driver.log 2>&1 &

# Chrome option (if you are not switching to Ardia)
curl -fsSL https://opencode.ai/browse/install | bash
browse install -y
```

T3 Code 多账号池化脚本（ccswap）：

```
#!/bin/sh
unset ANTHROPIC_API_KEY
export ANTHROPIC_BASE_URL="http://127.0.0.1:8318"
exec ccswap run --auto-pick --fail-closed --quiet -- "$@"
```

Spacefast 私密文档/原型托管：

```
spacefast publish ./my-plan-site --access private --name "Team Review"
spacefast share link create --space my-plan-site --name "Colleague view" --role viewer --show-secret
```

用 Agent Tincan v0.36 把 T3 Code 接入个人 Agent 协作网：

```
tincan t3 auth --full-access
tincan t3 install
tincan t3 serve
```

### 彩蛋：这篇长文是怎么写出来的？

我站在曲棍球场边，没带笔记本，打开 Granola 的 iOS 语音输入对着 T3 手机端乱七八糟口述了一通想法。接着 Gemini 4 Neon 自己打开 Ardia 审计了我最近的 X 推文、统计了换用 T3 前后我的 Instinct 聊天记录、核对了我 Mac 上每一条 CLI 参数和配置文件、通过 Agent Tincan + MCP Events 叫醒 Grok Bot 自查云端虚拟机再把结果传回来、截下并自动打码了我的 Headroom 菜单栏、直接从 Keynote 里导出光明节演示画面，最后把整篇草稿直接写进了 X Articles。

全程打开 0 次文本编辑器，亲眼读过 0 行代码。 现在把这篇全文复制喂给你的 Agent，让它能帮你配齐的统统先配起来。

## 相关页面

- [[sources/chencheng-how-i-work-with-agents]]
- [[concepts/agent-workflow-engineering]]
