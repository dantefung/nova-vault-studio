---
title: "`vacuously true`"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/glossary/vacuously-true/"
---

分布式与形式化验证
# `vacuously true`

空真（前提不成立导致的虚假通过）

## 核心含义

形式逻辑与测试中的常见陷阱：当全称命题「对所有 X，若 P 则 Q」里根本没有任何满足 P 的样本（空集）时，该命题在逻辑上自动为真。在代码测试里，常见于遍历空数组断言或 mock 过头，导致测试全绿但什么都没测到。

## 放进提示词怎么用

审 AI 写的测试或 TLA+ 不变量时，直接质问「check whether any of these assertions or invariants are vacuously true」，一招抓出假通过测试。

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
