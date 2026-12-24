---
title: "纳米AI：AI Agent 底层架构学习路线图——10 个板块复盘（左半已学完 5 个，右半待学 5 个）"
date: "2026-12-24"
source: "X/Twitter"
author: "纳米AI (@antiAIvo)"
url: "https://x.com/antiAIvo/status/2135932866857140408"
coverImage: "../images/antiAIvo-agent-learning-roadmap-10-modules/001.jpg"
---

# 纳米 AI：AI Agent 底层架构学习路线图——10 个板块复盘（左半已学完 5 个，右半待学 5 个）

> 一直在学习 AI Agent 的底层实现、想把整套架构摸一遍，把完整学习路线整理成一张图并复盘进度。左半边 5 个核心板块基本已学完：①主循环引擎（照 DeepSeek Harness 源码，看懂插件和工具循环）②多 Agent 编排（搞懂父子隔离、Spawn/Fork 和级联中止）③沙箱隔离（结合 Linux 机制，看清 OS 级隔离与权限边界）④上下文工程（一路反推到 Transformer 注意力稀释和长文变钝）⑤记忆系统（当前在学：拆完四层架构、Wiki 和离线 Dreaming）。接下来要学的是右边偏生产落地的 5 个板块：下一站先看评测与可观测性（怎么量化 Agent 效果），后面依次补齐权限审批护栏、规划编排、Skills/MCP 协议，以及 Prompt Caching 和模型路由这类成本与延迟优化。走到一半最大的感受：因为有后端经验，学起来相对容易——进程隔离、写日志、ETL、缓存分层更像在复习以前的知识，只是外面包装了一层 Agent 新概念；但真想理解得够深入、看透 Agent 里的各种瓶颈到底卡在哪，光靠后端还不够，还得顺着往深补很多 LLM 底层知识。

<!-- more -->

这段时间一直在学 AI Agent 的底层实现，想把整套架构模一遍

今天把完整的学习路线整理成了这张图，顺便复盘一下进度

目前左半边 5 个核心板块基本已经学完：

1. 主循环引擎：照着 DeepSeek Harness 源码，看懂插件和工具循环
2. 多 Agent 编排：搞懂父子隔离、Spawn/Fork 和级联中止
3. 沙箱隔离：结合 Linux 机制，看清 OS 级隔离和权限边界
4. 上下文工程：一路反推到 Transformer 注意力稀释和长文变钝
5. 记忆系统（当前在学）：拆完四层架构、Wiki 和离线 Dreaming

接下来要继续学的，是右边偏生产落地的 5 个板块：

下一站准备先看评测与可观测性，搞明白怎么量化 Agent 效果

后面再依次补齐权限审批护栏、规划编排、Skills/MCP 协议

以及 Prompt Caching 和模型路由这类成本与延迟优化

走到一半最大的感受是，因为有后端经验，学起来其实相对容易

像进程隔离、写日志、ETL 和缓存分层，更像在复习以前的知识

只是外面包装了一层 Agent 的新概念

当然，真想理解得够深入，看透 Agent 里的各种瓶颈到底卡在哪

光靠后端还不够，还得顺着往深了补很多 LLM 底层知识

先把手头的记忆专题收尾，后面继续把右边剩下的板块一块块学完。

![](../images/antiAIvo-agent-learning-roadmap-10-modules/001.jpg)

## 相关页面

- [[sources/leaf-sanren-personal-knowledge-base-harness]]
