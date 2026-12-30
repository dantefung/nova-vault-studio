---
title: "深入理解 Claude Projects：告别多 session 对话时代"
author: "我喜欢秋天 (@FishWoWaterA)"
date: "2026-12-29"
source: "X (Twitter)"
url: "https://x.com/FishWoWaterA/status/2137872191605928103"
tags: ["ai", "agent", "claude", "harness", "多agent", "产品设计"]
---

# 深入理解 Claude Projects：告别多 session 对话时代

> **作者**：我喜欢秋天 (@FishWoWaterA)  
> **原文链接**：https://x.com/FishWoWaterA/status/2137872191605928103  
> **文章链接**：https://x.com/i/article/2137738396802138112  
> **发布日期**：2026-12-29  
> **摘要**：同时开过几个 coding agent 的人，大多熟悉这样的场景：侧边栏里排着一列 session，有的在修 bug，有的停在权限确认上，有的早已跑完，却没有人去看。哪个任务进展到哪一步，全靠人来记。Agent

---

同时开过几个 coding agent 的人，大多熟悉这样的场景：侧边栏里排着一列 session，有的在修 bug，有的停在权限确认上，有的早已跑完，却没有人去看。哪个任务进展到哪一步，全靠人来记。Agent 开得越多，花在调度上的时间也越多。对人的注意力是一个巨大的负担（如果你是 ADHD，当我没说哈哈哈）。

