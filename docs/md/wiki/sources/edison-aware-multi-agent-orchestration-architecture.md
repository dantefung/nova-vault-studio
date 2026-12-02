---
title: "Edison：从零设计多 Agent 编排工具——核心架构与工程取舍"
date: "2026-12-02"
source: "X/Twitter"
author: "@Edison_aware（译）"
url: "https://x.com/Edison_aware/status/2128014506366550262"
coverImage: "../images/edison-aware-multi-agent-orchestration-architecture/001.jpg"
---

# Edison：从零设计多 Agent 编排工具——核心架构与工程取舍

> 译介多 Agent 编排工具架构长文：分四层拆解——**能力注入层**（MCP 换调用可靠性，CLI+Skill 换流水线自由度与低上下文开销）、**通信层**（RPC 执行树简单但 Worker 间需绕回协调者；Mailbox 持久化队列借鉴 Actor 模型支持点对点异步）、**状态与容错层**（Transactional Outbox 防僵死任务，Task/Dispatch 分离挡过期 Worker 覆盖）、**上下文交接层**（AppThread 总账 + ProviderThread 原生会话映射表做增量同步保住 Prompt Cache）。区分原生 Agent Harness 与跨 Harness 编排工具，并给出 Splitter/Worker/Code Node/Gate 四类节点判断。

<!-- more -->

最近一直在拆 T3 Code、Orca 这类多 Agent 编排工具的架构。

同时调不同厂商的模型一起干活，用起来确实顺手。但真把 Claude Code 和 Codex 凑到一张桌上，底层的难点压根不在 Prompt，全是一堆很具体的系统工程问题。

所以我倒推着问了自己一个问题： 如果自己从零写一个多 Agent 编排工具，从底层到上层到底要拆出哪些模块？每一层又有哪些工程取舍？

下面跳过枯燥的代码细节，直接从目标和取舍出发，把这套架构拆清楚。

## 一、编排工具跟 Agent Harness 的区别

聊架构之前，先分清两个经常被混在一起的概念：Agent Harness 和 Orchestration Tool（编排工具）。

Claude Code、Codex 这类官方工具属于原生的 Agent Harness。它们负责给模型提供执行环境（工具链、提示词格式、执行循环）。想把一个模型的能力用足，大概率还是在它自家的原生 Harness 里最顺手，因为模型在后训练阶段就是对着这套循环和工具格式专门适配的。

等等，像 OpenCode 和 DeepSeek Harness 也能接入多个厂商的模型，让不同模型共用同一个工作区。但那依然发生在单个 Harness 内部，所有模型共用同一套工具。

T3 Code、Orca 站在更上一层，属于编排工具。它们没打算替代底层的 Claude Code 或 Codex，只负责把这些彼此隔离、互不认识的原生 Harness 包起来，组合成一个团队。在单个 Harness 里跑多个模型相对容易，编排工具真正要解决的是跨 Harness 协同。

📷

![](../images/edison-aware-multi-agent-orchestration-architecture/002.jpg)

一旦把不同厂商的 Harness 凑到一张桌上干活，四个环环相扣的工程问题立刻就冒出来了：

1. 能力注入：底层模型怎么知道自己跑在编排工具里，还能唤起其他 Agent？
2. Agent 间通信：两个 Agent 之间没有直连管道，消息和任务怎么传？
3. 状态与容错：遇到不可预期的崩溃时，全局状态怎么保证不乱？
4. 上下文交接：每个 Harness 都有自己独立的会话，切模型时怎么保住对话历史和 Prompt Cache？

## 二、第一步：怎么让模型知道自己在编排工具里？

编排工具搭起来的第一件事不是调度，是教会底层模型两件事：

- 你现在正跑在我的宿主环境里；
- 你手里有唤起其他 Agent 的能力。

目前主流有两条路：MCP 和 CLI + Skill。

- MCP（比如 T3 Code）：编排工具直接起一个 MCP Server，把 delegate_task 这类委派动作注册成标准工具，把 JSON Schema 直接塞进模型 API 原生的 tools 参数里。
- CLI + Skill（比如 Orca）：在系统提示词里给模型指一份 Skill 说明书。需要协作时，模型自己去读说明书，然后在终端里跑编排工具的 CLI 命令。

![](../images/edison-aware-multi-agent-orchestration-architecture/003.jpg)

