---
title: "wquguru：最强 ADE Mira——完整对比 Orca 与 T3 Code"
date: "2026-12-08"
source: "X/Twitter"
author: "@wquguru"
url: "https://x.com/wquguru/status/2130177458230226953"
coverImage: "../images/wquguru-mira-vs-orca-t3-ade/001.png"
---

# wquguru：最强 ADE Mira——完整对比 Orca 与 T3 Code

> 5335 字 / 11 图 / 2 视频。Mira 作为第三代协作工作台对比 Orca/T3 Code：Mira = VibeIsland（刘海屏提醒）+ Orca（多会话 ADE 底子）+ Grokbot（bot 交互）+ ChatGPT 桌面端（干净与定时任务）+ Slack（团队频道协作），主流顶尖 Agent 基本都支持、开箱即用。三代演进：① IDE（VS Code/Cursor）人主驾 AI 副驾；② ADE（Orca/T3 Code）单人本地多开，但 Orca 太 Geek、T3 Code 走调用方式担心封号；③ Mira 协作工作台把 ADE 底子接住并把 heyyyy（3 人 10 Slack 频道 + AI Agent 部门，7 个月 8000 万美元年化）那套频道+多 Agent 部门搬进桌面，本机免费协作最多 3 人。底层协议：Mira 绑定走 claude auth login 隔离目录、额度查 CLI get_usage、直接拉原版 claude 二进制（仅自定义端点/Mira 额度时改 BASE_URL）；Orca 终端模式 node-pty 跑原版 CLI 但默认轮询 OAuth 用量+reset_rate_limits；T3 Code SDK 无头流式模式、非 macOS 读 .credentials.json 查用量（易被检测）。并发实测：16.18 秒一口气派出 24 个独立 Codex 会话，由“调研员”接单并行；“待你过目”收件箱兜底（高风险动作必须本人单独确认）。AFV（Agentic File Virtualization）：~/.mirasim/ 普通文件落盘（JSONL 事件日志 + Markdown 派生副本 + sessions turns.jsonl/record.json + chat/blobs/sha256 附件），nativeSessionId 可对上 Claude/Codex 原生日志；对比 T3 Code（statev2.sqlite 事件溯源）与 Orca（扫各家原生存储目录索引）。更多玩法：Bot、多设备空间组网、移动端。

<!-- more -->

梦中情 ADE 到底是哪个？

最近把市面上的 Agent 工作台翻了一遍。Orca 很好用，但太 Geek，时间花在学习工具的奇技淫巧上；T3 Code 上手快，但我心里一直犯嘀咕，总担心走它的调用方式容易触发封号。

绕了一圈，我最后停在了 Mira 上，主流顶尖 Agent 基本都支持，开箱即用，正好踩中了我对梦中情 ADE 的全部想象：

1. 有 VibeIsland 那种刘海屏提醒
2. 有 Orca 的多会话 ADE 底子
3. 有 Grokbot 的 bot 交互
4. 有 ChatGPT 桌面端的干净和定时任务
5. 还自带 Slack 一样的团队频道协作

同时，跑起来很成熟、够流畅，免费版对我来说就够用，支持的部分 Agent 如下👇

![](../images/wquguru-mira-vs-orca-t3-ade/002.jpg)

前两天拆解了一下 heyyyy 这家公司——3 个人靠 10 个 Slack 频道加 AI Agent 部门，7 个月做到年底预测 8,000 万美元年化收入，创始人今年夏天在家陪娃，公司收入还涨了 25%。这套玩法非常顶级，但普通人自己拿 Slack 拼一套多 Agent 部门门槛太高，有没有桌面端开箱就能跑的工具？

Mira 刚好把 heyyyy 验证过的那套形态，做成了一个装在自己电脑上的桌面工作台。我在这台 Mac 上用 Mira 做了几轮核查：拆解对比 Mira/Orca/T3 Code 的凭证路径与底层协议，16 秒一口气派出 24 个 AI 会话压测并发，再翻开它的 AFV 纯文件落盘目录。下面直接对照 heyyyy 的方法，分五节把整套体系讲明白。

