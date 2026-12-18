---
title: "`optimistic UI`"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/glossary/optimistic-ui/"
---

前端与交互 UX
# `optimistic UI`

乐观更新界面（乐观 UI）

## 核心含义

用户执行操作（如点赞、发评论、拖卡片）后，不等服务器返回成功就立刻在界面上呈现成功状态；仅在后台请求真正失败时才回滚并提示错误。

## 放进提示词怎么用

一句话指定「implement optimistic UI with rollback on error」，Agent 会直接写出本地状态先行更新 + 失败回滚的完整模式。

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
