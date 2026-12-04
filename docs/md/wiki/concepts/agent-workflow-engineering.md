---
title: "Agent 工作流工程：从提任务到自动合并"
date: "2026-12-05"
source: "整合自 sources/chencheng-how-i-work-with-agents.md（陈成 How I work with Agents）"
url: ""
---

# Agent 工作流工程：从提任务到自动合并

> 一种把「人只提任务、Agent 全自动跑到合并」落地的工程范式：用 coordinator 分配与跟进、按场景选研发模式、worktree 隔离实施、分层 review、relay server 串多设备；核心是**任务执行与 UI 解耦**、**减少人的注意力分散**。

<!-- more -->

## 一句话定义

把软件开发从「人盯着 Agent 一步步干」升级为「人只提任务并做关键决策，其余拆分/实施/review/合并全自动」，靠的是一套围绕 Agent 的工作流基础设施而非某个模型。

## 核心组件

| 组件 | 角色 |
|---|---|
| Coordinator | 每个项目一个，类比 superagent / cursor projects / claude projects / firstmate；分配任务、续接前文、选研发模式、盯 PR CI 到合并 |
| 研发模式 | 按场景分级：简单改动直接执行；bug/小 feature 走 analyze-then-impl（找 root cause，多路径让人决策）；大 feature/严肃项目走 design 模式（n 轮打磨设计再执行） |
| Worktree | 每个任务独立 worktree 实施，避免互相污染 |
| Review | 分场景：个人 vibe coding 不过审；正式项目走内置 `/code-review`；大 feature 走 deep review（6-8 个 subagent 多维度 → 汇总 → 只修 critical） |
| `/loop` | 盯 PR 直到被 merge |
| Loop / Schedule / Event | 连接外部系统，遇新 PR / issue / crash 日志 / 用户反馈时让人做决策 |
| Relay server | 把 iPhone / MBP / MacMini / Windows / VPS 串起来，管理所有设备与其中的 code agent |

## 两条关键设计原则

1. **任务执行与 UI 解耦** —— ADE 工具的必备能力：任务跑在后端 core（如 Herdr core），UI 只是按需查看/接管的视图；编辑器可任意更新或关闭而不影响任务。陈成用自写编辑器 [[sources/chencheng-mayoi-fast-gpu-editor-for-agentic-era]]，把 terminal background 设为 herdr core，让 terminal 任务出现在 Herdr app 里。
2. **只关心结果和决策点** —— 随着模型能力增强与并发任务数上升，中间态文本、工具调用、思考过程都不再重要；不挑模型与 Code Agent（模型在哪用哪），按速度/成本分场景选模型。

## 为什么这样设计

- **减少注意力分散**：同时开 n（<10）个并行任务，人手动切换会忘记「哪些在等我决策」，session 越堆越多却哪个都不想关；coordinator 在需要决策时主动来问
- **避免 TUI 直连的坑**：用 core 驱动的 TUI 与真实用户使用一致，规避 `claude -p` 消耗过快与 agy 潜在封号
- **PR 要自证**：PR 需「证明这件事做好了」，能可视化就可视化（orca 的 PR template 是个好例子），降低 review 时人的投入

## 代价与边界

- 该范式依赖较完整的基础设施（coordinator、relay、ADE core、worktree），个人小项目未必值得
- deep review 会启动 6-8 个 subagent，成本与延迟都要算进账
- 「可视化证明」需要团队约定模板，否则 review 成本会回弹

## 相关页面

- [[sources/chencheng-how-i-work-with-agents]] — 本概念的原文来源
- [[concepts/agentic-architectures]] — Agent 编排架构
- [[concepts/multi-agent-remote-control-layers]] — 多机多 Agent 远程控制
- [[patterns/orchestrator-pattern]] — 编排器模式
- [[patterns/parallel-agent-build]] — 并行 Agent 构建
- [[patterns/agent-team-handoff-model]] — Agent 团队交接模型
