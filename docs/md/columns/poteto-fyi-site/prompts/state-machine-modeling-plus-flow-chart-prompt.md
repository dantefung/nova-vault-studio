---
title: "状态机建模 + 流程图提示词"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/state-machine-modeling-plus-flow-chart-prompt/"
---

# 状态机建模 + 流程图提示词

> 一条可以直接抄的提示词：用 /create-formal-verification-skill 给这些状态机建模，一个子系统一个 skill；再用 /statechart 可视化最重要的用户流程。两个 skill 都在 pstack 里。

## 中文提示词（对照翻译）

```text
用 /create-formal-verification-skill 给这些状态机建模，每个子系统一个 skill。再用 /statechart 把我最重要的用户流程可视化出来
```

## 原版英文提示词（逐字）

```text
use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows
```

## 适用场景

系统里有并发/状态机、bug 难以复现时；或想先看懂用户流程再动代码时。

## 核心洞察

一个子系统一个验证 skill，让模型检查的粒度与架构边界对齐。

## 完整英文原帖

```text
try this next “use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows”

both skills are in pstack

https://github.com/cursor/plugins/tree/main/pstack
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2119521036660314339。
