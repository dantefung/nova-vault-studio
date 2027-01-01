---
title: "给编程 AI 的记忆加一道「筛选闸门」：开源工具 memorch"
date: "2027-01-01"
source: "X/Twitter"
author: "Arthur. (@ArthurLiu0725)"
url: "https://x.com/ArthurLiu0725/status/2138728935147835539"
coverImage: "../images/arthur-memorch-ai-memory-gate/001.jpg"
---

# 给编程 AI 的记忆加一道「筛选闸门」：开源工具 memorch

> Arthur 介绍开源工具 memorch（开发者 @sermakarevich 按 DeepMind 与萨尔兰大学 2026 年 12 月论文 arXiv:2612.45291 实现）：把 Markdown 记忆放在 ~/.memorch/memories/*.md，每轮对话先由轻量裁判模型把候选记忆分成 Active/Shadow/Unused 三类，回复后再检查草稿有没有漏掉关键偏好或误泄后台限制，默认 fail-open。限制：需要 Python 3.13+ 和 uv，每轮多跑一次裁判模型；作者坦诚事后审计只能打回重答、抹不掉已打印内容。v0.1.0，UNLICENSE。

<!-- more -->

给编程 AI 写了长长的记忆文件，结果每次提问它要么忘掉偏好，要么把八竿子打不着的旧记录硬塞进回答？开源工具 memorch 就是专门给 AI 记忆加一道「筛选闸门」的。

这是开发者 @sermakarevich 按 DeepMind 与萨尔兰大学 2026 年 12 月的论文（arXiv:2612.45291）写的开源工具，适合经常在 Claude Code、Codex、OpenCode 或 Antigravity（agy）之间切换、又存了不少个人偏好笔记的用户。它解决的核心痛点很具体：检索到记忆不代表模型会用，全部直接塞进提示词反而容易跑偏或泄露隐私。

按仓库文档，它把 Markdown 记忆放进 ~/.memorch/memories/*.md，每轮对话分两步处理。回复前，先由一个轻量裁判模型把候选记忆分成三类：Active（直接用）、Shadow（后台遵守但不主动提，比如安全或隐私限制）、Unused（彻底丢掉，主模型根本看不到）；回复后，再检查草稿有没有漏掉关键偏好或误泄后台限制，有问题就打回重写一轮，且默认 fail-open，裁判超时也不会卡住干活。

有两个限制得提前心里有数：环境要 Python 3.13+ 和 uv，每轮会多跑一次裁判模型（默认走 OpenCode，也能在 settings.toml 切到 Claude Code 订阅或兼容 API）。另外作者在原帖也坦诚提到，终端里的事后审计要等草稿输出完才触发，只能打回重答，抹不掉已经打印的内容，真正出力的是回复前那道三类分流。仓库刚发布（v0.1.0，UNLICENSE 公共领域协议），我这次只核对了作者原文、README 和配置文件，未在本机安装实测。

项目地址：https://github.com/sermakarevich/memorch

原帖参考：https://x.com/sermakarevich/status/2138576323664859315

#ClaudeCode #Codex #AI 工具

> An implementation and short breakdown of @GoogleDeepMind new MemOrch paper (arXiv:2612.45291) - a harness-agnostic memory governor for @claudeai, @antigravity, Codex, and OpenCode.
>
> The whole context management factory supplying each model response. https://x.com/i/article/2138574762272342016
> — Sergii Makarevych (@sermakarevich)，[原帖](https://x.com/sermakarevich/status/2138576323664859315)
>


![](../images/arthur-memorch-ai-memory-gate/001.jpg)

## 相关页面

- [[sources/thilon-agent-memory-os-kernel]]
- [[sources/thilon-agent-memory-as-database-governance]]
- [[sources/agent-long-term-memory-layered]]
