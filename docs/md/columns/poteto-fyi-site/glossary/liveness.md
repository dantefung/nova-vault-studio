---
title: "`liveness`"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/glossary/liveness/"
---

分布式与形式化验证
# `liveness`

活性（终将进展性）

## 核心含义

并发与分布式系统中的核心属性，直译为「好事情最终一定会发生」——例如队列里的任务最终一定会被消费、请求最终一定会得到响应，不会无限期饥饿或永远卡住（与「安全性 safety：坏事情永远不会发生」相对）。

## 放进提示词怎么用

写队列、状态机或 TLA+ 规约时，明确要求「verify both safety and liveness properties」，能抓出不会报错但会永远卡死的假正常代码。

## 出处

出自 Lauren Tan 的 X 帖《词汇即能力：你只能要求你能想象的东西》（2026-12-02）：
[x.com/poteto ↗](https://x.com/poteto/status/2128224903812006072)。
          pstack 的 `/reframe` 技能就是干这件事：先给你一批专家术语，再用新词重写需求。

## 其他术语

* [`coyote time` 土狼时间（离地宽容帧）](coyote-time.md)
* [`deadlock freedom` 无死锁性](deadlock-freedom.md)
* [`graceful degradation` 优雅降级](graceful-degradation.md)
* [`hitstop` 顿帧（打击停顿）](hitstop.md)
* [`impact frame` 冲击帧（强反差瞬间帧）](impact-frame.md)
* [`information scent` 信息气味（信息线索强度）](information-scent.md)
