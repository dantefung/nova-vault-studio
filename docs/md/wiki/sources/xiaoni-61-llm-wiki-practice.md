---
title: "long：LLM Wiki 实践——舒服的工具组合（Obsidian + Web Clipper + MinerU + QMD + 双 Agent）"
date: "2026-12-28"
source: "X/Twitter"
author: "long (@Xiaoni_61)"
url: "https://x.com/Xiaoni_61/status/2137504783829459340"
---

# long：LLM Wiki 实践——舒服的工具组合（Obsidian + Web Clipper + MinerU + QMD + 双 Agent）

> 方法帖（LLM Wiki 个人实践，2 段）。比较舒服的工具组合：知识库用 Obsidian、网页抓取用 Obsidian Web Clipper、PDF 解析用 MinerU、本地混合检索用 QMD、知识库维护用 Claude Code 和 Codex 二选一配合 obsidian-skills。Obsidian 里建两个目录：raw 放原始资料，wiki 放模型整理好的知识。把 ingest/query/lint 三个流程工具分别封装成 skill，维护规则统一写到 AGENTS.md，CLAUDE.md 加一行 @AGENTS.md 两个 agent 共用。最有意思的是 ingest：往里面扔一篇 DAPO 论文，除了生成 DAPO 笔记，还回头更新之前 GRPO/熵坍塌/RL 训练技巧几篇笔记，把 Clip-Higher 方法补进去；跟模型讨论出来的有价值结论也直接写回 wiki。以后每天只负责往里面扔东西，知识库自己在不断迭代。

<!-- more -->

最近大家咋不提@karpathy 的 llm wiki 了

说说这块我的实践吧，比较舒服的工具组合是

知识库用 Obsidian

网页抓取用 Obsidian Web Clipper

PDF 解析用 MinerU

本地混合检索用 QMD

知识库维护用 Claude code 和 codex 二选一，配合 obsidian-skills

然后在 Obsidian 里建两个目录，raw 放原始资料，wiki 放模型整理好的知识

把 ingest、query、lint 三个流程工具分别封装成 skill，维护规则统一写到 AGENTS.md 里，CLAUDE.md 里面加一行 @AGENTS.md 就行了，两个 agent 可以共用

说实话我觉得这里面最有意思的是 ingest

比如今天我往里面扔一篇 DAPO 的论文，除了生成一篇 DAPO 的笔记，还得回头去更新之前 GRPO、熵坍塌、RL 训练技巧这几篇笔记，把 Clip-Higher 这个方法补进去

甚至每次跟模型讨论出来的一些有价值的结论，也可以直接写回 wiki

这样以后我每天只需要负责往里面扔东西就行了，知识库自己在不断迭代

@karpathy 我太爱 DAPO 了

## 相关页面

- [[sources/khazix-agent-autoloop-open-source-architecture]]
- [[sources/gkxspace-prompt-tuning-examples]]
