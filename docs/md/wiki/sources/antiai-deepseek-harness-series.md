---
title: "antiAIvo：《DeepSeek Harness 设计与实现》15 篇系列整理"
date: "2026-12-07"
source: "X/Twitter"
author: "@antiAIvo"
url: "https://x.com/antiAIvo/status/2129777899125583906"
---

# antiAIvo：《DeepSeek Harness 设计与实现》15 篇系列整理

> 把 X 上连载的《DeepSeek Harness 设计与实现》15 篇整理同步到个人网站：单 Agent 主循环源码精读（8 篇，已完结）+ Subagent 多 Agent 编排（5 篇）+ Agent Sandbox 沙箱（刚开坑 1 篇，目录含「从零设计一个 Agent Sandbox：沙箱到底能做到什么」等 14 节）。X 上配套的图解、源码标注、可视化视频暂未同步，先放纯文字版。适合想从零理解工业级 Agent 运行时底层架构的读者。

<!-- more -->

这段时间在 𝕏上连载的 《DeepSeek Harness 设计与实现》 系列

我全部整理并同步到个人网站上了，一共 15 篇

其中单 Agent 主循环（8 篇）和 Subagent 多 Agent 编排（5 篇）

Agent Sandbox 沙箱部分刚开坑更新了 1 篇

注：之前在 X 上配套发的很多图解、源码标注和可视化

效果视频这次还没来得及同步过去

目前先放了纯文字版，后续再慢慢补上

第一部分：单 Agent 主循环源码精读（已完结，8 篇）

1. DSH 学习路线与发送一条提示词后发生了什么？
2. 敲下回车之后，DSH 是如何安全启动并维持单实例运转的？
3. DSH 主循环启动之后，为什么不直接把消息发给大模型？
4. 消息拿到后，DSH 发给大模型前还要做哪些准备工作？
5. 拿到提示词之后，DSH 是怎么跟模型“对话”的？
6. 面对 LLM 返回散乱的信息碎片，DSH 是怎么拼回结构化消息的？
7. 当 Agent-Loop 结束时，DSH 到底在收拾什么“烂摊子”？
8. DSH 完整 Loop 循环：你敲下回车后到底发生了什么？

第二部分：Subagent 多 Agent 编排（已完结，5 篇）

9. 从 Loop 到 Graph：DSH 多 Agent 编排是怎么实现的
10. 用 Linux 进程管理，理解 DSH 的多 Agent 编排
11. 单进程内，如何像操作系统一样管住多任务
12. DSH 子 Agent 隔离与安全边界：怎么防套娃、防失控
13. DSH 是怎么用子 Agent 调用 Claude Code 的
   第三部分：Agent Sandbox 沙箱设计
14. 从零设计一个 Agent Sandbox：沙箱到底能做到什么

如果你也在学习 Agent

或者想从零理解工业级 Agent 运行时的底层架构

欢迎收藏、阅读已更新的篇章🙂

https://namiai.tech/deepseek-harness/

## 相关页面


