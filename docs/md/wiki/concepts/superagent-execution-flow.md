---
title: "一图看懂 Super-agent 执行原理：从一条消息到一个 PR 的完整链路"
date: "2026-12-07"
source: "综合整理"
author: "Nova Vault Studio"
url: "https://github.com/deepseek-ai/dsh-superagent-prototype"
tags: ["Super-agent", "DSH", "架构图解", "事件驱动", "Router-Worker"]
---

# 一图看懂 Super-agent 执行原理

> **一句话**：Super-agent 把「一个人盯着几个聊天窗口干活」改成了「一个常驻领班 + 一群后台大厨」——外面的消息变成事件流,领班只负责听和派,大厨在各自隔离的厨房里并行做菜,做完把菜端给领班,由领班回复你。**人只需要说清要什么、在关键处拍板,其余交给系统。**

<!-- more -->

## 主图：一条消息怎么走完整个流程

```mermaid
flowchart TD
    subgraph EXT["① 外部环境（事件源）"]
        GH["GitHub<br/>Issue / PR / CI / Review 评论"]
        IM["IM 群聊 / 飞书<br/>有人 @ 或讨论到相关事"]
        MAIL["邮件 / 日历<br/>提醒与待办"]
    end

    GH --> TRIGGER
    IM --> TRIGGER
    MAIL --> TRIGGER

    TRIGGER{"② 事件过滤<br/>High noise, low action rate"}
    TRIGGER -->|"Fast Path<br/>代码规则：来源/白名单/群范围"| CAND{"是不是候选事件？"}
    TRIGGER -->|"直接丢：闲聊/无关"| DROP["丢弃，不调用模型"]
    CAND -->|"否"| DROP
    CAND -->|"是 → Slow Path<br/>LLM 按 Policy 判断要不要行动"| R

    R["③ Router 层（常驻领班）<br/>全局记忆·跨任务协调·人机交互<br/>⚠️ 不执行具体任务，可能连 Bash 都没有"]
    R --> BATCH["多事件在推理间隙合批<br/>请求数涨、单次耗时几乎不涨"]

    BATCH --> SUB{"④ 这个 Thread<br/>已有 Worker 订阅？"}
    SUB -->|"已订阅 → Fast Path<br/>代码直投，绕过 Router"| W
    SUB -->|"未订阅 → Slow Path<br/>Router 新建 Worker + 建订阅 + 签 Mandate"| NEW["新建 Worker Session<br/>隔离 Worktree·授权单"]
    NEW --> W

    W["⑤ Worker 层（后台大厨）<br/>上下文隔离·全套工具·最强模型<br/>一个 Thread 同一时刻只跑一个"]
    W --> LOOP["⑥ 异步 ReAct Loop<br/>start() 立刻回 Started，长命令 5 秒转后台<br/>前台不停，能接着收新指令"]
    LOOP --> CTX["⑦ 上下文组织<br/>Inline 常用信息 / Spill 冷数据<br/>Chain of Recall 按需多跳召回"]
    CTX --> ACT["⑧ 执行中的工程机制<br/>Stored Work 先记账后动手<br/>Outbox 外发重试·Mandate 权限钢印<br/>Speculative 后台提前试"]
    ACT --> REPORT["⑨ 完成 → 把结论汇报给 Router<br/>（推理与工具调用不直接进外部渠道）"]

    REPORT --> OUT["⑩ Router 回原渠道<br/>IM：≤100 字、只在需拍板时开口<br/>GitHub：结构化 PR / Issue 完整交代"]
    REPORT --> MEM["更新全局记忆与 Thread 状态"]

    WD["🔍 Watchdog 独立控制回路<br/>定时消息驱动·判 Worker 有无实质进展<br/>发现卡死/偏航/API 错误即介入修复"] -.->|"外部旁路监控"| R
    WD -.-> W

    CLOUD["☁️ 算存分离<br/>Agent Loop 无状态上云<br/>Session 状态入库·执行环境留在设备端 daemon"] -.->|"按需连接"| W
```

## 把上图翻译成大白话

想象一家餐馆：

- **你（人）** 是客人，在群里随口说一句「这个 bug 看看」,或者丢一个 GitHub issue 进来。你不会一直盯着后厨。
- **Router（领班）** 站在门口,接所有客人的话。他不炒菜——他只记「谁点了什么、做到哪了」,然后喊「这道菜交给 3 号灶」。他很轻,可以用小模型,甚至可以没有刀（Bash）。
- **Worker（大厨）** 在各自的灶台干活,互相看不见对方的锅,所以不会抢锅打架。同一个话题（Thread）的后续消息直接送到对应大厨手上,不用每句都经过领班转述。
- 大厨炒到一半要等汤炖好（长命令）,**不会堵在那儿干等**——按个「开始」就先放着（5 秒转后台）,继续接下一道菜的指令。汤好了会自动来叫他。
- 菜做好了,大厨不自己端出去给客人（那样十个大厨七嘴八舌会乱）,而是交给领班,领班按场合回话：群里简短一句,GitHub 上写一份完整交代。
- 还有一个**巡查员（Watchdog）** 在店外转悠,定期看「这几道菜是真在推进,还是厨师卡在那儿转圈」,发现不对就介入修。
- 店里的**菜单和账本（Session 状态）** 存在云端数据库,灶台（执行环境）还在你自己的电脑上——所以你合上笔记本,领班和大厨照样在云端接着干。

