---
title: "刚接手陌生模块或线上一团乱麻的 Bug，不想让 AI 上来就瞎改一通"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/fix/unfamiliar-code/"
---

陌生代码库 /how · /why · /teach · /recall Fix Root Causes · Guard the Context Window
# 刚接手陌生模块或线上一团乱麻的 Bug，不想让 AI 上来就瞎改一通

先只读、后动手；先机制（/how）、再历史（/why）、最后要求说服你「修的是根因而不是表象」（/teach），把排查和改代码拆成两步。
```
use /how first to understand how this initialization works. then use /why to figure out why it broke recently.
```

## 对应的 pstack 技能

/how · /why · /teach · /recall
 [pstack 官方仓库 ↗](https://github.com/cursor/plugins/tree/main/pstack)
## 背后原则

Fix Root Causes · Guard the Context Window

## 其他翻车场景

* [需求太乱、信息太杂，怕 AI 理解歪了白干一小时](vague-intent.md)
* [叫 AI「优化一下」或「重构一下」，它只敷衍改了两三行](timid-output.md)
* [心里大概知道想要什么体验，但专业词匮乏、怎么描述 AI 都做不到位](cant-name-it.md)
* [AI 嘴上说「已修复 / build passed」，一跑全是幻觉和假提速](fake-success.md)

非官方整理。原版提示词逐字摘录自  [pstack Official Guide (10-recipes-and-pitfalls.md)](https://github.com/cursor/plugins/blob/main/pstack/docs/guide/10-recipes-and-pitfalls.md) 。
