---
title: "让 agent 报出它用了哪条原则"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/make-the-agent-name-the-principles-it-used/"
---

# 让 agent 报出它用了哪条原则

> pstack 最耐久的部分是工程原则：10-20 行的极短 skill，把好实践蒸馏成核心。随着模型变强，她预期大多数 skill 会压缩成短原则或工作流。/poteto-mode 里有一份原则索引，并要求 agent “在回复里说出每条影响了决策的原则，以及它具体改变了哪个选择”，所以回复末尾常出现 Principles Named or Used。原则多来自她今年纠正 agent 的会话，也可以用 /principle-`<name>` 单独调用。

## 中文提示词（对照翻译）

```text
在你的回复里，点名塑造了每个决策的原则，以及它具体改变了哪一个选择
```

## 原版英文提示词（逐字）

```text
In your reply, name each principle that shaped a decision and the specific choice it changed
```

## 适用场景

想让 agent 的决策可审计、或想把团队隐性标准显式化时；写自己的 skill 时也可借用这句。

## 核心洞察

让 agent 报出所用原则，等于给它一个自我解释的接口，也给你一个审计它判断链的抓手。

## 完整英文原帖

```text
perhaps one of the most durable parts of pstack are its engineering principles: very concise skills (~10-20 loc) that distill down good practices into its core.

as models get smarter, i expect most of pstack skills to compress into short principles or workflows (a generic list of steps) and that i will be able to delete a few of them.

how it works is that /poteto-mode contains a short index of available principles and tells agents "In your reply, name each principle that shaped a decision and the specific choice it changed." this is why you'll often see a Principles Named or Used section at the end of the agent's response

many of these principles were extracted from my sessions correcting agents since the start of this year. some are inspired by problems i see people talk about, like Attack the Premise, inspired by @VictorTaelin's post https://x.com/VictorTaelin/status/2096273196412498057

you can also use the principles as skills if you want greater control, by invoking /principle-`<name>`

https://github.com/cursor/plugins/blob/main/pstack/docs/guide/08-principles.md
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2110496830429839869。
