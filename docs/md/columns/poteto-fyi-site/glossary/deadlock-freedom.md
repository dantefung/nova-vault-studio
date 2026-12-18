---
title: "`deadlock freedom`"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/glossary/deadlock-freedom/"
---

分布式与形式化验证
# `deadlock freedom`

无死锁性

## 核心含义

并发系统保证永远不会出现多个进程/线程互相持有对方需要的锁、彼此永久等待而整个系统彻底停摆的状态。

## 放进提示词怎么用

在多线程、数据库事务或 Agent 编排里指定「prove deadlock freedom via lock ordering or timeouts」，Agent 会用严格加锁序或模型检测消除循环等待。

## 出处

出自 Lauren Tan 的 X 帖《词汇即能力：你只能要求你能想象的东西》（2026-12-02）：
[x.com/poteto ↗](https://x.com/poteto/status/2128224903812006072)。
          pstack 的 `/reframe` 技能就是干这件事：先给你一批专家术语，再用新词重写需求。

## 其他术语

* [`coyote time` 土狼时间（离地宽容帧）](coyote-time.md)
* [`graceful degradation` 优雅降级](graceful-degradation.md)
* [`hitstop` 顿帧（打击停顿）](hitstop.md)
* [`impact frame` 冲击帧（强反差瞬间帧）](impact-frame.md)
* [`information scent` 信息气味（信息线索强度）](information-scent.md)
* [`linearizability` 线性一致性](linearizability.md)
