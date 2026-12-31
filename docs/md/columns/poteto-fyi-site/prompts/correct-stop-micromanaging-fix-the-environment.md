---
title: "/correct：别微观管理，去改环境"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/correct-stop-micromanaging-fix-the-environment/"
---

# /correct：别微观管理，去改环境

> 与其微观管理 agent，不如修正塑造它行为的环境。pstack 0.15.9 的 /correct 会在你反复纠正同类错误时找出模式，并用架构、类型和检查来根治。她把快速流入的 commit 比作随意生长的盆景：不要顺从混乱，而要用正确的约束有意修剪。附一段 /poteto-mode 提示词：新建 Project agent，用 /correct 和 /architect 翻历史 commit 找最常见的坑（代码质量、性能、bug），必要时用 /recall 找过去对话，自己用原型回答开放问题而不是等你答复，带真实数据回来给方案，批准后再按 stack 或 autopilot playbook 执行。

## 中文提示词（对照翻译）

```text
/poteto-mode 创建一个新的 Project agent，重构并重新设计我的仓库架构，让它对 agent 更友好。它应该同时用 /correct 和 /architect 两个 skill，翻查历史提交，找出 agent 最常踩的坑——不管是代码质量、性能还是 bug。如果有必要，还可以用 /recall skill 找回过去的对话作为上下文。它应该先给我一份高层方案让我审。它自己的疑问要靠做原型来回答，而不是甩给我。等我批准方案后，用 stack 或 full autopilot playbook（问我要哪个）来执行
```

## 原版英文提示词（逐字）

```text
/poteto-mode create a new Project agent to refactor and rearchitect my repo so that our architecture is more agent friendly. it should use both the /correct and /architect skill to look through past commits and find the most common pitfalls that agents fall into, whether its with code quality, performance, or bugs. if relevant you can also use the /recall skill to find past conversations for context. it should make a high level plan for me to review. it should also answer its own open questions by prototyping rather than defer to me. come back to me with a plan backed by real data. once i approve the plan, use either the stack or full autopilot playbook (ask me which i want) to execute
```

## 适用场景

同一个错误被纠正到第三次时；或想系统性重架构一个对 agent 不友好的仓库时。

## 核心洞察

每一次纠正都应该转成一次环境改造，否则你会永远纠正下去。

## 完整英文原帖

```text
it's easy to fall into the trap of micromanaging your agents instead of correcting the environment that shapes its behavior.

pstack 0.15.9 now ships a new /correct skill: if you keep correcting agents for the same mistakes, it finds the pattern and fixes it with architecture, types, and checks.

i like to imagine that commits rapidly flowing into the codebase are like a bonsai tree rapidly growing in whatever direction it pleases. what you want to do is not to give in to the chaos, but tame it intentionally with the right constraints

0.15.9 also has improvements to:
• /architect: now includes instructions on designing agent friendly architecture
• a new /benchmark-checklist skill based on @brendangregg's benchmarking checklist

here's a prompt you can give to grok bot to start architecting a better codebase with pstack:

/poteto-mode create a new Project agent to refactor and rearchitect my repo so that our architecture is more agent friendly. it should use both the /correct and /architect skill to look through past commits and find the most common pitfalls that agents fall into, whether its with code quality, performance, or bugs. if relevant you can also use the /recall skill to find past conversations for context. it should make a high level plan for me to review. it should also answer its own open questions by prototyping rather than defer to me. come back to me with a plan backed by real data. once i approve the plan, use either the stack or full autopilot playbook (ask me which i want) to execute
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2106542593656111276。
