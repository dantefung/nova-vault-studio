---
title: "/statechart 稳定版"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/statechart-goes-stable/"
---

# /statechart 稳定版

> /statechart 在 pstack v0.15.36 稳定：最好与 /create-formal-verification-skill 组合，抽象建模状态机和分布式系统来抓 bug。skill 内含一个迷你 TLC 编译器（解析、下沉到小型 IR、后端输出 mmd 语法）；也可以让 agent 用任意风格画图，skill 会指向 pele.run（主题化能力强，能做蓝图、手绘百科插图等）。她用它抓到了两个真 bug。

## 中文提示词（对照翻译）

```text
pstack v0.15.36 里的 /statechart skill 已经转正、可以放心用了！它最好和 /create-formal-verification-skill 搭配，用来抽象地建模状态机和分布式系统、找出 bug。

如果你愿意，还可以让 agent 用任意风格出图；这个 skill 会引导它使用 https://pele.run/ ，它的主题化能力很强，所以你完全可以做成蓝图、手绘百科插图之类的风格
```

## 原版英文提示词（逐字）

```text
the /statechart skill in pstack v0.15.36 is now stable and ready for use! it's best combined with /create-formal-verification-skill to abstractly model state machines and distributed systems to find bugs.

if you want you can also ask your agent to create charts in whatever style you like, the skills tells it to use https://pele.run/ which is very themeable so you can make blueprints, hand drawn encyclopedia illustrations or whatever you like
```

## 适用场景

需要把隐式状态机画出来给人看、或想用 TLA+ 找状态机 bug 时。

## 核心洞察

图不只是文档：它是把代码里的隐式状态显式化、从而缩小评审面的工具。

## 完整英文原帖

```text
the /statechart skill in pstack v0.15.36 is now stable and ready for use! it's best combined with /create-formal-verification-skill to abstractly model state machines and distributed systems to find bugs.

the skill contains a mini tlc compiler that parses, lowers to a small IR, and has a backend that outputs mmd syntax. if you want you can also ask your agent to create charts in whatever style you like, the skills tells it to use https://pele.run/ which is very themeable so you can make blueprints, hand drawn encyclopedia illustrations or whatever you like

here's a chart of the /statechart skill and 2 real bugs i just found. try it out and let me know what you think!
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2115880102601101414。