Claude Code 的创建者 Boris Cherny 在 [Hacker News](https://news.ycombinator.com/item?id=50492893) 上谈到新版 Claude Projects 时，也提到了这个问题：大家同时运行的 agent 越来越多，原有的体验已经跟不上了。换成新的方式后，他自己不用再频繁切换上下文，[注意力也用得更值](https://news.ycombinator.com/item?id=50493211)。我很有同感。Agent 可以越开越多，人的注意力却只有一份，以后只会越来越宝贵。毕竟人切换一次上下文是真的累，开销可能比线程切换还大。

我一直认为，从产品的第一性原理看，AI 产品最合适的形态和入口就是单个对话框。今年已经有不少产品在往这个方向靠（包括一众 Personal Agent，Mira, Codex Chat Tools）。现在 Claude Projects 也逐渐成熟。

![image](https://pbs.twimg.com/media/HarFqcwbUAAdU8E.png)

新版 Claude Projects 里：以后不必每次都新开对话。协调者会把工作拆成多个 thread，跟踪进展，只在有重要事项时提醒用户。当然目前也还有一些权限与额度的问题，后续会陆续谈到。

![image](https://pbs.twimg.com/media/HarFqvpa0AAKBI7.png)

图 1：执行任务的 session 仍然存在，调度的位置发生了变化。

这篇文章会从几种常见的多 agent 架构讲起，再看 Claude Projects 从 9 月到 12 月做了哪些改进，以及其中值得参考的设计。

---

# 1. 产品的第一性原理: 单对话框

## 1.1 为什么会有多 session 

我看一个 AI 产品，会先看它能不能让人少操心。该开哪个窗口，背景要不要再讲一遍，这类问题最好不用用户去想。

多 session 和多 agent 没有做到这一点，但它们的出现很好理解，都是模型能力还不够时的工程办法。模型的上下文有限，不相关的任务放进同一个窗口会互相干扰，于是只好拆开，顺便还能并行。这个办法很有效，也有不少熟练用户喜欢自己管理 session，因为模型和额度都在自己手里。

麻烦的是，剩下的事情都要人来做。同一段背景要复制到几个窗口，进度要自己记，隔一会儿还得去看看哪个停住了。这些事并不难，但很分散精力。如果系统能把上下文管理好，用户就不必操这份心。

## 1.2 Personal Agent

今年发布的 personal agent 大多向单一主入口靠拢。Google 将 [Gemini agent](https://gemini.google/overview/agent/) 描述为一个持续的对话。Anthropic 的 [Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet) 设有一条主对话，并允许用户另开频道。[OpenAI dots](https://openai.com/index/introducing-dots/) 支持用户在 ChatGPT、Slack 或 Teams 中访问同一个 agent，上下文随之延续。

这几款产品用起来都像给同事发消息：交代任务，agent 在后台执行，有了结果再来通知。这种方式几乎没有学习成本，会发消息就会用。

比较难的是判断任务有没有做好。邮件的措辞是否得体，行程的安排是否合适，往往没有客观标准。Agent 说做完了，用户还是得自己再看一遍。

## 1.3 二者之间: Claude Projects 

写代码的情况不太一样。测试通过不等于代码写得好，PR 也仍要人来审，但至少有一道机器能先做的检验。对 coding agent 来说，更需要改进的是入口。

所以我把 Claude Projects 看作两者之间的产品：它用了 personal agent 的入口，接上了 coding agent 的交付。

![image](https://pbs.twimg.com/media/HarFrIqacAApGt4.png)

图 2：Projects 结合了 personal agent 的入口和 coding agent 的交付。

两者的另一个区别是范围。Projects 的云端 thread 同样能用 claude.ai 的连接器，也能添加 Google Drive 文件夹，不过重点不在这里。Personal agent 以用户个人为中心，日历、邮箱和账单都在它的范围内。Projects 只围绕一个目标，以及与之相关的仓库、文件和 PR。我比较喜欢这种聚焦的做法，范围小一些，更容易把一件事做完整。

有测试和 PR 作检验，把一批任务放到后台也会放心一些。所以这种单一入口的用法，很可能会先在编程领域普及。

---

# 2. multi-agent 架构辨析

Subagent、agent teams、supervisor、coordinator，这些概念放在一起很容易混淆。我整理的时候，主要对照了四个问题：用户在和谁对话，干活的 agent 能存在多久，结果怎么回来，由谁决定要不要通知用户。

![image](https://pbs.twimg.com/media/HarFrpca8AASXNE.png)

图 3：红色为用户的接入点，灰色为执行任务的 agent。

## 2.1 常见的四种做法

1. 手动管理多个 session。 每个 session 都是独立的对话，信息由用户在中间传递。Claude Code 后来加入了 [agent view](https://code.claude.com/docs/en/agent-view)，可以集中查看后台 session，并在需要输入时通知用户，不过任务仍要由用户来分配。

1. Subagent。 [Subagent](https://code.claude.com/docs/en/sub-agents) 在单个 session 内部运行，有独立的上下文，完成后把摘要返回主对话，适合查资料、检索代码这类中间输出很多的任务。结果提交之后它就结束了，不会继续等待几小时后才返回的 CI 结果。

1. Agent teams。 [Agent teams](https://code.claude.com/docs/en/agent-teams) 由一个 lead 带领若干成员，每个成员都是完整的 session，可以互相发消息，并共用一份任务列表。这项功能目前是实验性质，默认关闭，更适合一次性的协作。

1. Supervisor 与 handoffs。 这是 [LangChain 文档](https://docs.langchain.com/oss/python/langchain/multi-agent)中的两种常见模式。Supervisor 由一个主 agent 负责调度，子 agent 不直接面对用户。Handoffs 则会转移对话的控制权，由接手的 agent 与用户沟通。

从结构上看，Projects 与 supervisor 最接近。Cherny 在回答协调者与直接使用 subagent [有何区别](https://news.ycombinator.com/item?id=50493146)时，也表示两者大体相似，差异主要在提示词、推理强度、工具和权限转发等方面。

## 2.2 Claude Projects 多做了什么

在这个结构之上，Projects 还多做了四件事：

1. 长期存在的 thread。 每个 thread 都是完整的 session，数日之后仍可继续，用户也可以随时进入并直接下达指令。

1. 项目级共享记忆。 新的 thread 启动时可以读取此前的决定，无须从头说明背景。

1. 外部事件唤醒。 CI 失败或出现新的 review 意见后，相应的 thread 会恢复运行并加以处理。

1. 明确的汇报规则。 哪些事项需要告知用户，哪些事项可以暂不汇报，由协调者判断。

我自己最感兴趣的是第四项。什么时候该通知用户、什么时候先不说，做起来并不容易，第 5 节会详细介绍。

## 2.3 Codex 当然也在打通对话

Codex 目前没有内置的协调者，但它的对话之间已经可以互相联系。

OpenAI 的维护者今年 8 月在 GitHub 上[确认](https://github.com/openai/codex/issues/14923)，读取、分叉其他 thread 以及跨 thread 发消息的功能已经上线，11 月又补充说桌面版和 CLI 都已具备。具体到使用上，有三点值得了解：

1. 对话里可以新建对话。 桌面版自带一组 thread 工具，模型可以在当前对话中调用 create_thread 新建一个，也可以用 send_message_to_thread 给已有的对话发消息。这两个操作默认都要先征得用户同意。

1. 命令行也能传话。 CLI 提供了 codex queue 命令，可以把一条消息排进另一个 session。

1. 回复要自己去取。 据[社区讨论](https://github.com/openai/codex/discussions/69040)，发消息的一方需要等待或主动读取对方的 thread，才能看到结果。

这里的术语容易造成误会，因为两家都用 thread 和 session，指的却不是同一层东西：

- 在 Codex 里，thread 就是用户与 agent 的一段对话，由一轮一轮的 turn 组成（见 [Codex 文档](https://learn.chatgpt.com/docs/app-server)）。界面上看到的一个对话，就是一个 thread。CLI 习惯称它为 session，codex queue 的 --thread 参数填的就是 session 的 ID 或名称。

- 在 Claude Code 里，独立的对话叫 session。Thread 是 Projects 引入的概念，指项目中的一个工作单元，背后仍是一个完整的 session，做完要向协调者汇报。

所以 Codex 的 thread，更接近 Claude Code 的 session，与 Projects 的 thread 只是同名。

![image](https://pbs.twimg.com/media/HarFsJ7aoAA0-ta.png)

图 4：Codex 的对话彼此平级，Projects 的 thread 归协调者管理。

差别由此产生。Codex 的对话是平级的，谁都可以联系谁，也可以[指定其中一个来管理其他对话](https://newsletter.100xengineering.com/p/the-most-underrated-new-codex-feature)，但这个角色要由用户来安排。Projects 则默认配好了协调者，连同汇报规则和项目记忆一起交给用户。Codex 的方式更灵活，适合喜欢自己搭工作流的开发者。如果只是想少操心一点，Projects 会更省事。

---

# 3. 旧版 Claude Projects：文件夹为中心

## 3.1 结构与作用

在 2026 年 9 月改版之前，Claude Projects 采用的是另一种设计，官方现称之为 classic project。

一个旧版项目包含说明、文件和一组对话，并拥有独立的项目记忆。用户在项目中新建对话时，Claude 已经具备相关背景。在付费版本中，资料超出上下文容量后，系统会转为检索模式，官方称容量[最多可扩大至 10 倍](https://support.claude.com/en/articles/9517075-what-are-projects)。

![image](https://pbs.twimg.com/media/HarFsjhaMAAv4E4.png)

图 5：背景资料由各对话共享，任务仍由用户分配。

这一设计解决了重复说明背景的问题，不过哪件事交给哪个对话，前一个对话的结论怎么带到下一个，仍要用户自己安排。用户没有发消息时，它也不会主动推进工作。

## 3.2 旧版仍有适用场景

旧版也有它方便的地方。Free 用户最多可以创建 5 个项目，Team 和 Enterprise 用户还可以与同事共享。如果只是围绕一批固定资料反复提问，旧版已经足够，不需要协调者参与。

付费个人用户的情况有所不同。官方表示，已开始将部分 Pro、Max 和 Ultra 用户的旧项目迁移至新版，近期使用过的项目会先行邮件通知。10 月，有用户在 GitHub 上[提交 issue](https://github.com/anthropics/claude-code/issues/101369)，反映其项目被升级且找不到退出选项，随后有多名用户跟进回复。这种不满很好理解。新旧两版的用法差别很大，如果能让用户自己选择是否迁移，会更稳妥。

---

# 4. 2026.9 从文件夹到对话

## 4.1 主要变化

2026 年 9 月 17 日，Anthropic [公布了新版 Projects](https://claude.com/blog/projects-redesigned)，公告标题即为“从文件夹到对话”。

![image](https://pbs.twimg.com/media/HarFs-CbEAA9Taq.png)

图 6：与图 5 相比，结构中增加了协调者，用户只需面对一个主要入口。

与文件夹式设计相比，变化主要体现在以下五个方面：

- 任务启动：旧版由用户新建对话，新版由协调者决定新建 thread 或交由已有的 thread 处理。

- 进度跟踪：旧版依靠用户自行记录，新版提供 Overview 面板，按状态列出全部 thread，形式类似收件箱。

- 离开后的运行：旧版在用户离开后停止推进，新版的云端 thread 会继续运行，关闭电脑也不受影响。

- 结果存放：旧版的结果分散在各个对话中，新版将产出的文件集中存放。

- 项目共享：旧版在 Team 和 Enterprise 中支持共享，新版项目仅属于创建者本人。这一项有所退步。

## 4.2 三个组成部分的分工

协调者负责理解用户的要求、分派任务并汇总结果。根据[官方文档](https://code.claude.com/docs/en/claude-projects)，它能够看到 thread 的汇报，但无法看到每一步操作。[Anuj Magazine 对文档的梳理](https://anujmagazine.com/blog/claude-projects-technical-deep-dive/)还指出，协调者并不携带全部历史，其工作依据是最近的消息、最近的 thread 和项目记忆。

Thread 负责执行任务，默认在云端运行，也可以指定在自己的电脑上运行（见 5.2）。每个云端 thread 都是一个完整的 Claude Code session，拥有独立的上下文、仓库副本和分支。两个 thread 若修改同一段代码，结果会表现为常规的合并冲突。

项目记忆连接前两者。它由一组文件构成，以 MEMORY.md 为索引。云端 thread 启动时首先读取索引，再根据需要打开具体文件。

我觉得这样分工比较合理。执行细节留在 thread 内部，协调者的上下文不会很快耗尽，才有可能长期跟进一个项目。不过它看到的主要是汇报，遇到重要的改动，最好还是进到 thread 里看一看。

## 4.3 发布初期的问题

9 月版本已经可用，但有四个问题还要用户自己处理。

1. 进展仍需人工查看。 Claude 在发布时已经可以主动检查进展，但还不够及时。据 [AlphaSignal 报道](https://alphasignal.ai/news/anthropic-upgrades-claude-code-projects-to-run-parallel-ai-workers-hands-free)，在 11 月更新之前，开发者需要自行查看 thread 列表，以确认哪些任务正在等待输入。

1. 不能使用本机环境。 需要连接本地数据库或访问公司内网服务的任务，当时无法完成。

1. 额度消耗较快。 每个 thread 都是完整的 session，并行运行时用量会相应叠加。

1. 并发数量缺乏硬性限制。 用户可以要求协调者最多同时运行两个 thread，但这只是偏好设置，不是硬性上限。

四个问题里，对日常使用影响最大的应该是第一个。如果仍要隔一会儿去看一眼列表，那和自己管理一排 session 的区别就不大了。

---

# 5. 三个月的迭代: Proactive的进展

## 5.1 主要更新

![image](https://pbs.twimg.com/media/HarFtbnboAAocNl.jpg)

图 7：各次更新及其对应解决的问题。

- 11 月 13 日：协调者开始更主动地汇报进展。同时新增[提醒功能](https://x.com/ClaudeDevs/status/2121375312965751211)以及 [/btw 和 /fork 命令](https://x.com/ClaudeDevs/status/2121375311183163778)，前者用于另开 thread 讨论旁支问题，后者用于从当前 thread 分出新的方向。单个 thread 可以通过只读链接分享。

- 11 月 30 日：[向 Team 和 Enterprise 开放](https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise)，仍处于 beta 阶段。

- 12 月 14 日：已有的对话可以移入项目，成为其中的一个 thread（据 [Anuj Magazine](https://anujmagazine.com/blog/claude-projects-technical-deep-dive/)）。

- 12 月 22 日：[项目之间可以互相发送消息](https://claude.com/changelog/projects-can-message-each-other)，首次发送需经用户同意。

## 5.2 让任务在自己的电脑上执行

Thread 默认在云端运行，合上笔记本也不会中断。不过有些任务离不开自己的电脑，比如连接本地数据库、使用设备模拟器，或者访问 VPN 后面的接口。后来的更新补上了这一点：在项目对话里告诉协调者“这个任务在我的电脑上跑”，它就会通过 [Remote Control](https://code.claude.com/docs/en/remote-control) 在那台电脑上启动一个 thread。

以 MacBook 为例，使用步骤并不复杂：

1. 连接电脑。 在 Claude 桌面版中打开 Remote Control，并添加允许使用的文件夹，或者在对应目录下运行 claude remote-control。

1. 指定任务。 在项目对话的 + 菜单中选择 Work locally，或者直接在消息里说明。

1. 确认文件夹。 第一次使用某个文件夹时，Claude 会先请求授权。

这样启动的 thread 可以使用那台电脑上的文件、工具和 MCP server，结果仍然汇报给协调者。如果有多台电脑，可以分别连接，再按任务选择在哪一台上执行，比如在 MacBook 上改代码，在另一台机器上跑测试。我觉得这个能力很实用，在手机上发一条消息，就可以让家里或公司的电脑开始工作。

使用时有两点需要留意。电脑要保持唤醒并开启 Remote Control，休眠后 thread 会暂停。另外，本地 thread 启动时会读取项目说明，但[不会加载项目记忆](https://code.claude.com/docs/en/claude-projects)，重要的背景最好在任务里再交代一遍。

## 5.3 干活不停，但言语要有度，打扰有分寸

现在同时运行十个 agent 并不难，但如果它们都来找你确认，一个人很难处理得过来。所以协调者需要解决两个问题：没有要紧的事时能不能保持安静，以及哪些事值得通知。

社区里已经有几位开发者拆解过 Projects 的内部机制，下面结合他们的分析来介绍。

[Akshay Chugh](https://akshaychugh.xyz/writings/png/claude-projects-hearthbot) 和 [Aaddrick Williams](https://aaddrick.com/blog/claude-code-projects-beta-under-the-hood) 的分析均提到，在 Projects 中，模型直接输出的文字不会送达用户。若要向用户发送消息，模型必须调用专门的工具。若本轮没有需要说明的内容，模型也须调用名为 no_reply_needed 的工具来结束。

我觉得这个设计很巧妙。普通对话中，模型每一轮都会作出回应，很难保持沉默。把发言变成工具调用之后，说与不说就成了一个需要明确作出的选择，harness（模型外围负责调度与控制的程序）也有了介入的位置。

至于哪些事值得通知，[Ludamn 的拆解](https://x.com/ludamn513/status/2137524128374784121)写得最为详细。

![image](https://pbs.twimg.com/media/HarFt71aUAAkBgE.png)

图 8：大部分消息不会送达用户。整理自 Ludamn 的拆解。

按照他的整理，thread 每发出一条消息都会唤醒协调者，但在多数情况下，协调者阅读后不会通知用户。需要通知的情形只有三种：

1. 需要用户决定。 缺少用户的决定，工作无法继续。

1. 任务已经完成。 用户所要求的结果已经产生。

1. 任务失败。 协调者尝试恢复，但未能成功。

第一种情形还附有前提。Thread 停下等待输入后，协调者应首先设法使其继续，确实无法解决时才联系用户。

通知的时机同样受到约束。用户正在对话时，协调者不会插入消息。多项任务接连完成时，相关消息会合并为一条。用户离开超过 30 分钟后，消息会暂时保留，待其返回或时机合适时再统一发送。协调者选择暂缓后，系统会在稍后将其重新唤醒，以避免消息被无限期搁置。

这套规则很值得参考。平时我们做通知功能，往往是有事件就推送，很少再判断一下用户此刻是否需要知道。如果你也在做 agent 产品，可以从这几条规则开始尝试。

## 5.4 支撑后台协作的三项机制

分派任务时保留用户原话。 根据 Aaddrick 的分析，thread 收到的起始消息由服务端从原会话复制而来，并附有作者和消息编号。Ludamn 则观察到，协调者分派任务时会引用用户原话，thread 也可以回溯查询。这样可以减少转述带来的偏差。

PR 提交后持续跟进。 Thread 创建 PR 后会继续关注其状态，在 CI 失败时推送修复，在收到 review 意见时进行处理。等待期间，thread 无须持续运行，出现新事件时才会恢复。

写入记忆时核对版本。 多个 thread 可能同时修改同一份记忆。据 Ludamn 整理，每次写入都须附上此前读取的版本号。版本不一致时，写入会被拒绝，由模型读取新内容并完成合并后再次提交。

![image](https://pbs.twimg.com/media/HarFubXbkAAqOdm.png)

图 9：系统负责发现冲突，模型负责合并内容。整理自 Ludamn 的拆解。

熟悉后端开发的读者可以看出，这正是乐观锁。发现冲突用的是后端常见的成熟做法，只有合并内容这一步交给模型，实现起来简单，也比较可靠。

## 5.5 尚未解决的问题

额度消耗仍是最现实的问题。 Cherny 表示，在内部测试中，协调者带来的额外 token [不到 10%](https://news.ycombinator.com/item?id=50493125)。另有一位日文作者在自己的 Max 账号上进行了一次测试，在两个小任务中，[协调者占总用量的 56%](https://note.com/yuu17343294600/n/n7d74074e4b98?hl=en)。前者是与直接使用 session 相比多出的部分，后者是协调者在总量中的占比，而且任务规模很小。任务越零碎，协调开销所占的比重就越高，所以小任务不太适合交给它。

授权仍需用户逐一处理。 Thread 停在权限确认环节后，在协调者对话中表示同意并不生效，用户必须进入相应的 thread 进行批准。这样做更安全，不过每次都要找到对应的 thread 再点同意，用起来确实有些麻烦。

协调者与代码之间存在距离。 有用户在 [GitHub 反馈](https://github.com/anthropics/claude-code/issues/116651)中批评协调者更像信息的传递者，未能发挥架构师的作用，原因是它自身既不能读取仓库，也不能运行代码。

项目整体尚不支持共享。 目前可以分享的只有单个 thread 的只读链接。旧版在团队协作上反而更方便。实际项目大多是几个人一起做，希望后续能尽快支持。

---

# 6. 展望

## 6.1 Codex 是否会跟进

2.3 已经提到，Codex 的对话可以互相发消息，也可以新建对话，搭建协调者需要的基础功能大多已经具备。不过，任务由谁分派、什么时候向用户汇报、项目背景存放在哪里，目前还需要用户自己安排。

按照这个方向走下去，以后很可能也会有一个 Codex Projects。两家都在让对话之间的协作变得更自动，这也是我在开头说趋势真的来了的原因。

## 6.2 Harness 会不会越来越简单

![image](https://pbs.twimg.com/media/HarFu26bsAAx-tk.png)

图 10：随着模型变强，任务拆分会简化，隔离、授权和通知仍会保留。

我觉得有一部分会越来越简单。

任务怎么拆，开几个 thread，信息怎么转述，这些设计主要是在弥补模型能力的不足。模型越强，上下文越够用，需要写死的规则就越少。也许以后用户不需要了解协调者和 thread 的区别，只要在一个对话框里把需求说清楚就可以了。

另一部分受模型能力的影响较小。即使模型更强，并发修改代码仍需要隔离，不可逆的操作仍需要人来确认，CI 也仍然需要时间运行。通知也是如此，一个人每天能认真处理的消息就那么多。

如果现在要自己搭一套多 agent 工作流，我会先做好隔离、授权和通知，任务拆分的提示词先写到够用就行，等模型更新后再调整。

## 6.3 结语

Claude Projects 仍是 beta，问题不少，额度也不便宜

我自己还是很期待这种用法的。现在的协调者不够稳定，重要的任务仍然需要多检查几遍，但能少切换几个窗口、少重复几遍背景，对日常开发已经很有帮助。如果你手上正好有几件可以并行的事，不妨先拿一个小项目试一试。

如果你已经在用新版 Projects，也欢迎在评论区聊聊你的使用感受，比如协调者有没有派错过任务，你是怎么处理的。

---

# 参考资料

官方

- Anthropic：[Projects redesigned: from folder to conversation](https://claude.com/blog/projects-redesigned)

- Claude Code 文档：[Projects](https://code.claude.com/docs/en/claude-projects)、[Subagents](https://code.claude.com/docs/en/sub-agents)、[Agent teams](https://code.claude.com/docs/en/agent-teams)、[Agent view](https://code.claude.com/docs/en/agent-view)、[Remote Control](https://code.claude.com/docs/en/remote-control)

- Claude：[Team 与 Enterprise beta](https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise)、[项目间互发消息](https://claude.com/changelog/projects-can-message-each-other)、[What are projects?](https://support.claude.com/en/articles/9517075-what-are-projects)、[Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet)

- Codex 文档：[App Server](https://learn.chatgpt.com/docs/app-server)

- 其他产品：[OpenAI dots](https://openai.com/index/introducing-dots/)、[Gemini agent](https://gemini.google/overview/agent/)、[LangChain multi-agent](https://docs.langchain.com/oss/python/langchain/multi-agent)

拆解与分析

- Ludamn：[Claude Project: Harness 设计的巅峰](https://x.com/ludamn513/status/2137524128374784121)

- Anuj Magazine：[Claude Projects Just Changed](https://anujmagazine.com/blog/claude-projects-technical-deep-dive/)

- Aaddrick Williams：[How Claude Code's Projects Beta Works Under the Hood](https://aaddrick.com/blog/claude-code-projects-beta-under-the-hood)

- Akshay Chugh：[Claude Projects decoded](https://akshaychugh.xyz/writings/png/claude-projects-hearthbot)

- AlphaSignal：[Projects 11 月更新](https://alphasignal.ai/news/anthropic-upgrades-claude-code-projects-to-run-parallel-ai-workers-hands-free)

用户反馈与讨论

- Hacker News：[Claude Code Projects 讨论](https://news.ycombinator.com/item?id=50492141)

- GitHub：[协调者与 thread 的反馈 #116651](https://github.com/anthropics/claude-code/issues/116651)、[旧项目被升级 #101369](https://github.com/anthropics/claude-code/issues/101369)、[Codex 跨 thread 编排 #14923](https://github.com/openai/codex/issues/14923)、[Codex session 之间如何通信 #69040](https://github.com/openai/codex/discussions/69040)

- ゆう：[Claude Code Projects 试用记录](https://note.com/yuu17343294600/n/n7d74074e4b98?hl=en)