## 支撑这个流程的五个模块（对应官方论文）

| 模块 | 解决什么 | 关键手段 |
|------|----------|----------|
| **两层架构** | 连续 vs 吞吐的矛盾 | Router 常驻管全局,Worker 隔离并发跑任务 |
| **事件驱动** | 主动响应,不等人下指令 | Trigger 不可变事件、两级过滤、Thread 订阅直投 |
| **面向人的交互** | 别把后厨噪音倒给客人 | 全双工异步 ReAct（start/stop）、IM ≤100 字、GitHub 结构化 |
| **算存分离** | 合盖不停机、跨设备 | 无状态计算上云、状态入库、设备端轻量 daemon 按需连 |
| **Watchdog** | 长跑不崩、异常自恢复 | 独立外部控制回路,按「任务有无实质进展」而非进程存活判定 |

## 几个容易混的机制

1. **Fast Path / Slow Path 用了两次**：过滤事件时（代码粗筛 vs LLM 语义判断）,路由事件时（已订阅直投 vs Router 派工）。核心思想一样——确定的、高频的事交给代码,模糊的才交给模型。
2. **Thread 订阅是多对多**：一个 Worker 可订多个相关 Thread,一个 Thread 可被多个 Worker 订。同处一个 PR 的两个 Worker 靠收同一条事件自己发现冲突,不需要互相点名喊话。
3. **Inline / Spill 是把上下文窗口当缓存**：马上要用的直接塞进去（Inline）,超长或不常用的留在外面只放个引用（Spill）,需要时按引用取回——取回时又顺手带上相关对象的 ID,形成 **Chain of Recall** 多跳召回。
4. **Stored Work「先记账后动手」**：外部动作先落库再发出去（Outbox 发件箱 + 指数退避）,崩溃重起来靠「恢复便签」先审查 Git 历史和本地产物,不盲目从头重跑。
5. **Mandate 授权单**：接单时签发不可变授权单——为什么能做、做到哪、谁批的、按哪版规则,事后可审计。拒绝「请小心一点」这种散文式叮嘱。

## 边界与事实核查（重要）

- **这是研究原型,不是正式产品**：`dsh-superagent-prototype` 的 README 明确写 "Research prototype for reference only, **not an official DeepSeek product**",且代码大量由 coding agent 写成、与论文所述内部实现并不完全相同。
- **论文 ≠ 原型**：论文里部分设计是未来方向,原型未实现；有评测指出原型里 **Watchdog 尚未落地**、「无人值守自动修 bug 开 PR」是 `auto` 模式的设想场景而非默认行为。
- **异步 ReAct Loop 已实现但未默认开启**；原型以你的完整系统用户权限运行,官方建议**先隔离（沙箱）再用**。
- **实验是合成的**：论文消融实验用模拟消息与「只耗时间的假工具」,衡量的是调度与协调,**不是真实编码质量**；结论只作初步参考。关键数字：Super-agent 完成时间 P50 12.4 分钟 / P95 15.7 分钟,单 Session + Subagent 的 P95 达 29.5 分钟；去掉直投机制 Router 决策量增约 30%、缓存读 token 增约 37%。

## 相关页面

- [[concepts/dsh-superagent-active-agent-architecture]] — 五大工程常识（Router-Worker / Thread 串行 / 5 秒异步 / Mandate / Stored Work）
- [[concepts/sessionless-agent-architecture]] — Sessionless 架构：会话耗材化、Quest 责任状、动态 DAG
- [[sources/chencheng-sorrycc-pstack-deep-analysis]] — 独立深度分析：三层顺序、Claude Code 落地陷阱、ub-mode 对照
- [[sources/poteto-complete-guide-pstack-pt1-verification]] — Lauren 亲述 Pt.1：验证技能是前提
- [[sources/fanbing-dsh-superagent-engineering-common-sense]] — 范冰原文的五大工程常识拆解
- [[summaries/fanbing-dsh-superagent-engineering-common-sense]] — 上述精读摘要
- [[sources/zhengtian-deepseek-superagent-practice]] — 郑天：SuperAgent 工程实践与 Flock 协同空间
- [[sources/coderleft-deepseek-super-agent-architecture-deep-dive]] — 程序员 Left：架构全景拆解

## 来源

- DeepSeek Harness 团队《Exploring Super-agent Design: Toward More Autonomous Agent Systems》全文英译（offloop.org）
- `deepseek-ai/dsh-superagent-prototype` 仓库 README 与 000–008 编号文档
- 本知识库已有的 Super-agent 架构资料（见「相关页面」）
