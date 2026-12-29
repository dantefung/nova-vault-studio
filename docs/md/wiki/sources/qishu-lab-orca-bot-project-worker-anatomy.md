---
title: "柒叔：Orca 源码解剖 —— 给 Bot 绑定 Project 后到底改变了什么（Worker 体系 + 8 条实战规矩）"
date: "2026-12-28"
source: "X/Twitter"
author: "柒叔 (@qishu_lab)"
url: "https://x.com/qishu_lab/status/2137536205415956894"
coverImage: "../images/qishu-lab-orca-bot-project-worker-anatomy/001.jpg"
---

# 柒叔：Orca 源码解剖 —— 给 Bot 绑定 Project 后到底改变了什么（Worker 体系 + 8 条实战规矩）

> 方法帖（源码解剖）。给几个长期运行的 Bot 绑上 Project，第一件事找它的工作目录——结果没搬家，bot.json 的 folderWorkspaceId 纹丝不动，聊天窗口还开在 bot home 那个本地文件夹里。翻 src/main/bots 才搞明白：给 Bot 绑 Project 根本不会改 cwd，只是往它身上硬叠 5 层上下文。顺带摸清 Orca 里子 Agent 的真实面目：不是 Provider 原生 subagent，而是一套由协调者 Bot 通过 orca orchestration worker-start 派出去、自带独立结构化 Chat 的 Worker 体系。拆绑定前后真实差异、Worker 到底怎么跑，附 8 条踩坑总结出来的实战规矩。

<!-- more -->

前阵子我在 Orca 里给几个长期运行的 Bot 绑上了 Project。

绑完第一件事就是去找它的工作目录——结果它压根没搬家。

bot.json 里的 folderWorkspaceId 纹丝不动，聊天窗口还是开在 bot home 那个本地文件夹里。把 src/main/bots 翻了个底朝天我才搞明白：给 Bot 绑 Project，压根不会改它的 cwd，只是往它身上硬叠了 5 层上下文。

顺着这条线往下挖，我还顺便摸清了 Orca 里子 Agent 的真实面目：它根本不是我以为的 Provider 原生 subagent，而是一套由协调者 Bot 通过 orca orchestration worker-start 派出去、自带独立结构化 Chat 的 Worker 体系。

这篇直接拆源码，聊聊绑定前后的真实差异、Worker 到底怎么跑的，最后附 8 条我自己踩坑总结出来的实战规矩。

## 1. cwd 永远是 bot home，Project 只是“外挂上下文”

看 BotSchema 的定义就死心了：folderWorkspaceId 是必填，projectId 是可选。建会话时选择器永远返回 bot 自己的 home 目录——不管绑不绑 Project，Bot 永远住在自己家里。

![](../images/qishu-lab-orca-bot-project-worker-anatomy/002.png)

绑完之后真正多出来的，是 buildBotBoundProjectInstructions() 往系统提示词末尾塞的一段话：

## Bound Project

You are bound to the Orca project `<name>`. Use this project as your default repository context when answering questions or starting workers.

下面跟着项目成员仓库列表，以及仓库里的 AGENTS.md（拼进 `<project-instructions>` 标签）。这里防注入做得挺死：只收相对路径、拒 symlink、校验 realpath 防止越界、体积卡死 32 KB。

但注意，这仅仅是口头告知。 代码层并没有把 Project 锁成默认仓库。我绑完项目后踩的第一个坑，就是让 Bot 直接起 Worker，结果当场报错：

A worker started from a folder workspace needs --repo to create a worktree.

## 2. 绑定后真正叠上来的 5 层东西

顺着 bot-structured-session-wiring.ts 摸下去，绑定 Project 后实际注入会话的只有这 5 层：

![](../images/qishu-lab-orca-bot-project-worker-anatomy/003.jpg)

- Instructions：就是上面那段 ## Bound Project 声明加仓库 AGENTS.md。
- Skills：把项目关联的所有仓库 Skills 合并去重，减去 disabledSkills，统一软链进 bot-linked-skills/`<botId>`（Claude 和 Codex 支持热加载）。好处是以后不用再给每个 Bot 手动挂技能了。
- Env：启动会话时，直接把 project.config.envVars 注入进程。
- Secrets（这里有个大坑）：界面上看着有 projectSecretGrants 授权开关，但顺着调用链扒到底，你会发现 resolveBotSessionEnv() 把 isOwnerTurn 硬编码成了 false，旁边注释写得很直白：“Never seals owner secrets into long-lived bot processes.” 也就是说，长驻 Bot 进程目前根本拿不到 Secrets，那个开关现在只有单测在跑。
- MCP：绑定后 MCP 的 workspaceKey 会切到项目第一个本地仓库的 ID，开启 hostMcpServers 就会继承它的 MCP 服务。

![](../images/qishu-lab-orca-bot-project-worker-anatomy/004.jpg)

示例里 Bot 绑定了 qishu-lab。

切换 Project 时的清理做得很干净：只要换项目，授权开关自动清零、立刻吊销旧仓库的 host MCP，运行中的对话会在下一轮带着新环境重启。

## 3. 子 Agent 真相：Bot 被写死成了“包工头”

看 bot-preamble.ts，Orca 在系统提示词里直接给 Bot 定了死规矩——它就是个协调者（Coordinator），不许自己下场写代码：

Delegate code work to workers: You are a coordinator: hand repo code work (bugs, file reads, builds/tests, scripts) to a worker unless SOUL.md says otherwise...

活儿切得很明白：

- 脏活累活全甩给 Worker：查 Bug、读仓库代码、跑测试、写脚本。
- Bot 自己只干轻活：回答问题、调 gh / linear / slack 查点轻量状态、改自己的笔记。
- 续命还是新开：同一个 Bug 的后续追问，用 orchestration send --to dispatch:`<id>` 唤醒原 Worker（哪怕它已经结束了也能拉起来）；只有全新任务或盲评，才允许 worker-start。

