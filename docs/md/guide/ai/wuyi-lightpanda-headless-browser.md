---
title: "Lightpanda：给 AI Agent 用的无头浏览器（100 网页 123MB 内存 / 5 秒 vs Chrome 46 秒）"
author: "五一同学 (@wuyi_ai)"
date: "2026-12-18"
source: "X (Twitter)"
url: "https://x.com/wuyi_ai/status/2133767207129608483"
tags: ["ai","agent","浏览器自动化","lightpanda","mcp","开源"]
---

# Lightpanda：给 AI Agent 用的无头浏览器（100 网页 123MB 内存 / 5 秒 vs Chrome 46 秒）

> **作者**：五一同学 (@wuyi_ai)  
> **原文链接**：https://x.com/wuyi_ai/status/2133767207129608483  
> **发布日期**：2026-12-18  
> **摘要**：卧槽，处理 100 个网页，居然只用了 123MB 内存？？？🤯

终于有人看不下去 Chrome 这个内存大户了，直接用 Zig 从零撸了一个专门给 AI Agent 用的浏览器。

叫 Lightpanda，开源，GitHub 4.3 万 Star。

官方实测，Chrome 需要 46 秒才能干完的活，它 5 秒就搞定了。

而且还挺懂 AI 的需求👇

⤷ 网页直接转 Markdown，省 Token
⤷ 支持 MCP、Playwright、Puppeteer
⤷自动化任务写成脚本，反复执行
⤷ 连官方 Agent Skill 都给你备好了

尤其是 Muse 那点可怜的云机配置，太需要这个了。😂

平时用 Muse、Claude Code、Codex 的兄弟，直接把下面两个仓库丢给 AI，让它检查兼容性，按官方文档安装并测试即可。

🔗 浏览器
https://github.com/lightpanda-io/browser

🔗 官方 Skill
https://github.com/lightpanda-io/agent-skill

---

卧槽，处理 100 个网页，居然只用了 123MB 内存？？？🤯

终于有人看不下去 Chrome 这个内存大户了，直接用 Zig 从零撸了一个专门给 AI Agent 用的浏览器。

叫 Lightpanda，开源，GitHub 4.3 万 Star。

官方实测，Chrome 需要 46 秒才能干完的活，它 5 秒就搞定了。

而且还挺懂 AI 的需求👇

⤷ 网页直接转 Markdown，省 Token
⤷ 支持 MCP、Playwright、Puppeteer
⤷自动化任务写成脚本，反复执行
⤷ 连官方 Agent Skill 都给你备好了

尤其是 Muse 那点可怜的云机配置，太需要这个了。😂

平时用 Muse、Claude Code、Codex 的兄弟，直接把下面两个仓库丢给 AI，让它检查兼容性，按官方文档安装并测试即可。

🔗 浏览器
https://github.com/lightpanda-io/browser

🔗 官方 Skill
https://github.com/lightpanda-io/agent-skill