这两条路各有取舍：

- 可靠性与遵从度：MCP 胜出。 参数类型和必填字段直接走模型原生的工具调用协议，还有受限解码兜底，很少出错。走 CLI 时，模型得自己在终端里手拼字符串，参数名记混、引号转义出错，或者干脆跳过 Skill 凭印象盲猜命令，都很常见。
- 复杂流程编排：CLI 胜出。 在单次 Bash 调用里，模型可以直接把编排命令串进 Unix 流水线——先跑 git diff，用 jq 解析结果，再顺手写个 for 循环一口气派发三个子任务。MCP 干不了这个，每次工具调用都是一次独立的往返。
- 接入成本：CLI 几乎零摩擦。 只要一个 Agent 能跑终端（这是 Coding Agent 的标配），就能立刻接入编排工具。相比之下，有些 Agent 想支持 MCP 还得额外装插件或手动配一番。
- 上下文开销：CLI + Skill 轻得多。 MCP 一启动就把所有已注册工具的完整 JSON Schema 全量塞进上下文，哪怕这一轮压根用不到编排，Token 税也照交不误。CLI + Skill 则按需加载。

对比维度 MCP（如 T3 Code）CLI + Skill（如 Orca）调用可靠性高中复杂流程编排弱强接入成本中极低上下文开销较高低

## 三、核心问题：Agent 之间怎么互相说话？

模型能调起编排工具之后，真正的架构分叉才刚开始： 当 Agent A 想让 Agent B 干个活，或者问它一个问题时，这条消息底层到底怎么送过去？

Agent 之间从来不直连，编排工具永远是中间人。这个中间层怎么设计，分出了两种完全不同的通信模型：RPC 执行树（绑定在协调者上的请求/响应委派）和 Mailbox 持久化队列（借鉴 Actor 模型、由常驻且可寻址的 Agent 构成）。

1. T3 Code 风格：RPC 执行树

RPC 模式的直觉很像写异步函数调用（Function Calling）。

协调者 Agent 调一次委派工具，拉起一个子 Worker，拿到一个线程句柄，然后自己接着干别的活，异步等 Worker 跑完把结果吐回来。

好处是实现简单，编排工具几乎不用管中间的运行状态。

但协作稍微复杂一点，裂缝就出来了。假设一个后端 Worker 写代码写到一半，发现接口文档里有个字段没写清。因为纯 RPC 模型是围绕“请求/响应返回值”建起来的，这个子 Agent 只能停下来，把疑问当成阶段性结果退回给协调者。哪怕编排工具后续支持恢复（resume）同一个线程句柄，每一次来回依然得绕回协调者重新走一轮往返。

![](../images/edison-aware-multi-agent-orchestration-architecture/004.jpg)

这立刻会撞上两个瓶颈：

- 协调者沦为传话筒，天天应付零碎的恢复或重派，主会话的上下文迅速膨胀；
- Worker 之间没法直接说话。Worker A 想问 Worker B 一个字段名，必须经由协调者转手，整个团队的上限全卡在这一个单点上。

2. Orca 风格：Mailbox 持久化队列

Mailbox 模式借用了 Actor 模型的思路：每个活跃的 Agent 都是一个真实存在、持久化运行的独立实体，各自带着一个信箱地址。

还是刚才那个卡住的 Worker。它不用销毁重来，直接给对应的队友发一条消息，然后原地挂起休眠。编排工具截下这条消息，看一眼接收方的状态：如果对方正忙着跑工具，就把消息存进队列等着，直到对方这一轮跑完再递过去。等回信到了，编排工具再把挂起的 Worker 原地唤醒，接着刚才的进度继续写。

它彻底跳出了“调用完即销毁”的局限，支持真正的双向异步通信，Worker 之间可以直接点对点交流，不用事事打扰协调者。代价也很直接：编排工具得亲自扛下路由、排队、挂起和唤醒这一整套生命周期管理。

![](../images/edison-aware-multi-agent-orchestration-architecture/005.jpg)

有意思的是，哪怕跳出第三方编排工具，头部的原生 Harness 在做多轮协作时也都在往 Mailbox 收敛，区别只在信箱放哪：

- 本地 JSON 文件：Claude Code 的 Agent Teams 直接给每个队友建一个本地 JSON 信箱文件；
- 内存队列：Codex Multi-Agent V2 在进程内存里维护队列；
- 外部数据库：Orca 把信箱落盘到 SQLite 里，方便做持久化和依赖触发。

