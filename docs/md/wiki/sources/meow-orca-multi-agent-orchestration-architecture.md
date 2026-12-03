---
title: "meow（@meow2149）：Orca 多 Agent 编排架构图解——Coordinator 拆解、Run 收件箱绑定与跨主机任务结算"
date: "2026-11-28"
source: "X/Twitter"
author: "meow (@meow2149)"
url: "https://x.com/meow2149/status/2126570504559689870"
coverImage: "../images/meow-orca-multi-agent-orchestration-architecture/001.webp"
---

# meow（@meow2149）：Orca 多 Agent 编排架构图解——Coordinator 拆解、Run 收件箱绑定与跨主机任务结算

> 前段时间把 T3 Code 的核心工作流程做成交互式架构图后，meow 进一步拆解了 Orca 的底层实现，涵盖多 Agent 编排、多设备接力与跨主机委派三大板块，生动呈现了 Coordinator 拆分任务、调度多 Worker 并行执行、终端提前退出容错及 Dispatch 事务结算的全流程。

<!-- more -->

![Orca 多 Agent 编排架构图](../images/meow-orca-multi-agent-orchestration-architecture/001.webp)

## 推文原文

前段时间把 T3 Code 的几个核心工作流程做成了交互式架构图，这次接着把 Orca 的底层实现也拆解了一遍。

同样整理了三个部分：
1. **多 Agent 编排**
2. **多设备接力**
3. **跨主机委派**

从 Coordinator 如何拆分任务、调度多个 Worker 并行执行，到手机如何接管同一个终端，再到不同主机之间的任务委派、状态同步与结果回传，都可以直接交互查看。

把 T3 Code 和 Orca 的架构放在一起对比，其实挺有意思的。虽然两者在功能上有不少重合，但在任务调度、执行管理和跨设备通信上，各自有着不同的设计思路。

---

## Orca 多 Agent 编排核心链路全景拆解

根据交互式架构图，Orca 的多 Agent 编排逻辑由以下几个关键阶段组成：

```
[入口: COORDINATOR 拆分工作]
  Orca CLI / Orchestration
        ↓
  创建 Run (run-create, 持久化范围·绑定协调者收件箱)
        ↓
  写入 Task 与依赖 (task-create, 任务说明·依赖 ID·状态)
        ↓
[ORCHESTRATION 调度与结算]
  每个 Task 独立判断依赖: 任务就绪? (pending -> ready)
        ↓
  发起一次尝试 (worker-start, 每次启动对应一个 Dispatch)
        ↓
  定位工作区 (current / new-child Git worktree)
        ↓
  并行分发: Worker A (Codex·实现) | Worker B (Claude·审阅方案)
        ↓
  异常退出? ──Yes──> 终端提前退出 (worker exit observation) ──> 报告失败/重试
        │
       No
        ↓
  提交工作结果 (worker_done, 核对任务与尝试 ID)
        ↓
  结算尝试与任务 (dispatch / task settlement)
        ↓
  通知协调者 (Run inbox / check, 唤醒协调者取信)
```

### 1. 入口与目标实例化（Run & Task）
- **Coordinator 拆分任务**：用户给出复合目标，Coordinator（协调者）负责顶层规划与任务切分。
- **创建 Run 作用域**：调用 `run-create` 创建运行上下文，绑定协调者专属的收件箱（Run Inbox）。
- **建立有向依赖图**：调用 `task-create` 记录每个 Task 的目标说明、依赖 ID 拓扑以及当前状态（`pending`）。

### 2. 调度与 Dispatch 机制
- **依赖独立检测**：每个 Task 自行检测上游前置 Task 是否全部满足，一旦满足则状态转为 `ready`。
- **单次尝试绑定**：通过 `worker-start` 实例化一个 Dispatch 记录，确保每次尝试都有据可查，支持后续回滚与审计。
- **工作区隔离策略**：
  - `current`：在当前已有目录直接执行；
  - `new-child`：基于 Git Worktree 为 Worker 自动创建独立隔离的工作副本，避免多个并发 Worker 之间写文件撞车。

### 3. 多模型 Worker 并行协作
- 架构图明确展示了异构模型的搭配：
  - **Worker A · Codex**：分配具体代码实现任务（Task A / Dispatch A）；
  - **Worker B · Claude**：分配方案审阅与逻辑推导任务（Task B / Dispatch B）。

### 4. 容错与状态结算（Settlement）
- **终端提前退出捕获（Worker Exit Observation）**：若 Worker 进程异常崩溃或未报告 `worker_done` 提前退出，观测器立即捕获异常，记录失败原因，并在达到重试上限前将 Task 重新标记为等待重试。
- **正常结算**：Worker 完成后显式调用 `worker_done` 提交产物，系统原子化更新 Dispatch 与 Task 状态，并检查下游依赖解除阻断。
- **事务唤醒**：所有结算事件通过 Run Inbox 异步唤醒 Coordinator，进入下一轮迭代。

---

## 思考与延伸

与 DeepSeek Harness 的子 Agent 体系对比，Orca 更加强调**工作区隔离（Git Worktree 作为一等公民）**与**确定性的状态机持久化（Run/Task/Dispatch 三级数据模型）**。这种设计使得即使发生单机重启或网络中断，多智能体协同流水线依然能够断点恢复，是工业级 Coding Agent 走向高可靠的关键实践。

---

## 相关知识连接

- **子 Agent 解耦**：[[sources/antivo-dsh-subagent-dispatch-and-control-decoupling]]（DeepSeek Harness tool-subagent 与通用遥控）
- **Worktree 实践**：[[sources/liuxiaopai-orca-worktree-first]]（刘小排：Worktree 是一等公民，Orca 是当前最优解）
- **硬件承载**：[[patterns/silicon-employee-roi-and-device-matrix]]（硅基员工硬件矩阵与边际成本模型）\n