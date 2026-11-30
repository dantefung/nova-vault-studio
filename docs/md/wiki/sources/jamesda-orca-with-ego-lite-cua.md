---
title: "James Da：Orca 负责调度，外挂 ego lite + Cua 才能让 Agent 真正碰电脑上的软件和已登录网站"
date: "2026-11-17"
source: "X/Twitter"
author: "James Da (@JamesDa55049936)"
url: "https://x.com/JamesDa55049936/status/2127258825098965229"
---

# James Da：Orca 负责调度，外挂 ego lite + Cua 才能让 Agent 真正碰电脑上的软件和已登录网站

> Orca 管调度够顺手，但 Agent 要碰真实电脑还差两块：网页端 ego lite（人机共用 Chromium，直接用你登好的 X/Typefully/后台，不用交密码或反复扫码，工作号个人号分开防串号，卡住随时人工接管）；桌面端 Cua（开源 Computer Use，装 CUA Driver 即可，比 Orca 自带强在三处：后台操作不抢鼠标、先读控件结构再点按钮不猜坐标、一串动作合成一次调用并回传界面变化）。与 [[sources/pluvio-orca-with-cua-ego-lite]] 是同一组合的独立推荐。

<!-- more -->

Orca 管调度已经挺顺手了，但如果想让 Agent 真正去碰你电脑上的软件和已登录网站，建议直接外挂两个专门工具：网页端用 ego lite，桌面端用 Cua。

1. 网页端（ego lite，人机共用 Chromium）：
   专治带登录态操作的痛点。Agent 直接用你登好的 X、Typefully 或各种后台，不用交密码也不用反复扫码；支持按任务开工作区、分开工作号和个人号防串号；更重要的是不像脚本拉真实 Chrome 那样清光 cookie，人和 Agent 用同一个窗口，卡住了随时手动点一下接管。

2. 桌面端（Cua，开源 Computer Use，装 CUA Driver 即可）：
   相比 Orca 自带 Computer Use 强在三处：后台操作不抢你前台鼠标；先读窗口控件结构再点具体按钮（比如“发送”），不靠猜坐标，误点少很多；能把填三个框加提交这类一串动作合并成一次调用，顺带把界面变化反馈给 Agent，又快又稳。

## 相关页面

- [[sources/pluvio-orca-with-cua-ego-lite]]
- [[sources/copperforge-orca-10-advanced-plays]]
