---
title: "不到一年换了两次技术栈：OpenCode 桌面端 Tauri → Electron → Rust/Rune"
author: "meow (@meow2149)"
date: "2026-12-18"
source: "X (Twitter)"
url: "https://x.com/meow2149/status/2133778750970196310"
tags: ["opencode","rust","electron","tauri","wasm","桌面端"]
---

# 不到一年换了两次技术栈：OpenCode 桌面端 Tauri → Electron → Rust/Rune

> **作者**：meow (@meow2149)  
> **原文链接**：https://x.com/meow2149/status/2133778750970196310  
> **发布日期**：2026-12-18  
> **摘要**：不到一年，OpenCode 桌面端已经换了两次技术栈

最早采用的是 Tauri + SolidJS，利用操作系统自带的 WebView 渲染界面

今年 3 月，OpenCode 放弃了 Tauri，迁移到了 Electron，保留了原有的 SolidJS 前端，改用自带的 Chromium 渲染界面

昨天发布的 v2.6.0，OpenCode 又放弃了 Electron，连同 SolidJS 一起移除，基于 Rust 和自研的跨平台原生 UI 框架 Rune，从头重写了桌面端

Rune 拥有自己的渲染引擎、文本排版和布局系统，可以直接利用 GPU 绘制界面，启动应用时也不再需要加载 Chromium

不过我觉得最有意思的是，OpenCode 桌面端和 Web 端复用代码的方式完全反了过来

以前是把 Web 端的界面放到桌面端运行，现在则是把 Rust 编写的原生界面编译成 WebAssembly，放到浏览器里运行

---

不到一年，OpenCode 桌面端已经换了两次技术栈

最早采用的是 Tauri + SolidJS，利用操作系统自带的 WebView 渲染界面

今年 3 月，OpenCode 放弃了 Tauri，迁移到了 Electron，保留了原有的 SolidJS 前端，改用自带的 Chromium 渲染界面

昨天发布的 v2.6.0，OpenCode 又放弃了 Electron，连同 SolidJS 一起移除，基于 Rust 和自研的跨平台原生 UI 框架 Rune，从头重写了桌面端

Rune 拥有自己的渲染引擎、文本排版和布局系统，可以直接利用 GPU 绘制界面，启动应用时也不再需要加载 Chromium

不过我觉得最有意思的是，OpenCode 桌面端和 Web 端复用代码的方式完全反了过来

以前是把 Web 端的界面放到桌面端运行，现在则是把 Rust 编写的原生界面编译成 WebAssembly，放到浏览器里运行

![image](https://pbs.twimg.com/media/HZy0cwdbQAAaYHi.jpg?name=orig)