[video](https://video.twimg.com/amplify_video/2130175712137207808/vid/avc1/1584x1080/Tp4_fbZs8gh315Ie.mp4?tag=29)

推荐阅读方式

- 正在纠结 ADE 选型（Orca / T3 Code / Mira）：按顺序读 01、02 节，先看清代际差别，再对照三家真实的凭证路径和底层协议
- 想看同时开几十个 AI 怎么管得住：直接跳到 03 节，看 16.18 秒派出 24 路会话的实测快照，以及待你过目怎么让你不用当传话筒
- 最在意数据安全和本机掌控：重点看 04 节，带你翻开 ~/.mirasim/ 硬盘目录，对比三家到底怎么存你的聊天和上下文
- 想照着 heyyyy 直接动手搭一套：翻到 05 节，带走明天就能落地的三步配置法，顺手避开我这轮还没验成的四个边界

## 01. 从 ADE 到增强版 ADE：为什么 Orca 和 T3 Code 还停在上一代

真正拉开代差的，是人和 AI 配合的最小单位变了。

回头看 heyyyy 的 Slack 就一目了然。那 3 个人把增长、客服、质检、监控甚至“造新 Agent”全拆进了 10 个常驻频道，每个频道带着独立记忆全天候干活。硅谷投资人 Leopold Aschenbrenner 在基金长信里把这叫做从“虚拟实习生”跨到“虚拟部门”——以前是一个人守着一个对话框同步喂输入，现在是一群 Agent 分岗位常驻频道，人站在流水线外面定方向、做拍板。

基于这个角度去分析市面上的工具，三截演进非常清楚：

- 第一代 IDE（VS Code / Cursor）：围绕文件树和代码补全做出来的，人依然是主驾驶，AI 坐在副驾打下手。哪怕加上了并行 Agent，整个交互骨架还是为写单仓代码服务的
- 第二代 ADE（Orca / T3 Code）：单人本地多开工作台。窗口一开多，人脑处理不过来满屏滚动的终端输出；纯本地壳没有统一的模型聚合，好几张月卡自己养；活也主要停留在写代码，接不上团队频道和日常业务流
- 第三代协作工作台（Mira）：向下把 ADE 该有的多会话和本机工作区底子全接住了，向上直接把 heyyyy 那套“按岗位建频道 + 团队同频道派活”搬进了桌面。本机免费协作空间支持最多 3 人，两位协作成员可以在同一个共享会话里轮流发指令

![](../images/wquguru-mira-vs-orca-t3-ade/003.jpg)

上面提到的刘海屏提醒、Grokbot 式的 bot 交互、ChatGPT 桌面端的干净与定时任务，是我这段时间用下来的直观感受。把这些原本散落在四五个应用里的体验合在一处，加上按频道组织的协作骨架，才让它跳出了纯写代码壳子的局限。

![](../images/wquguru-mira-vs-orca-t3-ade/004.png)

## 02. 底层协议拆解：决定账号稳定性

选 ADE 绕不开一个敏感问题：账号安全和稳定，一个大的背景是 Claude Code 严格限制第三方使用订阅，这里对比 Mira/Orca/T3 Code 各自使用 Claude Code 的方法：

- Mira：绑定原生账号时走 claude auth login 隔离目录，额度查询走 CLI 自己的 get_usage，进程直接拉起本机原版 claude 二进制；只有在切到自定义端点或使用 Mira 平台额度时，才会改 ANTHROPIC_BASE_URL 走它的路由层
- Orca：终端模式用 node-pty 跑原版 CLI，但用量轮询默认开启，进程会自己读取 OAuth 凭据去请求 api/oauth/usage，另外还带 reset_rate_limits
- T3 Code：对话由 SDK 拉起本地 CLI 跑无头流式模式，在非 macOS 环境下会读取.credentials.json 查用量并兑换重置。

整体来说，Orca 是最稳的，Mira 其次，T3 Code 则比较容易被检测到问题。

![](../images/wquguru-mira-vs-orca-t3-ade/005.jpg)

## 03. 超高并发：同时开几十个 AI 干活

很多朋友看完 heyyyy 最羡慕的一幕，是创始人整个夏天在家陪二胎，公司收入反而涨了 25%。那套做法能跑通，核心在于人绝不钻进十几个执行窗口里当传话筒——Agent 干完活、踩完坑，把结果和改进方案汇总递上来，创始人只负责审阅和拍板。

搬到个人桌面，多开十几个 AI 最容易翻车的也正是这一步。开出 20 个终端并不难，难的是 20 个窗口同时卡在权限确认、报错或者等回复时，你切窗口切到手软，最后效率反而不如开一个。

我直接拿这台 Mac 上的 Mira 跑了一次真实压测：

- 并发上限：设置里“同时运行的会话”实际生效值为不限
- 派发速度：一次真实多课题调研，16.18 秒内一口气派出 24 个独立 Codex 会话，全部由同一个“调研员”接单并行

![](../images/wquguru-mira-vs-orca-t3-ade/006.jpg)

[video](https://video.twimg.com/amplify_video/2130176135158013952/vid/avc1/1920x1200/lEbGU5Lwu8puZ6wh.mp4?tag=29)

24 条线同时在跑，我没有挨个点进窗口盯着看，全靠“待你过目”这个收件箱兜底。

![](../images/wquguru-mira-vs-orca-t3-ade/007.jpg)

所有助手跑出来的问询、完工回报和异常，都会自动聚到“待你过目”这一处。不用满屏找哪个终端亮红灯了，直接在收件箱里原地批复，常规事项勾选执行推荐动作，看完批量归档或者标已读。比较克制的一点是，高风险动作会被自动挡在推荐批量之外，必须本人单独确认；不重要的知会消息，后台也能按个人设置自动收掉。

这套用法跟 heyyyy 那个“人只审提案”非常类似，底层放开不限并发，上层用审批收件箱把 24 路信息流压成一个清单，你才算真正从一线传话筒退出来，只干拍板这一件事。

## 04. AFV 底层实现：记忆层和映射

Mira 针对聊天记录、任务上下文和产物给出的解法叫 AFV（Agentic File Virtualization，智能体文件虚拟化）。所有内容都存储在 ~/.mirasim/ 中，聊天事件、会话回合、附件全都是普通文件，直接落在硬盘上：

- 聊天记录：~/.mirasim/chat/rooms/ 下的 log 目录存 JSONL 原始事件日志，md 目录存派生的 Markdown 阅读副本
- 会话和派生任务：每个会话的回合落在 ~/.mirasim/sessions/ 对应助手目录下的 turns.jsonl 和 record.json 里，靠会话键和 taskId 串回频道里的那次派生任务。更有意思的是，record.json 里的 nativeSessionId 能直接对上 ~/.claude/projects/ 和 ~/.codex/sessions/ 里的原生 JSONL（Mira 自己那份是整理过的回合记录，跟原版日志内容对得上，并非逐字节拷贝）
- 附件和备份：聊天附件连同元数据落在 chat/blobs/sha256/，备份放在 chat-backups/，全是随时能打开、能 grep、能打包带走的普通文件

![](../images/wquguru-mira-vs-orca-t3-ade/008.jpg)

把之前翻过源码的 T3 Code 和 Orca 拉过来对比一下，三家存上下文的方案差别也特别大：

- T3 Code：把自有状态写进 ~/.t3/userdata/statev2.sqlite 这张事件溯源数据库里，跨模型切换时把历史记录转写进新模型的 prompt，默认预算 16,000 token
- Orca：自己不存对话正文，直接扫描各家原生的存储目录做索引，自有状态放进 profile-state.db 和 orchestration.db
- Mira：把频道聊天、派工回执、会话回合、附件全都写成 JSONL 和 Markdown 普通文件留在宿主硬盘里，用编辑器打开就能看，用 rg 一秒就能搜，别的 Agent 拿到路径也能直接读

## 05. Mira 更多玩法：Bot、多设备、移动端

Bot

看完上面的拆解，如果你也想把 heyyyy 那套 3 人多 Agent 部门搬到自己电脑上，不用折腾一堆 Slack 机器人和服务器脚本，直接照着这三步用 Mira 免费版就能起手：

![](../images/wquguru-mira-vs-orca-t3-ade/009.png)

多设备

Mira 上每一个设备都是一个“空间”，不同空间也可以组网一起使用（意味着机器 A 上面的 Agent，可以去跑机器 B 的代码），同时还提供云端空间：

![](../images/wquguru-mira-vs-orca-t3-ade/010.jpg)

移动端

移动端用起来也非常方便，登陆自己的账号，就能无痛运行电脑上的各种 Agent：

![](../images/wquguru-mira-vs-orca-t3-ade/011.jpg)

参考资料：

1. Mira 官网：[https://mira.pro/](https://mira.pro/r/wquguru)
2. Mira 帮助文档：[https://mira.pro/docs/quickstart](https://mira.pro/docs/quickstart)

## 相关页面

- [[sources/wquguru-orca-linux-t3-windows-mira-mac]]
- [[sources/chasen-liao-mira-0-to-1-tutorial]]
- [[sources/servasyy-orca-9-agent-team]]
- [[sources/ai-jacksaku-orca-10-tips]]
