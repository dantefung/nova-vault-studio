---
title: "`linearizability`"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/glossary/linearizability/"
---

分布式与形式化验证
# `linearizability`

线性一致性

## 核心含义

分布式存储中最强的一致性模型之一：无论底层有多少副本和并发读写，系统对外表现得就像只有一个副本，且每个操作都在发起到返回之间的某个瞬间原子生效，之后所有读操作立刻看到最新结果。

## 放进提示词怎么用

做缓存、分布式锁或支付账本时，明确区分「this path requires linearizability, not eventual consistency」，避免 Agent 写出有脏读竞态的弱一致方案。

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
