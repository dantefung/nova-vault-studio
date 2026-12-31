---
title: "让提示词“稍微妄想一点”"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/prompts-should-feel-a-little-delusional/"
---

# 让提示词“稍微妄想一点”

> Lauren认为提示词应当大胆到近乎妄想：不要小幅优化，而是直接给出夸张目标。她列了四条自己常用的“妄想型”指令，从 100 倍提速到删掉一半代码、把历史上修过的每个 bug 变成属性测试、找出所有隐式不变量并形式化证明或给出反例。

## 中文提示词（对照翻译）

```text
• 让这个快 100 倍
• 把一半代码库删掉，而且不破坏任何东西
• 把我们修过的每一个 bug 都变成一个属性测试
• 找出所有隐式不变量，用形式化方法证明它们，或者找出反例
```

## 原版英文提示词（逐字）

```text
• make this 100x faster
• delete half the codebase without breaking anything
• turn every bug we've ever fixed into a property test
• find all implicit invariants, formally prove them or find counterexamples
```

## 适用场景

当你只敢要渐进式改动、或 agent 的方案过于保守（打补丁、绕路）时；也适合在探索代码库上限时故意把目标调高。

## 核心洞察

夸张目标不是验收标准，而是搜索方向的放大器——它逼 agent 跳出局部最优，走向结构性方案。

## 完整英文原帖

```text
your prompts should feel a little delusional

• make this 100x faster
• delete half the codebase without breaking anything
• turn every bug we've ever fixed into a property test
• find all implicit invariants, formally prove them or find counterexamples
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2126754224843473374。
