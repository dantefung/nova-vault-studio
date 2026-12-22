---
title: "给 AI Agent 做长期记忆，可能一个 SQLite 数据库就够了"
date: "2026-12-21"
source: "X/Twitter"
author: "meow (@meow2149)"
url: "https://x.com/meow2149/status/2134928609123111301"
coverImage: "../images/meow-sqlite-agent-long-term-memory/001.jpg"
---

# 给 AI Agent 做长期记忆，可能一个 SQLite 数据库就够了

> meow 读 Hatchery 团队的《The Bitter Lesson for Agent Memory》。结论：DolphinBench 600 项任务里，SQLite 原始日志检索 85.7% 准确率 / 4.73 美元，比 Mem0 高 15 个百分点、成本只有 1/20。摘要的价值不在压缩信息，而在充当原始记忆的目录。附原文三层记忆架构（L0/L1/L2）。

<!-- more -->

给 AI Agent 做长期记忆，可能一个 SQLite 数据库就够了

最近在设计 Personal Agent 的长期记忆系统时，看到了一篇非常有意思的技术文章《The Bitter Lesson for Agent Memory》

目前很多 Agent 的长期记忆系统都会引入向量数据库、知识图谱，甚至专门配备一个 Agent，趁用户休息时在后台整理记忆

而 Hatchery 团队尝试了一种极其简单的方案

将所有历史对话、工具调用及其返回结果完整地保存在 SQLite 中，写入时不额外提取关键信息，也不生成记忆摘要

然后给 Agent 提供几个简单的工具，让它可以自行查看历史会话、进行全文检索、执行只读 SQL 查询，按需读取原始记录

最终的测试结果却出乎意料

在 DolphinBench 的 600 项任务中，使用相同的 GPT-5.6 Luna 模型，几种记忆方案的准确率和运行成本分别为

Mem0，70.7%，96.21 美元

Graphon，84.0%，11.84 美元

SQLite 原始日志检索，85.7%，4.73 美元

相比 Mem0，准确率提高了 15 个百分点，成本却只有原来的 1/20 左右

我觉得这里面有一个非常值得思考的地方

当我们让 Agent 提前总结一段历史对话时，其实是在让它预测未来哪些信息会派上用场

举个例子，你和 Agent 花了一下午排查内存泄漏，最终找到了问题的原因并修复了它

生成记忆摘要时，Agent 大概率会保留问题的原因和解决方案

但一个月后，你想找的可能恰恰是当时用来稳定复现这个问题的一条命令，而这条命令早已在生成摘要时被丢弃了

如果完整保留原始记录，等用户真正提出问题时，再由 Agent 根据当前需求检索和提取相关信息，整个过程就合理多了

原文最后提出的三层记忆架构，也和我最近设计 Personal Agent 时的思路非常契合

L0，缓存用户画像、长期偏好等高频使用的信息

L1，利用摘要和索引快速定位相关的历史记录

L2，完整保存原始对话和事件日志，供 Agent 按需检索

我个人觉得，记忆摘要最好的用途之一，就是充当原始记忆的目录

![](../images/meow-sqlite-agent-long-term-memory/001.jpg)

![](../images/meow-sqlite-agent-long-term-memory/002.jpg)

![](../images/meow-sqlite-agent-long-term-memory/003.jpg)

图 1，DolphinBench 各种记忆方案的准确率与成本对比，越靠近左上角越好

图 2，基于 SQLite 和 FTS5 的单会话记忆检索架构

图 3，研究团队提出的三层长期记忆架构

研究团队还开源了相关的评测代码，最近在做 Agent 长期记忆系统的朋友可以参考一下

原文

https://hatchery.build/blog/the-bitter-lesson-for-agent-memory

GitHub

https://github.com/clavia-labs/agent-memory-benchmarks

## 相关页面


