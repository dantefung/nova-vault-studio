---
title: "ShiJie Xie：MiniMax Code Bunny 系统架构图——事件驱动 Always-On Harness 的设计五问"
date: "2026-12-25"
source: "X/Twitter"
author: "ShiJie Xie (@Shijie_MiniMax)"
url: "https://x.com/Shijie_MiniMax/status/2136271293553197533"
coverImage: "../images/shijieminimax-code-bunny-event-driven-harness/001.jpg"
---

# ShiJie Xie：MiniMax Code Bunny 系统架构图——事件驱动 Always-On Harness 的设计五问

> MiniMax Code Bunny 的系统架构图（一张大图）。作者抛出五个设计问题：①如何基于事件驱动设计一个 always-on 的 harness 系统？②如何协调派发任务 Agent 并核对？③如何在一个对话中无端对话从而实现类似无限上下文的效果？④如何做主动性？⑤如何复用用户的上下文并持续沉淀？。引用块（作者此前 Bunny 背景帖）：模型可以无限扩展，人的注意力不能。介绍在 @MiniMax_Code 构建 Always-On 的 AI 工作管家 Bunny 的背景和核心机制：1. Inbox / Outbox 的事件驱动常驻底座；2. 异步软线压缩 + 持久状态层解耦；3. 协调模型与两步交付验收；4. 克制的主动性。核心洞见：人机协作的真正瓶颈不是模型能力，而是人的注意力；把「主动性」做成克制的、事件驱动的、可验收的行为，而不是无脑抢活。

<!-- more -->

MiniMax Code Bunny 的系统架构图

如何基于事件驱动设计一个 always-on 的 harness 系统？如何协调派发任务 Agent 并核对？如何在一个对话中无端对话从而实现类似无限上下文的效果？如何做主动性？如何复用用户的上下文并持续沉淀？

如果你对这些感兴趣，请看大图😋

> 模型可以无限扩展，人的注意力不能。
>
> 介绍下我们在 @MiniMax_Code 构建 Always-On 的 AI 工作管家 Bunny 的背景和核心机制：
>
> 1. Inbox / Outbox 的事件驱动常驻底座
> 2. 异步软线压缩 + 持久状态层解耦
> 3. 协调模型与两步交付验收
> 4. 克制的主动性
>
> — ShiJie Xie (@Shijie_MiniMax)，[Bunny 背景帖](https://x.com/Shijie_MiniMax/status/2135958034560291222)；[Bunny 机制详解](https://x.com/i/article/2135738238363181056)

![](../images/shijieminimax-code-bunny-event-driven-harness/001.jpg)

## 相关页面

- [[sources/barret-super-agent-prompt-proactive-perception-inbox-outbox-l5]]
- [[sources/jasonbuildai-pi-18-agent-harness-architecture]]
