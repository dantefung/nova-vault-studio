---
title: "云辰 Cyan：Opencode 的 Browser MCP 比 Ego Lite 好用"
date: "2026-12-18"
source: "X/Twitter"
author: "云辰 Cyan (@CyanCloud77)"
url: "https://x.com/CyanCloud77/status/2133746239481303168"
---

# 云辰 Cyan：Opencode 的 Browser MCP 比 Ego Lite 好用

> 不用换浏览器、轻量快速，只需一个 Chrome 插件；附 Rust 重写带来的体积和内存大幅下降对比。

<!-- more -->

Actually，我觉得 Opencode 的 Browser mcp 远比 Ego lite 好用👇

不用换浏览器，轻量，快速，只需要装一个 chrome 插件

https://opencode.ai/product/browse

- 体积和内存显著减小：新的 Rust 二进制文件仅约 4.3 MB 到 5.6 MB，而之前的 Node 版本则有 53-64 MB。同时，内存占用也从约 190 MB 降至 5.6 MB 左右，降幅高达 97%。

- 移除重型依赖：Rust 实现直接通过 Chrome DevTools Protocol (CDP) 与浏览器扩展通信，不再需要携带 Node.js 运行时和 Playwright 依赖，使得架构更轻量。

> 自从吸上 ego-lite，已经放弃 Chrome 了。
>
> 浏览器自动化，在用 ego lite 之前，我也折腾过几个别的方案。Browser-Use、agent-browser 这些我都试过，它们本质上是自动化框架，不带浏览器，得外挂一个来驱动，登录态搞起来很麻烦。
>
> 但 ego lite 因为它自己就是浏览器，让人和 Agent 共享同一个浏览器，但各自在自己的空间里完成任务，而且完成任务相当的快！
>
> — 苏茶 (@Suercha007)，https://x.com/Suercha007/status/2133559938932785600

## 相关页面


