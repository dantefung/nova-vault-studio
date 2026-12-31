---
title: "验证闭环是 agentic loop 的入口"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/verification-is-the-entrypoint-into-the-agentic-loop/"
---

# 验证闭环是 agentic loop 的入口

> 让 agent 写出更正确的代码，第一步是验证：给它自己验证工作的能力，最常见的形式是像真实用户一样运行并交互（CLI / API / UI 都行）。目标是让它产出某种能证明三件事的产物——工作是对的、符合你的意图、并且比读整个 PR 更容易评审（UI 工作通常是视频和截图）。相比之下，skill 包都只是可选的加成。

## 中文提示词（对照翻译）

```text
这就是进入你最基本 agent 循环的入口：验证。它的意思是给你的 agent 自我验证工作的能力，最常见的方式就是像真实用户那样真的把它跑起来、跟它交互。不管你的界面是 CLI、API、UI 还是别的什么，你都应该从这里开始，这样 agent 才能闭上这个环。

要点在于：让 agent 产出某种证据（artifact），让你自己相信它的活儿——一是工作是正确的，二是符合你的本意，三是比通读整个 PR 更容易审。对 UI 工作来说，通常就是一个视频和/或几张截图。
```

## 原版英文提示词（逐字）

```text
this is the entrypoint into your most basic agentic loop: verification. it means giving your agent the ability to verify its own work, most commonly by actually running and interacting with it like a real user would. whether your interface is a cli/api/ui/whatever, you want to start here so that your agents can close the loop.

the point is to give yourself confidence in the agents' work by them producing some kind of artifact that proves that 1) that the work is correct, 2) that it matches what you intended, and 3) is easier to review than reading the whole PR. most commonly this would be a video and/or screenshots for UI work.
```

## 适用场景

刚开始让 agent 自主干活时；这是最小可用的 agent 闭环，优先级高于任何 skill 包。

## 核心洞察

先有闭环再谈自主：验证产物同时承担“正确性证据”和“评审界面”两个角色。

## 完整英文原帖

```text
okay now that we're past that tired discussion, let's talk about how we get agents to write more correct code (note: this won't mean the code will be Good, but it should at least work)

this is the entrypoint into your most basic agentic loop: verification. it means giving your agent the ability to verify its own work, most commonly by actually running and interacting with it like a real user would. whether your interface is a cli/api/ui/whatever, you want to start here so that your agents can close the loop. if you want you can even have your agents model the problem in TLA+ and attempt to verify if you have things like state machine bugs.

the point is to give yourself confidence in the agents' work by them producing some kind of artifact that proves that 1) that the work is correct, 2) that it matches what you intended, and 3) is easier to review than reading the whole PR. most commonly this would be a video and/or screenshots for UI work.

everything else like skill packs are really bonus and optional, all you need is a way for your agents to verify their own work to start using them more autonomously. some caveats are that not all domains can be verified easily yet, and that verification is just approximation and can still be wrong. it's no different than trusting that a human actually ran the code they wrote and trusting it

so start here!
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2109436202554372476。
