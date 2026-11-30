---
title: "meow：T3 Code 与 Orca 如何实现多 Agent 无缝协作——MCP 委派 vs CLI 协议、事件流 vs 收件箱"
date: "2026-11-17"
source: "X/Twitter"
author: "meow (@meow2149)"
url: "https://x.com/meow2149/status/2125478426991804713"
coverImage: "../images/meow-t3-code-vs-orca-orchestration/001.webp"
---

# meow：T3 Code 与 Orca 如何实现多 Agent 无缝协作——MCP 委派 vs CLI 协议、事件流 vs 收件箱

> 拆解两款编排层的底层设计：先分清 Coordinator（协调者，也是 Agent）与 Orchestrator（编排器，底层运行时）。T3 Code 走 MCP 委派 + 事件驱动（delegate_task 标准工具、Orchestrator V2 事件溯源 + Outbox + 状态投影、AppThread/ProviderThread 分离实现最小化上下文交接）；Orca 走 CLI 协议 + Mailbox 通信（worker-start 命令、ask/reply/worker_done 持久化到 SQLite、Run/Task/Dispatch/Worker 四实体防过期回报、DAG 依赖）。结论：越像一套面向 Agent 的操作系统。

<!-- more -->

T3 Code 和 Orca 是如何实现多 Agent 无缝协作的？

同时拉起多个 Coding Agent 并不难，难的是让它们顺畅地委派任务、互相通信、交接上下文，并在出错后可靠恢复。

Codex、Claude Code、Pi、OpenCode 各自都有独立的会话、上下文和工具体系。最近拆解了 T3 Code 和 Orca 的源码，发现它们都是在这些工具之上架了一层 Agent Orchestration Layer（Agent 编排层），把原本单打独斗的 Agent 组织成一套协作系统。

目标一致，但两者的底层设计走了两条很有意思的路线。

1. 先分清两个核心角色：协调者与编排器

多 Agent 协作系统通常可以拆成两层：

- Coordinator（协调者）：本身往往也是 Agent，负责理解需求、拆解任务、指派执行者和验收结果。
- Orchestrator（编排器）：底层运行时，负责拉起 Agent、投递消息、维护状态、管理依赖和失败重试。

比如让 Claude Code 做架构设计，Codex 写实现，Pi 跑测试和审查。协调者决定怎么分工，编排器负责把这些决策稳稳落地。

2. T3 Code：MCP 委派 + 事件驱动

T3 Code 的思路偏向统一运行协议与状态管理，核心落在三个设计上：

任务委派：把协作包装成标准工具调用。它通过 Orchestrator MCP Server 暴露 delegate_task 工具，Claude Code 需要把子任务交给 Codex 时，直接调用工具指定目标 Agent、任务描述、角色、工作区隔离方式和执行模式即可。T3 Code 随即创建子线程，由 Provider Adapter 启动目标 Agent，并挂载到父线程的执行树下。整个过程支持异步，父 Agent 可以继续处理其他工作，也能主动等待结果。

状态与恢复：Orchestrator V2 采用事件驱动架构。任务委派、工具调用、执行结果和工作区检查点全部记录为事件，再配合数据库事务、Outbox 和状态投影，将状态持久化与外部执行解耦。客户端通过 WebSocket RPC 订阅状态变化，断线重连后也能无缝恢复进度。

上下文交接（Context Handoff）：T3 Code 把应用层会话 AppThread 和底层原生会话 ProviderThread 分开管理。假设前几轮由 Codex 完成，中途切到 Claude Code，之后又切回 Codex，系统可以直接恢复原有的 Codex 原生会话，只增量补充它漏掉的那段对话历史，避免每次切换都重传全量内容（当然，不同 Agent 内部的推理状态和 KV Cache 仍无法共享）。

3. Orca：CLI 协议 + 收件箱通信

相比之下，Orca 的重心放在任务调度与 Agent 间通信上：

调度方式：通过 orchestration Skill 教会 Agent 使用一套 CLI 协议，涵盖创建任务、启动 Worker、发消息、查状态和汇报结果。比如启动 Codex 执行一个已登记的任务，只需运行：

orca orchestration worker-start --task “$TASK_ID” --worktree current --agent codex

这条命令交由 Orca Runtime 处理，Agent 本身无需关心其他 Agent 的启动细节。

跨 Agent 通信：内置一套 Mailbox（收件箱）机制。执行中卡住用 ask 向协调者提问，协调者用 reply 回复，做完后 Worker 发 worker_done 汇报结果。这些结构化消息持久化到 SQLite，由 Runtime 负责投递并唤醒接收方。

任务模型与防冲突：Orca 把一次协作拆成四个核心实体：Run（完整协作过程）、Task（具体任务及依赖）、Dispatch（一次实际派工）和 Worker（执行任务的 Agent）。把 Task 和 Dispatch 分开建模非常实用：如果某个 Agent 执行超时、协调者把任务重派给了新 Worker，哪怕旧 Agent 事后突然返回完成信号，系统也能靠 Dispatch ID 识别出过期回报，防止误改当前任务状态。

依赖编排：支持 DAG（有向无环图）任务依赖。前置任务全部完成后，Runtime 自动把下游任务标为 ready，交由协调者挑选合适的 Worker 接手。

4. 两条路线的差异与趋同

对比下来，两者的发力点很清晰：

- T3 Code 侧重统一 Agent 运行协议、会话管理、上下文交接和事件流。
- Orca 侧重任务依赖、派工隔离、结构化通信和 Worker 生命周期。

不过两者的能力也在互相靠拢。T3 Code 已有实验性的 TypeScript Workflow，Orca 也补上了跨 Agent 会话交接；两者也都通过 Git Worktree 隔离并行任务，减少多个 Agent 同时改代码带来的冲突。

5. 越来越像面向 Agent 的操作系统

套用操作系统的视角，这套编排架构的每一层几乎都能一一对应：

- Coding Agent → 进程
- Orchestrator → 进程调度器
- Mailbox → 进程间通信（IPC）
- Context Handoff → 会话上下文迁移
- Event Store → 状态持久化与恢复
- Git Worktree → 工作空间隔离
- Task DAG → 任务依赖管理

多 Agent 编排真正有门槛的从来不是并发数量，而是底层的分工、通信、等待、交接与容错，最终把分散的结果拼成一个可交付的项目。随着这些基础设施逐渐补齐，Coding Agent 管理工具也越来越像一套专门面向 Agent 的操作系统。

![](../images/meow-t3-code-vs-orca-orchestration/001.webp)

本文原推还附了一篇引用长文「从 Subagent 到 Swarm：Coding Agent 的多智能体协作正在发生什么变化？」（Codex Subagents / Claude Code Agent Teams / Antigravity Swarm 三条路线对比），已单独归档至 [[sources/meow-multi-agent-codex-claude-antigravity]]，此处不再重复。

## 相关页面

- [[sources/meow-orca-multi-agent-orchestration-architecture]]
- [[sources/meow-multi-agent-codex-claude-antigravity]]
- [[patterns/orchestrator-pattern]]
- [[sources/multi-agent-communication]]