![](../images/qishu-lab-orca-bot-project-worker-anatomy/005.jpg)

这套 Worker 机制有几个很硬核的工程护栏：

1. 自带独立 Chat 会话：从 Bot 派出去的 Worker 都会打上 chat_lineage=1 标记，强制以结构化 Chat 启动（除非彻底起不来才退回终端）。你在界面上能直接点开每个 Worker 的对话记录，随时插话。
2. 套娃深度卡死 4 层：nestedWorkerMaxDepth 默认 4 层，而且只有桌面端能改，Worker 自己改不了，防止 AI 无限裂变套娃烧光额度。
3. 权限只降不升：子 Worker 永远拿不到比协调者 Bot 更高的权限。
4. 极其克制的静音机制：Bot 派出去的 Worker 干完活、或者在内部提问，全部静音不弹窗；只有触发权限审批（Permission Prompt）时才会响铃进 Needs you。“自己人干活别刷屏，真要动刀子了必须喊人”，这个设计非常懂开发者。

注：Claude 原生的后台 subagent 也会被统计进界面，但源码里特意排除了 Orca 自己的 Worker，不会重复计数；而 Look around / Tidy-up 只是只读后台巡检，不算子 Agent。

## 4. 界面地图：这些状态都藏在哪？

![](../images/qishu-lab-orca-bot-project-worker-anatomy/006.jpg)

- 输入框上方 Dock：把 Orchestration workers、Provider subagents 和后台命令分开计数（比如显示 1 worker · 2 subagents）。
- Subagent 抽屉：点开就能滑出 80% 高度的面板，直接看子 Agent 的实时命令输出，右上角能随时点 Stop 止损。
- 侧边栏 Chats 树：Bot 自动创建的 worktree 默认在侧栏隐藏（防刷屏），所有 Worker 统一折叠在发起它的那条主对话下面（最多展示 5 个运行中 + 2 个已完成）。
- Needs you 列表：所有卡在权限审批的 Worker 都会汇总到这里。

![Chat 底部展开的 Worker dock，列出 1 个 Worker](../images/qishu-lab-orca-bot-project-worker-anatomy/007.jpg)

![点开子 Agent 后的 Subagent sheet，显示任务记录和 Stop 按钮](../images/qishu-lab-orca-bot-project-worker-anatomy/008.jpg)

## 5. 我自己总结的 8 条实战规矩

结合源码和这段时间的真实踩坑，我给自己定了 8 条使用铁律：

![](../images/qishu-lab-orca-bot-project-worker-anatomy/009.jpg)

1. 只有长期盯项目的 Bot 才绑 Project，把它当全局配置中心（统一管环境变量、仓库和 AGENTS.md）。写日报、收邮件的个人助理 Bot 保持独立（Standalone）最干净。
2. 绑了 Project 也在 SOUL.md 里写死仓库名。既然 cwd 不会变，我直接在 ## How I work 第一行写死“默认仓库是 X，起 Worker 必须带 --repo X”，省得它每次报错。
3. 别指望用界面开关给 Bot 传密钥。既然 isOwnerTurn 被写死了 false，长驻进程只能读 envVars。敏感密钥要么走外部 Secret Manager，要么干脆别给。
4. 能用 send 续聊，绝不 worker-start 重开。盯着它的 turn note，同一个问题死磕原 Worker，保留上下文最省 Token（除非远端 server 彻底失联）。
5. 派活 Spec 只写业务，别教它怎么汇报。worker_done 三段式、进度通知这些协议系统底层已经写进 preamble 了，你的 Spec 只需要写清楚“目标是什么、怎么算验收通过、别碰哪些文件”。
6. 放心放后台跑，盯紧 Needs you 就行。静音规则帮你过滤了 90% 的噪音，只要 Needs you 没亮红灯，就说明没卡在权限上。
7. 别手贱调大套娃深度。4 层已经够用，真需要并发干活，让协调者一次多派几个平级 Worker，别搞深层嵌套。
8. 分清巡检和干活。Look around 只是只读看一眼，不占 Worker 名额，适合用来做日常巡检和整理记忆。

## 补记 · 派发失败会残留 Worker

实际用下来这套机制还有一些小问题的。例如：--worktree new-child 新建工作空间失败后，Bot 会改用已有的 runner 工作空间重派，但前面失败的尝试不会自动清理，仍留在会话里。如下图：

![实际遇到的情况：前两次 Setup failed 的 Worker 仍留在会话与“3 个运行中”的计数里，需要手动 Stop](../images/qishu-lab-orca-bot-project-worker-anatomy/010.jpg)

有一次 #119 调查任务就这么被连着派出了 3 个 Worker。前两次 Setup failed，第三次才跑起来；追问 Bot 才知道三个都是同一个任务，最后还得让它手动把两个失败的 dispatch 停掉。理想情况下，失败的尝试应当自动收尾或从计数里剔除，而不是继续占着 Worker 位等人工善后。

## 写在最后

扒完这块源码，我觉得 Orca 在多 Agent 架构上最清醒的三刀是：

- 只叠上下文，不改工作目录（Bot 永远有稳定的家）；
- 用带 ID 的契约管子任务（能追踪、能续聊、有深度熔断）；
- 把“进度噪音”和“高危审批”彻底剥离（干活静音，要权必响）。

如果你也在自己搭多 Agent 编排层，这三条比堆任何复杂的 Prompt 框架都管用。

源码基线：Orca desktop commit cfec5814b15

## 相关页面

- [[sources/yan5xu-agent-runtime-environment-practice]]
- [[sources/ludamn513-claude-project-harness-design]]
