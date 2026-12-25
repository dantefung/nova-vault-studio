---
title: "虹安：用 Claude Code 也能做出好看页面——让 ChatGPT 当 UI 评审"
date: "2026-12-23"
source: "X/Twitter"
author: "虹安 (@yaohongan2025)"
url: "https://x.com/yaohongan2025/status/2135687862649819183"
coverImage: "../images/yaohongan2025-claude-code-ui-design-two-ai/001.jpg"
---

# 虹安：用 Claude Code 也能做出好看页面——让 ChatGPT 当 UI 评审

> 方法帖（UI 设计分工流）。分享一个用 Claude Code 也能做出好看页面的方法。Claude Code 做出页面 UI 不满意，但 ChatGPT 只开了 Plus 额度不多没法全让它写。分工：Claude Code 先把站开发出来，然后让 ChatGPT 去访问这个站，再给它几个竞品网站，让它分析、调研，用第一性原理拆一遍，给 UI 建议，最后写成一段提示词，把提示词直接发给 Claude Code 去改。效果真的好：ChatGPT 挑出 10 个问题，还直接给了一整套设计规范（背景、按钮、正文的色值，字体、字号、行高、间距全写好）。这个方法之前在黑客松验证过一次，页面出来非常到位。附完整提示词（把括号里换成自己的）。

<!-- more -->

分享一个用 Claude Code 也能做出好看页面的方法。

今天开始做自己的品牌站，Claude Code 给我做出来的页面，UI 我是真不喜欢。但我的 ChatGPT 只开了 Plus，额度不多，没法全让它来写。

所以我这么分工：Claude Code 先把站开发出来，然后让 ChatGPT 去访问这个站，再给它几个竞品网站，让它分析、调研，用第一性原理拆一遍，给 UI 建议，最后写成一段提示词。我把提示词直接发给 Claude Code，让它去改。

效果是真的好。ChatGPT 这次挑出了 10 个问题，还直接给了一整套设计规范：背景、按钮、正文的色值，字体、字号、行高、间距，全写好了。

这个方法我之前在黑客松就验证过一次，页面出来非常到位。

我用的提示词放这儿，把括号里换成你自己的：

我的网站（你的域名）已经上线了，但我不太喜欢现在的 UI 和配色。你先访问看看，体验一下，再看看这几个竞品网站（竞品网站），尤其是我最喜欢的那个，多看看、多找找。然后用第一性原理帮我评估一下，从 UI、配色、交互到功能都给点建议。最后直接写一段提示词，我发给 Claude Code 去改。参考竞品的思路就行，别直接照抄它们的代码、图片和 Logo。

![](../images/yaohongan2025-claude-code-ui-design-two-ai/001.jpg)

![](../images/yaohongan2025-claude-code-ui-design-two-ai/002.jpg)

## 相关页面

- [[sources/bozhou-ai-ui-design-before-code]]
- [[sources/ting-267-ai-frontend-ugly-audit-prompt]]
- [[sources/tutumochi-meta-astryx-ui-design-system]]
