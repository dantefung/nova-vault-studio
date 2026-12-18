---
title: "`graceful degradation`"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/glossary/graceful-degradation/"
---

前端与交互 UX
# `graceful degradation`

优雅降级

## 核心含义

当部分依赖服务宕机、网络受限或浏览器缺少高级特性时，系统不是整页白屏报错，而是自动退化到保留核心可用功能的精简体验。

## 放进提示词怎么用

要求「ensure graceful degradation when the API times out or JS fails」，逼 Agent 主动设计兜底缓存、降级视图和无错边界。

## 出处

出自 Lauren Tan 的 X 帖《词汇即能力：你只能要求你能想象的东西》（2026-12-02）：
[x.com/poteto ↗](https://x.com/poteto/status/2128224903812006072)。
          pstack 的 `/reframe` 技能就是干这件事：先给你一批专家术语，再用新词重写需求。

## 其他术语

* [`coyote time` 土狼时间（离地宽容帧）](coyote-time.md)
* [`deadlock freedom` 无死锁性](deadlock-freedom.md)
* [`hitstop` 顿帧（打击停顿）](hitstop.md)
* [`impact frame` 冲击帧（强反差瞬间帧）](impact-frame.md)
* [`information scent` 信息气味（信息线索强度）](information-scent.md)
* [`linearizability` 线性一致性](linearizability.md)
