---
title: "纳米AI（@antiAIvo）：DeepSeek Harness 子 Agent 派发与控制解耦设计——tool-subagent 与通用遥控句柄"
date: "2026-11-28"
source: "X/Twitter"
author: "纳米AI (@antiAIvo)"
url: "https://x.com/antiAIvo/status/2126595533733331448"
coverImage: "../images/antivo-dsh-subagent-dispatch-and-control-decoupling/001.webp"
---

# 纳米AI（@antiAIvo）：DeepSeek Harness 子 Agent 派发与控制解耦设计——tool-subagent 与通用遥控句柄

> 纳米AI（@antiAIvo）深入解读了 DeepSeek Harness 架构中关于「子 Agent」的一项优雅反直觉设计：将「任务派发（Dispatching）」与「过程遥控（Controlling）」彻底拆解为两个正交独立的插件，并通过统一句柄中枢（`ctx.subagents`）屏蔽异构运行时差异。

<!-- more -->

![DeepSeek Harness 子 Agent 设计与实现](../images/antivo-dsh-subagent-dispatch-and-control-decoupling/001.webp)

## 推文原文

最近在学习 DeepSeek Harness 的“子Agent”架构，其中有个非常反直觉但极优雅的设计：**把派活和遥控拆成两个独立插件**。

干讲原理太枯燥，我用 Antigravity 做了一段动态可视化，用个真实小场景应该容易理解些。

### 场景演示
用户让主 Agent：“排查登录 500 报错，顺便让 Claude Code 补个单测！”

### DSH 的做法：
1. **只管派活（tool-subagent）**：  
   同时拉起本地 Spawn 协程和外部 Claude Code 进程。发完即止。
2. **统一句柄（ctx.subagents）**：  
   屏蔽底层差异，为两路进程签发同一套标准 ID（`#sa_01`, `#sa_02`）。
3. **统一遥控（tool-subagent-control）**：  
   用户半路插话：“刚看日志是 DB 超时，别查鉴权了！”  
   主 Agent 用同一套 `send_message` / `interrupt` 同时给两路纠偏。
4. **汇总交付**：  
   两路跑完回传结果，派活与控制全程零耦合。

为了把这段流转和过渡调到足够可理解，光这个动态可视化我就用 Antigravity 反复改了十几次。

这也就能看出，市面上那些吹一键用 Skill 生成视频、图片、PPT 的东西都是扯淡。给你看的，都是几十、上百次调出的效果，就像我这个一样。  
**大模型本质上就是个抽卡器，想出好效果，只能靠自己不停改提示词、反复调很多次。**

---

## 核心架构设计原理解析

### 痛点：传统子 Agent 调度的耦合泥潭
在很多初级多智能体系统中，派发与交互通常被揉进同一个大而全的 Tool 中（如 `run_subagent(prompt, timeout, options...)`）。这种设计会导致：
- **无法异步流式干预**：子 Agent 一旦启动，主 Agent 只能挂起死等结果；如果用户中途提供新线索或要求终止，主 Agent 无能为力。
- **异构协议绑死**：如果子 Agent 是本地协程，采用内存消息队列；如果是外部 CLI（如 Claude Code），采用进程通信；如果远程容器，采用 RPC。主模型必须感知每种子 Agent 的底层调用方式，上下文膨胀且极易出错。

---

### DSH 的解耦三件套

```
                ┌────────────────────────────────┐
                │          真实用户场景          │
                │ 输入: 查 500 报错 + 补单测     │
                │ 半路插话: 是 DB 超时，别查鉴权 │
                └───────────────┬────────────────┘
                                ↓
        ┌────────────────────────────────────────────────┐
        │              主 Agent (Main Loop)              │
        └───────┬────────────────────────────────┬───────┘
                │                                │
        (派发任务)                              (动态遥控)
                ↓                                ↓
    ┌──────────────────────┐          ┌──────────────────────┐
    │ 派活插件              │          │ 控制插件 (通用)      │
    │ tool-subagent        │          │ tool-subagent-control│
    │ 只管发单，发完即止   │          │ send_message /       │
    │                      │          │ interrupt 通用遥控   │
    └──────────┬───────────┘          └──────────┬───────────┘
               │                                 │
               └───────────────┬─────────────────┘
                               ↓
                ┌────────────────────────────────┐
                │ 统一句柄中枢   ctx.subagents    │
                │ #sa_01 (Spawn)        待命     │
                │ #sa_02 (Claude Code)  待命     │
                └───────────────┬────────────────┘
                                │
        ┌───────────────────────┴───────────────────────┐
        ↓                                               ↓
  本地 Spawn 协程 (同进程)                      外部 Claude Code (跨进程 ACP)
  冷启动白纸上下文，排查报错                     独立 CLI 进程，编写修复单测
```

#### 1. 派发层：`tool-subagent`
- 职责极其纯粹：**将子任务路由到对应的运行时，发起后立刻返回句柄 ID，绝不阻塞等待**。
- 它甚至无需关心子 Agent 是怎么执行的，只负责把任务意图打包交付。

#### 2. 中枢抽象：`ctx.subagents` 句柄总线
- 作为内存级会话协调中心，向主 Agent 暴露统一定义的生命周期 ID（如 `#sa_01`, `#sa_02`）。
- 抽象屏蔽了单进程异步协程、多进程本地 CLI（ACP 协议）、以及远端容器服务的协议分歧。

#### 3. 控制层：`tool-subagent-control`
- 提供对称、通用的运行时控制原语：
  - `send_message(id, msg)`：向下游子 Agent 实时补充上下文或纠偏指令；
  - `interrupt(id)`：紧急终止某个走偏的分支；
  - `status(id)`：非阻塞查询进度。
- 主 Agent 面向句柄编程，底层协议换谁都不影响控制面代码。

---

## 工程启示：大模型工程不是魔法，而是确定性的控制论

纳米AI 在文末给出的反思极其犀利：
> 大模型本质上就是个抽卡器，想出好效果，只能靠自己不停改提示词、反复调很多次。

面对具有随机性与不可控性的 LLM 核心，系统工程师的使命不是祈祷“魔法一键直达”，而是通过**分层解耦、统一句柄、状态机可观测与动态干预能力**，在充满不确定性的底层算力之上，构建出具备工业级可靠性的控制系统。

---

## 相关知识连接

- **编排架构**：[[sources/meow-orca-multi-agent-orchestration-architecture]]（Orca 多 Agent 编排流水线）
- **工程演进**：[[patterns/software-config-language-evolution-law]]（软件配置演进定律）
- **企业评测**：[[patterns/enterprise-skill-three-tier-governance]]（企业级 Agent Skill 三级治理架构）\n