---
title: "禁掉注释，用 /no-comments 除草"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/ban-comments-and-weed-them-out-with-no-comments/"
---

# 禁掉注释，用 /no-comments 除草

> 禁掉并删除几乎所有代码注释：注释是 agent 的逃逸舱，一条解释临时 workaround 的注释会像杂草一样迅速蔓延，很快整个代码库都是 hack 和过期注释。/no-comments 会挑出无用注释（保留真正该存在的，比如解释浏览器怪癖），并从第一性原理上解决它们。附一段可直接给 @bot 的提示词：建一个 project agent，用 /poteto-mode 起 /swarm 跑 /no-comments 找出可剪的注释，回来给一份高层计划，区分哪些 workaround 该用重构解决、哪些可以直接删。

## 中文提示词（对照翻译）

```text
创建一个 project agent，用 /poteto-mode 拉起一个 /swarm 去调用 /no-comments，找出我这个仓库里可以剪掉的没用的代码注释。回来时给我一份高层方案：哪些临时凑合的做法更适合用重构解决，哪些可以直接删掉
```

## 原版英文提示词（逐字）

```text
create a project agent that uses /poteto-mode to spawn a /swarm to use /no-comments and identify useless code comments we can prune in my repo. come back with a high level plan of which of these workarounds would be best solved by refactoring and which we can straight up delete
```

## 适用场景

代码库里 workaround 注释开始变多、或 agent 频繁用注释为自己的 hack 开脱时。

## 核心洞察

注释让 agent 可以用文字为劣质实现开脱；把“想解释”的冲动转成改名或测试。

## 完整英文原帖

```text
ban and delete most if not all code comments!

agents love copying what already exists. a seemingly harmless comment explaining some temporary workaround is one of the worst viruses you can have in your codebase. like a weed it'll spread quickly as a tool for agents to quickly get their job done. before you know it, your codebase is overrun with hacks and stale comments. just one more workaround bro

you can use pstack's /no-comments skill as a weedkiller. it'll seek out useless comments while keeping the ones that actually should exist (like explaining a browser quirk), and figure out how to solve them on a first principles basis

here's a prompt you can try asking @bot:

create a project agent that uses /poteto-mode to spawn a /swarm to use /no-comments and identify useless code comments we can prune in my repo. come back with a high level plan of which of these workarounds would be best solved by refactoring and which we can straight up delete

https://x.ai/bot/plugin/9717366
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2110149626133438732。
