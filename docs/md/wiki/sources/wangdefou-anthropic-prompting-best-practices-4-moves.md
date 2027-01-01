---
title: "得否：Anthropic 官方《提示词最佳实践》里真正好使的 4 招"
date: "2027-01-01"
source: "X/Twitter"
author: "得否 (@wangdefou)"
url: "https://x.com/wangdefou/status/2138893485860380797"
coverImage: "../images/wangdefou-anthropic-prompting-best-practices-4-moves/001.jpg"
---

# 得否：Anthropic 官方《提示词最佳实践》里真正好使的 4 招

> 得否 通读 Anthropic 官方《提示词最佳实践》：2027 年第一天 Anthropic 收掉旧版独立提示词库，统一指路到这份文档。真正好使的四招：当成派活给新同事（先问完全不懂背景的人能不能一次做对）、给信息分好抽屉（用尖括号标签把背景和指令隔开）、少讲空话直接给 2-3 个样板、难活先让它打草稿。附一段可直接复制给 AI 的需求改写提示词。

<!-- more -->

2027 年的第一天 Anthropic 官方把旧版独立提示词库收掉了，现在统一指路到这套官方《提示词最佳实践》文档。通篇翻下来没有玄学，真正好使的就四招：

1. 当成派活给新同事。发之前先问自己一句，如果一个完全不懂背景的同事看到这段话，能不能一次做对，说不清目标、对象和格式，AI 肯定瞎猜。

2. 给信息分好抽屉。官方特意强调可以用尖括号标签把背景、任务和参考样本隔开，比如把背景放进 `<context>`，要求放进 `<instructions>`，这样 AI 不会把你的参考资料当成指令乱执行。

3. 少讲空话，直接给 2 到 3 个样板。比起反复叮嘱「写得专业又自然」，直接贴两段你觉得顺眼的成品，AI 立马就知道你要什么味儿。

4. 难活先让它打草稿。碰到算账、拆方案这种复杂题，让它先一步步列出推理过程，再输出最终答案，翻车率会低很多。

懒得自己从头套格式，直接把下面这段提示词复制给 Claude 或你手里的 AI，让它先替你把模糊需求改写一遍：

「我要让 AI 帮我完成这个任务：[用大白话写你的需求]。请按照清晰直接、背景与指令分离、附带输出标准的原则，帮我把需求改写成一份结构化提示词。如果我漏掉了关键背景、受众或交付格式，先向我追问最多 3 个最关键的问题，不要替我瞎编。」

这套方法不只 Claude 能用，放到 ChatGPT 和 Gemini 里一样好使，建议先存着。

https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices

![](../images/wangdefou-anthropic-prompting-best-practices-4-moves/001.jpg)

## 相关页面

- [[sources/poteto-high-conviction-prompt]]
- [[sources/vivienyxxx-poteto-3-most-used-prompts]]
