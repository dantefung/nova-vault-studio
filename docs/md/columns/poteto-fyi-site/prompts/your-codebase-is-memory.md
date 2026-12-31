---
title: "你的代码库就是记忆"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/your-codebase-is-memory/"
---

# 你的代码库就是记忆

> 反驳“slop 是发生在自己身上的事”的无力感：你是软件工程师，你教会了沙子思考，现在却说无能为力？穿透噪音只需要两件事——给 agent 自我验证的能力；以及“你的代码库就是记忆”。agent 喜欢扩展已经存在的东西，所以你观察到的每一个坏模式和坑都必须变成约束，否则会像病毒一样被复制；更好的方向是重构到这些反模式在类型/框架层面不可能出现。

## 中文提示词（对照翻译）

```text
先别管什么规则和 skill，这些以后再加。

对，你的代码库就是 agent 记忆的一种形式！agent 很喜欢在已有东西上做扩展。所以你见过的每一个小毛病、每一处让你别扭的地方、你从 agent 身上观察到的每一个错误和糟糕模式，都必须变成一条约束；否则 agent 会像病毒一样在你的代码里一遍遍重复这些错误。然后你继续观察、继续重复这个过程，直到你的代码库被锁得足够紧，紧到即使上下文很少的 agent 也能一次给出高质量 PR。

更好的方向是重构/重写代码，让 agent 反模式在范畴上不可能发生。善用类型系统，选那些能缩小架构搜索空间的库/框架，或者干脆像我们给 Grok Bot 做的那样，自己造一个框架，设计出高质量的原语和经过深思熟虑的 API
```

## 原版英文提示词（逐字）

```text
forget rules and skills. you can add those later.

yes, your codebase is a form of memory to agents! agents love extending what already exists. so every nit and every annoyance you've ever seen, every mistake and bad pattern you observe from agents, needs to turn into a constraint, or the agents will just keep repeating those same mistakes like a virus in your code. then you keep observing and repeating this process until your codebase is locked down enough that even agents with little context can one shot a high quality PR.

an even better direction is to refactor/rewrite your code such that agent anti-patterns become categorically impossible. use type systems to your advantage, use libraries/frameworks that reduce the architectural search space, or heck, create your own framework like we did for grok bot and design high quality primitives and well thought out APIs
```

## 适用场景

反复纠正 agent 同类错误时；或需要向团队解释“为什么架构比提示词重要”时。

## 核心洞察

代码库是 agent 的长期记忆：你对它的每一次纵容，都会被下一个 agent 复读。

## 完整英文原帖

```text
something that keeps bothering me is how some people see slop as something that is happening to them, like they're some kind of helpless bystander powerless to do anything about it

excuse me but you are a software engineer, you literally learned how to make sand think and make computers do your bidding?! and now you can't do anything about it? please

the 2 things you should know to cut through all the noise:

1. you need to give your agent a way to verify its own work (i just posted about this so won't rehash)
2. your codebase is memory

the 2nd is not new either, we have always had lint rules, compilers with good diagnostics and strong type systems, LSPs, etc to help us write better code. there is no difference when agents write the code instead, you just need more of them, and stronger ones.

forget rules and skills. you can add those later.

yes, your codebase is a form of memory to agents! agents love extending what already exists. so every nit and every annoyance you've ever seen, every mistake and bad pattern you observe from agents, needs to turn into a constraint, or the agents will just keep repeating those same mistakes like a virus in your code. then you keep observing and repeating this process until your codebase is locked down enough that even agents with little context can one shot a high quality PR.

an even better direction is to refactor/rewrite your code such that agent anti-patterns become categorically impossible. use type systems to your advantage, use libraries/frameworks that reduce the architectural search space, or heck, create your own framework like we did for grok bot and design high quality primitives and well thought out APIs
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2109699980248408574。
