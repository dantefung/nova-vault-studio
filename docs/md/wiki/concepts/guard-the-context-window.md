---
title: "守护上下文窗口（Guard the Context Window）"
date: "2026-12-03"
source: "整合自 sources/cu30rry-pstack-two-design-principles-poteto-router.md 等多篇 pstack 采集"
url: ""
---

# 守护上下文窗口（Guard the Context Window）

> pstack 的两条设计原则之一：**每个 Skill 要紧凑，且不在一开始就全部加载**。因为上下文窗口被挤占会明显降低推理质量，所以像 `/poteto-mode` 这样的整合型 Skill 要尽量「薄」。

<!-- more -->

## 一句话定义

把「上下文窗口」当成稀缺资源来守护：Skill 的设计目标是**按需加载、薄定义、不预读**，让 Agent 在最清醒的上下文中做推理。

## 为什么这条重要

- 上下文被压挤 → 推理质量明确下降（这是 pstack 作者给出的经验判断）
- 工具与 Skill 的 Schema、规则全文如果常驻，会持续吃掉「公摊」空间，见 [[context-window-public-area]]
- 因此整合型 Skill（如 `/poteto-mode`）**只做索引与路由**，不把所有 Playbook / Principle 内容塞进上下文

## 具体做法（pstack 实践）

| 做法 | 说明 |
|---|---|
| 薄 Router | `/poteto-mode` 只定义 Playbook/Principle 的索引、启动条件与公共作业，用户只跟它交互 |
| 按需展开 | 命中哪个 Playbook 才去读哪个；没有匹配的转到 `/figure-it-out` 去设计新 Playbook |
| Skill 紧凑 | 每个 Skill 小而专，不指望一次性把所有规则塞给 Agent |
| 浓密/薄平衡 | 浓密（严格）的部分用于关键约束，薄的部分用于常驻路由，整体既保推理质量又能推进工作 |

## 与其他上下文策略的关系

- [[context-engineering]] 的「选 / 隔」是通用四操作；本页是其在 Skill 体系里的具体落地
- [[patterns/progressive-disclosure]]（三层渐进加载）是更通用的机制，Guard the Context Window 是它在 pstack 里的命名与取舍
- [[context-window-public-area]] 解释「为什么窗口没看起来那么大」，是本页原则的底层原因

## 相关页面

- [[patterns/context-engineering]] — 上下文工程四操作：写、选、压、隔
- [[context-window-public-area]] — 上下文窗口的公摊面积
- [[patterns/progressive-disclosure]] — 三层渐进式加载
- [[pstack-engineering]] — pstack 工程体系（本原则的来源框架）
