---
title: "pstack 工程体系"
date: "2026-12-03"
source: "整合自 8 篇 pstack 相关 sources（cu30rry / qihui / fiapp / zerebom 等）"
url: ""
---

# pstack 工程体系

> 一套把「高质量工作步骤」固化为可复用 Skill / Playbook / Principle 的 Agent 工程框架，核心是两条设计原则——**定义高质量工作的流程**与**守护上下文窗口**；用 `/poteto-mode` 做薄 Router，按任务选择 Playbook，以循环 + 对抗审查 + 安全合入实现长程自治。

<!-- more -->

## 一句话定义

pstack 把工程师的做事方法沉淀成小颗粒 Skill，由 `/poteto-mode` 统一路由，让 Agent 在「浓密约束 + 薄路由」的平衡中稳定地产出可验收的工作。

## 组成与分层

| 组件 | 角色 |
|---|---|
| `/poteto-mode` | 统一入口与 Router：定义 Playbook/Principle 索引、启动条件、公共作业；无匹配时转 `/figure-it-out` 设计新 Playbook |
| Playbook | 一类任务的完整流程（如 Feature、Bug fix、Shipping、Autonomous run） |
| Principle | 「这时该怎么办」的判断材料集合，凝聚工程思考法，供 Agent 迷茫时参考 |
| Skill | 最小可执行单元，紧凑且按需加载 |

## 两条设计原则

1. **定义高质量工作的流程** —— 先有好流程，再谈自动化。
2. [[guard-the-context-window]] —— Skill 紧凑、不预读全量，整合型 Skill 要薄。

## 核心工作流（来自多篇实践）

- **写审分离**：主 Agent 设计/调度/验收，编码交给子 Agent（见 [[patterns/isolated-sub-agent]]）
- **验证取代猜测**：`Proof It Works` —— 用真实运行证据（编译、测试、浏览器实测）代替「看起来对」（见 [[patterns/agent-loop]]）
- **对抗审查**：`/interrogate` 让别的模型来「搞坏」代码，只留真实命令输出能证明的问题
- **并行三剑客**：`/arena`（多方案竞争取长）、`/swarm`（拆分并行 + race 模式 best-of-n + Fuzzing）、`/interrogate`（提交前找洞）
- **长程自治**：退出谓词（机器可判定）替代「跑几小时」+ 心跳迭代 + 不可逆红线 + 晨间跨模型审计
- **安全合入**：非作者 verdict + `git patch-id` 防 rebase 漂移 + 读回确认进 trunk
- **错误固化**：`/correct` 把重复踩坑变成架构约束、类型或 lint（见 [[patterns/negative-constraint-with-alternative]]）

## 跨平台适配

通过 `docs/harness/{antigravity,claude-code}.md` 轻量文档适配器做工具/字段映射（如 `Task` → `invoke_subagent`），零侵入从 Cursor 迁移到 Antigravity / Claude Code —— 本质是把「工具名」与「工作流逻辑」解耦。

## 谁来读这套体系

- 已用 Claude Code / Codex / Cursor 且需要跨 Harness 编排的工程师
- 想把个人经验固化为可复用 Skill 的团队
- 需要长程无人值守但又要可验收交付的场景

## 来源

- [[sources/cu30rry-pstack-two-design-principles-poteto-router]] — 两条设计原则 + `/poteto-mode` Router
- [[sources/cu30rry-pstack-10-essential-commands]] — 常用 10 个操作
- [[sources/cu30rry-pstack-principles-playbook]] — Principles 先行、Playbook 后行
- [[sources/cu30rry-pstack-arena-swarm-interrogate]] — 并行三剑客用法
- [[sources/qihui-pstack-feature-bugfix-playbook]] — Feature 四关 + Bug fix 科学排障
- [[sources/qihui-pstack-autonomous-shipping-crossplatform]] — 无人值守 / 安全合入 / 跨平台适配
- [[sources/fiapp-pstack-reframe-sharpen-experience]] — reframe + sharpen 把模糊需求转专家语言
- [[sources/zerebom-pstack-skill-dependency-visualization]] — Skill 依赖关系可视化（小 Skill 相互引用）

## 相关页面

- [[guard-the-context-window]] — 守护上下文窗口原则
- [[context-engineering]] — 上下文工程四操作
- [[agent-skill]] — Agent Skill 概念与设计模式
- [[patterns/isolated-sub-agent]] — 隔离子 Agent
- [[patterns/agent-loop]] — Agent 循环
