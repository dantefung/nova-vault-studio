---
title: "对抗式 Review 往往浪费 Token，不如做实证 + 形式化验证"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/adversarial-reviews-mostly-waste-tokens-next-to-empirical-and-formal-ver/"
---

# 对抗式 Review 往往浪费 Token，不如做实证 + 形式化验证

> Lauren 反思了此前频繁使用的对抗式代码审查（/interrogate），认为抽象层面的代码审查很容易让 Agent 陷入吹毛求疵和过度防御，把同样 Token 投入到实证运行验证与形式化验证价值高得多。

## 中文提示词（对照翻译）

```text
也许是个会被骂的观点，但我现在认为对抗式 review 大部分是浪费 token。把这些 token 花在「实证 + 形式化验证」上要好得多。
```

## 原版英文提示词（逐字）

```text
maybe a hot take but i now consider adversarial reviews mostly a waste of tokens. far better to use those tokens on empirical combined with formal verification.
```

## 适用场景

当你想让多个 Agent 互相挑刺评审抽象方案或 diff，却发现产出全是低价值 nitpick 时。

## 核心洞察

把审查 Token 从「口水式对抗 Review」转移到「可运行的实证验证 + 形式化验证」，让现实和数学而不是修辞来裁判。

## 完整英文原帖

```text
maybe a hot take but i now consider adversarial reviews mostly a waste of tokens. far better to use those tokens on empirical combined with formal verification. i have updated pstack to use the interrogate skill less, and eventually i think i may remove it altogether

i have found very little value with code review in the abstract, agents tend to just get lost in the nitpicks and yagnis
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2117437607940681849。
