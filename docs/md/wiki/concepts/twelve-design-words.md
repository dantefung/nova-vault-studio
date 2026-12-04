---
title: "12 个改变软件设计的词"
date: "2026-12-05"
source: "整合自 sources/poteto-12-words-change-how-you-build-software.md 与 sources/dotey-12-words-explained-by-name-you-can-ask.md"
url: ""
---

# 12 个改变软件设计的词

> lauren（@poteto）列、dotey 逐词拆的 12 个术语，横跨**游戏手感、界面体验、系统可靠**三个领域。核心主张：**好体验多半早就有名字，叫得出名字，才要得到**——AI 虽听得懂大白话，但你说出术语，才能精确召唤一整套设计意图。

<!-- more -->

## 一句话定义

一组把「模糊体验诉求」翻译成「可直接对 AI 下需求」的精确词汇表：命名让意图可复现，也让 AI 一次性理解你想要的到底是哪一种手感/界面/系统行为。

## 游戏手感三词

| 词 | 含义 | 例子 |
|---|---|---|
| Coyote Time | 按人真实会怎么操作来设计，而不是按规则里他们应该怎么做 | 刚发出的邮件还能撤回 |
| Hitstop | 在刚好发生的那一瞬停一下，动作才会被感觉到 | 付款成功时的震动 |
| Impact Frame | 用一帧完全不同的画面把重点标出来 | 截图白闪、真正紧急时的红条 |

## 界面体验五词

| 词 | 含义 | 例子 |
|---|---|---|
| Perceived Latency | 人用眼睛判断快慢，不是秒表；同样等两秒，空白转圈觉得慢、有进度觉得快 | 进度条比 spinner 体感更快 |
| Optimistic UI | 能稳妥猜到结果就先显示成功，失败再悄悄撤回 | 点赞立刻亮心、消息先发出去 |
| Graceful Degradation | 坏了只丢坏的那一块，别整页挂掉 | 推荐挂了，片子还能播 |
| Progressive Disclosure | 先给大多数人要用的两样，复杂功能等点开再露 | 见 [[patterns/progressive-disclosure]] |
| Information Scent | 人会点看起来最接近目标的词，不是你心里的分类 | 想退款点「退货退款」而非「解决方案」 |

## 系统可靠四词

| 词 | 含义 | 关键 |
|---|---|---|
| Liveness | 什么都不做一定安全，但有用的系统还得往前走；永远加载不完等于没用 | 活性 vs 安全性 |
| Deadlock Freedom | 如果等待能围成一个圈，总有一天会卡住，得加一条能打破这个圈的规则 | 破环规则 |
| Linearizability | 一旦确认发生了，整个系统都得承认它发生了 | 点赞数可晚对上，余额不行 |
| Vacuously True | 空集合上说「全部成立」永远为真，但什么也没告诉你 | 一个测试没跑却显示全通过，不算数 |

## 为什么还要学术语

- AI 听得懂大白话，但术语能一次性精确召唤一整套设计意图与取舍——你不必每次重新描述「刚发出的邮件能撤回」背后的宽容设计
- 这些词不是要死记，而是要「叫得出名字」：遇到具体体验问题时能想到它、能说给 AI 听
- 每个词都可以直接转成一句可对 AI 说的需求（dotey 的逐词讲解正是这么做的）

## 来源

- [[sources/poteto-12-words-change-how-you-build-software]] — 土豆姐 12 词原始清单
- [[sources/dotey-12-words-explained-by-name-you-can-ask]] — dotey 逐词拆解视频与「叫得出名字才要得到」解读

## 相关页面

- [[patterns/progressive-disclosure]] — 渐进披露
- [[concepts/agent-workflow-engineering]] — 把意图精确传达给 AI 的工作流
