---
title: "GROK BUILD + 循环 + 图工程：一位 SpaceX AI 工程师的代理实战手册"
date: "2026-12-08"
source: "X/Twitter"
author: "Ling (@savvy_luvvvv)"
url: "https://x.com/savvy_luvvvv/status/2130240971652595862"
---

# GROK BUILD + 循环 + 图工程：一位 SpaceX AI 工程师的代理实战手册

> Ling 总结 Grok Build 代理体系：一切从循环开始——反思（评分标准带来 15-35% 质量提升）、工具、规划、多代理；循环把修改外置、图把状态外置。

<!-- more -->

GROK BUILD + 循环 + 图工程：一位 SpaceX AI 工程师的代理实战手册

架构胜过选模型，每次都是

一切从一个循环开始：一个代理修改自己的产出。其他所有东西，都是同一个想法的放大版

反思 -> 工具 -> 规划 -> 协作 -> 图

反思 - 评审者按评分标准检查输出，第一天就有 15-35% 的质量提升

工具 - 代码、搜索、数据库。不再瞎编，开始核对

规划 - 先写好计划，工具失败时自动改道

多代理 - 编码、评审、测试，不同的评分标准抓不同的错误

图 - 所有角色都读写的共享状态。循环会忘，图不会

落到磁盘上是这样：

agent-system/

 ├── AGENTS.md - Grok Build 启动时读取的总规则

 ├── loop/

  │ ├── critic.md - 它用来检查自己的评分标准

  │ └── revise 脚本 - 一直重跑直到通过

 ├── tools/

  │ └── tools.json - 代码执行、搜索、数据库查询

 ├── plan/

  │ └── plan.md - 行动前写好的步骤

 ├── roles/

  │ ├── coder.md

  │ ├── reviewer.md

  │ └── tester.md

└── graph/
    └── state.json - 每个角色都读写的记忆

循环把修改外置，图把状态外置。每一个阶段都在修上一个阶段坏掉的地方

在 Grok Build 上跑了一遍，现在我搭每个代理系统都按这个结构

完整拆解在下面

https://x.com/i/article/2124051983841542144

[video](https://video.twimg.com/amplify_video/2130003883468505088/vid/avc1/1800x2700/bS9cIJkWF4g5RkQy.mp4?tag=29)

## 相关页面

- [[sources/savvy-luvvvv-grok-bot-harness-folder]]
