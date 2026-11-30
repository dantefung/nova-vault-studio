---
title: "Pluvio：深度用 Orca 一周，必须搭配 Cua 与 ego lite 两个工具"
date: "2026-11-30"
source: "X/Twitter"
author: "@Pluvio9yte"
url: "https://x.com/2127198427104874707/status/2127198427104874707"
coverImage: "../images/pluvio-orca-with-cua-ego-lite/001.jpg"
---

# Pluvio：深度用 Orca 一周，必须搭配 Cua 与 ego lite 两个工具

> Orca 负责调度 Agent 干活，但 Agent 要真正碰到电脑上的东西，还得补上电脑与浏览器操控：**Cua**——开源 Computer Use，装 CUA Driver 即可；比 Orca 自带的好在三点：后台操作不抢鼠标、按控件结构操作不靠猜坐标、一次调用可执行一串动作并回传界面变化。**ego lite**——为「人 + AI Agent」共用设计的 Chromium，Agent 直接用你已登录的网站（X / Typefully / 后台），不用重新扫码也不用交密码；人看着它操作随时接手，可按任务开独立工作区、工作号个人号分开；不会像自动化脚本那样把真实 Chrome 的 cookie 清掉。附 1 张配图。

<!-- more -->

深度用了一周 Orca，实测必须搭配的两个工具

Orca 负责调度 Agent 干活，但 Agent 想真正碰到你电脑上的东西，还需要补上电脑与浏览器操控功能，用下来，这两块用第三方工具补上效果最好。

1. Cua：让 Agent 在后台操作桌面 App

Cua 是一个开源的 Computer Use 工具，装一个 CUA Driver 就能用。它让 Agent 像人一样操作任何桌面软件，比如点按钮、填表单、切菜单、截图确认。

它比 Orca 自带的 Computer Use 好用，主要好在三点：

在后台操作，不抢鼠标。 Agent 在后台点它的，我在前台照常干活，互不打扰。

按控件操作，不靠猜坐标。 它先读窗口里的控件结构，再对“发送”这类具体按钮下手，点错的情况少很多。

一次能执行一串动作。 填三个框再点提交，一次调用就做完，还会把界面上变了什么返回给 Agent，速度和稳定性都明显好。

2. ego lite：给 Agent 一个带登录状态的浏览器

ego lite 是一个为“人 + AI Agent”共用设计的 Chromium 浏览器。它最大的价值是 Agent 能直接用你已经登录好的网站，比如 X、Typefully、各种后台，不用每次重新扫码登录，也不用把密码交给 Agent。

人和 Agent 用同一个浏览器：我能看着它操作，随时接手，它卡住时我点一下就能继续。

可以按任务开单独的工作区，也可以选浏览器账户：工作号、个人号分开，不会串号。

不会把登录状态弄没。我之前用自动化脚本直接打开真实的 Chrome 账户，结果 cookie 全被清掉，所有平台都得重新扫码登录。换成 ego lite 以后再没出过这种事。

![](../images/pluvio-orca-with-cua-ego-lite/001.jpg)

## 相关页面

- [[sources/vikingmute-lcu-cua-driver]]
- [[sources/diygod-pinky-open-source-phone-remote-control-for-ai-agents]]
