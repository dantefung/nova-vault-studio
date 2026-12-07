---
title: "阿杭：开源 Orca 审查看板插件 orca-review-board"
date: "2026-12-06"
source: "X/Twitter"
author: "叫我阿杭 (@Astronaut_1216)"
url: "https://x.com/Astronaut_1216/status/2129544266590695804"
coverImage: "../images/astronaut-orca-review-board-plugin/001.jpg"
---

# 阿杭：开源 Orca 审查看板插件 orca-review-board

> 开源 Orca 必备插件，解决多 Agent 协作缺统一审核窗口的问题（治好和 Agent 沟通的 ADHD）。Orca 最好用的是工作区：每区一个主控 Agent，Bot 按任务派活给各区主控；项目分「进行中/待我审查/已完成（默认隐藏）」三状态，谁派的活归谁审，主控等子 Agent 时不提前打扰，只有真等验收拍板的才进待审；点「去查看」直跳原对话，阶段性完成点「确认完成」自动隐藏。安装：对话里说「帮我安装启用 ahang008/orca-review-board」或终端 orca plugin install。也提到 Teamily AI 适合想感受多 Agent 协作的朋友。2 张配图。

<!-- more -->

我开源了一个 orca 必备插件，能 100 倍提升你和 Agent 的协作效率！如果你能流畅使用 Teamily，你会发现他和 Orca 有一个共性问题就是没有在多 Agent 运作过程中，哪些任务到什么进度的统一审核窗口，所以有一个对话审查看板就会很丝滑，并且可以治好你在和 Agent 沟通的 ADHD

目前基本上我的多 agent 协作都在这两个产品里用了，现在已经放弃了原生的 Codex、Claude、Antigravity 等工具

Orca 我觉得最好用的功能其实是工作区，每个区放一个主控 Agent，我的 Bot 按任务式指挥派活给各区主控

我把所有的项目分成「进行中 / 待我审查 / 已完成（默认隐藏）」三个状态

谁派的活归谁审，主控等子 agent 的过程中绝不提前打扰你让你审核，只有真等你验收或拍板的才会放在待审里面

普通待审点「去查看」直跳原对话或 Bot 窗

如果任务阶段性完成点「确认完成」自动隐藏

使用方法：

1. 在任意 Orca 对话跟 Agent 说「帮我安装并启用 Orca 插件 ahang008/orca-review-board」

2. 终端跑 orca plugin install ahang008/orca-review-board，确认权限启用

项目开源地址：https://github.com/ahang008/orca-review-board

我自己就在用 Orca，用着是真好用，尤其是多 Agent 协作，除了 Orca 就是 Teamily 了，Orca 适合一些极客用户，然后 Teamily 也适合一些想感受多 Agent 协作的朋友

乌云真的不愧是技术出出身，这篇把从下载到第一次开项目、工作区怎么分、Bot 怎么挂，按从 0 到 1 的顺序写的很清楚了，我本来想着要不要写一个 Orca 的教程，但其实我觉得有了它这个完全没必要了

但是我把 Obsidian 作为插件放到了 Orca 里面，后面可能会把这一套方法分享给大家，做了一个多 Agent 协作的审查看板，让你能够实时查看 Agent 任务进度，等等我晚点就分享给大家

teamily 也在发福利，可以看一下评论区⬇️

![](../images/astronaut-orca-review-board-plugin/001.jpg)

![](../images/astronaut-orca-review-board-plugin/002.jpg)

Teamily AI 官方 AI 福利群直达入口在这里，点进去直接进群： https://teamily.ai/invite/group/1470720574

群里会持续抽奖送大量 Teamily AI 免费会员（每新增 100 名群成员抽 1 人送 1 个月价值 $199.99 的 Pro 套餐），还有专属折扣、现成的定制智能体和首批新 AI 权益

orca 项目地址：https://github.com/stablyai/orca

## 相关页面

- [[sources/oil-oil-orca-bots-neon-orchestration-practice]]
- [[sources/pluvio-orca-zero-to-one-tutorial]]