## 四、状态持久化与容错

接口和通信往下，就是状态管理和崩溃恢复。

剥掉各种架构名词，底层的底座其实很朴素：这些工具都会用外部数据库，或者配合文件锁的 JSON 文件来存运行状态。真正区分出不同设计的，是它们各自守住了故障生命周期里的哪一段——执行前的可靠派发，还是执行后的过期写入隔离。

派发前，T3 Code 重点保可靠投递。 它定位是一个多端同步的控制面，各端状态一致排在第一位。编排工具既要改数据库状态，又要拉起本地或远程的 Agent 进程。万一数据库刚把任务标成 running，进程还没来得及启动软件就崩了，重启后就会多出一个永久僵死的任务。

T3 Code 用 Transactional Outbox（事务性发件箱）模式堵住了这个洞：把状态更新和待执行的派发指令塞进同一个数据库事务里，再由后台循环扫描执行。哪怕中途断连或崩溃重启，各端看到的状态也能严丝合缝。

派发后，Orca 重点隔离过期 Worker。 它主打多终端 Worktree 并行调度，最怕的情况是：任务派给 Worker A 后 A 卡死了，协调者判定超时把任务重派给了 Worker B；结果几分钟后 A 突然复活，把 B 刚干完的新结果给覆盖了。

为了防住这手，Orca 把逻辑上的 Task 和每一次具体的 Dispatch（派工） 拆开。每次重派都会生成一个全新的 Dispatch ID。过期 Worker 带着旧 ID 回报结果时，编排工具直接丢弃。

![](../images/edison-aware-multi-agent-orchestration-architecture/006.jpg)

这两种设计压根不是互斥的二选一，生产级编排工具往往两个都要。Outbox 自己的重试机制就可能造出重复派发，用 Dispatch ID 做隔离天然就是第二道防线。

## 五、切模型时怎么做上下文交接？

最后一个很值得拆的设计，是 T3 Code 的上下文交接（Context Handoff）。

天天用编排工具的人对这个流程都很熟： 同一个对话里，第 1–3 轮先让 Codex 写实现 → 第 4–5 轮切到 Claude Code 聊重构方案 → 第 6 轮再切回 Codex 动手改代码。

第 6 轮如果按最粗糙的做法来做，就是新开一个 Codex 会话，把前 5 轮记录从头灌进去。这会带来两个直接损失：

1. Codex 前 3 轮攒下来的 Prompt Cache 全废了，Token 重新计费；
2. 更糟的是，前 3 轮它自己调工具读过的大量代码文件细节全丢了，得把代码库从头再看一遍。

![](../images/edison-aware-multi-agent-orchestration-architecture/007.jpg)

T3 Code 的做法是把会话拆成两层：

- AppThread（用户视角总账）：完整记着第 1 到第 6 轮的全部对话；
- ProviderThread（底层引擎映射表）：记着各家底层 Harness（Codex、Claude Code 等）各自的原生会话 ID，以及它们上次同步到了第几轮。

第 6 轮切回 Codex 时，编排工具一查表，发现 Codex 原来的原生会话已经同步到第 3 轮了，只缺中间的第 4、5 轮。于是直接复用原来的 Codex 原生会话，只把漏掉的那两轮当成增量补进去。第 7 轮你再切回 Claude Code，也是完全一样的套路。

(注：实际用的时候要留意各家厂商 Prompt Cache 的 TTL 过期时间，通常在几分钟到一小时不等。)

## 总结

把上面四层叠在一起，一个多 Agent 编排工具的骨架就齐了：

- 能力注入层：MCP 换严格的调用遵从度，CLI + Skill 换流水线自由度和低上下文开销；
- 通信层：RPC 执行树图简单，Mailbox 持久化队列撑起真正的异步点对点协作；
- 状态与容错层：Transactional Outbox 扛崩溃，Task / Dispatch 拆分挡住过期 Worker 覆盖；
- 上下文交接层：双层会话表做增量同步，保住各家 Harness 的缓存和工具记忆。

## 相关页面

- [[sources/copperforge-orca-mastery]]
- [[concepts/multi-agent-remote-control-layers]]
- [[patterns/shared-task-list]]
- [[concepts/agentic-architectures]]
