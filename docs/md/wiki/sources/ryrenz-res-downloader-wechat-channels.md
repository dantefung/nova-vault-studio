---
title: "Ren：微信视频号内容终于能存下来了——res-downloader（代理嗅探）"
date: "2026-08-15"
source: "X/Twitter"
author: "Ren (@Ryrenz)"
url: "https://x.com/Ryrenz/status/2088522580126785696"
---

# Ren：微信视频号内容终于能存下来了——res-downloader（代理嗅探）

> 微信视频号是信息孤岛（看到好内容想留一份，既无下载按钮、常规解析工具也接不进去，因为它不走公开接口）。res-downloader 换了个路子：不逐个平台对接 API，而是做一层本地代理抓网络流量，从里面筛出视频、音频、图片、m3u8 和直播流，覆盖微信视频号、小程序、抖音、快手、小红书、酷狗和 QQ 音乐。GitHub 19.1K stars，Go + Wails 三平台，另保留支持 Windows 7 的旧版分支与 Mini 版。两点说明：项目声明仅供学习与研究用途、禁止商业或违法使用；作者近期因个人事务，Issue 与 PR 响应会放缓。

<!-- more -->

🧰 微信视频号的内容终于能存下来了，靠的是代理嗅探

GitHub 上 19.1K stars

微信视频号是个信息孤岛，看到好内容想留一份，既没有下载按钮，常规的解析工具也接不进去，因为它不走公开接口。

res-downloader 换了个路子：它不去逐个平台对接 API，而是做一层本地代理抓网络流量，从里面筛出视频、音频、图片、m3u8 和直播流。这样一来微信视频号、小程序、抖音、快手、小红书、酷狗和 QQ 音乐都能覆盖到。

Go 加 Wails 写的，Windows、macOS、Linux 三平台都有，还专门保留了一个支持 Windows 7 的旧版分支，另有 Mini 版可选。

要说明两点：项目声明仅供学习与研究用途，禁止商业或违法使用；另外作者最近提到因个人事务，Issue 和 PR 的响应会放缓。

技术是中立的，边界在使用的人手里。

GitHub：https://github.com/putyy/res-downloader

## 相关页面


