---
title: "两条核心原则：质疑前提、测行为不测实现"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/two-core-principles-attack-the-premise-test-behavior-not-implementation/"
---

# 两条核心原则：质疑前提、测行为不测实现

> 0.15.0 主要做 token 优化（按会话加载的 skill 数量可省 3-11%）、去掉多余分号和破折号以免 skill 成为坏示范、清理客套话，并新增两条原则：attack the premise（源自 agent 从不质疑前提的问题）、test behavior, not implementation（减少 agent 写的无用测试）。用 /poteto-mode 时原则会自动按需加载，也可以 /principle-... 按需调用。

## 中文提示词（对照翻译）

```text
• 攻击前提：受 @VictorTaelin 最近关于「agent 从不质疑前提」的经历启发
• 测试行为，而不是实现：能减少 agent 写出来的那堆没用的测试
```

## 原版英文提示词（逐字）

```text
• attack the premise: inspired by @VictorTaelin's recent experience with agents never questioning the premise
• test behavior, not implementation: helps reduce the number of useless tests agents write
```

## 适用场景

写自己的 skill/规则时借鉴措辞；或 agent 盲目接受错误前提、爱写实现细节测试时。

## 核心洞察

连标点和客套话都会被 agent 模仿：skill 本身必须长成你希望 agent 输出的样子。

## 完整英文原帖

```text
pstack 0.15.0 is here! this release contains mainly token usage improvements (between 3 to 11% savings depending on how many skills are loaded by pstack in your session), removing some stray semicolons and emdashes so pstack skills aren't a bad influence, and lots of mannered prose removals (thanks Anthropic for the guide!), along with 2 new principles:

• attack the premise: inspired by @VictorTaelin's recent experience with agents never questioning the premise
• test behavior, not implementation: helps reduce the number of useless tests agents write

if you use /poteto-mode these principles should just be loaded automatically when needed, but you can always invoke on demand as well by autocompleting /principle-...

https://x.ai/bot/plugin/9717366
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2097380152703615396。
