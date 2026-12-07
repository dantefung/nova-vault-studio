---
title: "zujingpgg 推荐：David Boyne 事件驱动架构 fundamentals"
date: "2026-12-05"
source: "X/Twitter"
author: "@zujingpgg"
url: "https://x.com/zujingpgg/status/2129164370135654883"
---

# zujingpgg 推荐：David Boyne 事件驱动架构 fundamentals

> 做异步系统必存长文推荐：AI 时代应轻量化、能少接中间件就少接（很多时候 SQLite 就够）；但不管传统异步还是 Agent 工作流，走到事件解耦跑半年后一样遇到「谁生产什么事件、谁消费」的黑盒问题。EventCatalog 作者、前 AWS 工程师 David Boyne 把近十年踩坑经验压成三件事，全是工程边界。附原文与大量资源。

<!-- more -->

我认真读了两遍，这篇绝对是做异步系统的开发者必存的一篇长文。

AI 时代本来就该以轻量化为主，能少接中间件就少接，很多时候一个 SQLite 就能扛下大部分活；

但不管是传统异步还是现在折腾 Agent 工作流，只要走到事件解耦这一步，跑半年后一样会遇到“谁生产了什么事件、谁在消费”的黑盒问题。

EventCatalog 作者、前 AWS 工程师 David Boyne 把近十年踩坑经验压成了三件事，没有虚概念，全是工程边界，建议先收藏再慢慢啃。

I've been diving deep into event-driven architecture for almost a decade now.

If you want to learn it, here are some of my fundamentals with a ton of resources to help you. https://x.com/i/article/2128759617240911872

## 相关页面


