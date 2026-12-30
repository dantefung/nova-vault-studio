---
title: "ai-minigame-publisher：小游戏多平台一键发布开源 Skill（支持 13 个平台）"
author: "阿旭瞎折腾 (@axu_ai)"
date: "2026-12-29"
source: "X (Twitter)"
url: "https://x.com/axu_ai/status/2137737350914650260"
tags: ["ai","agent","skill","小游戏","独立开发","游戏发布","开源"]
---

# ai-minigame-publisher：小游戏多平台一键发布开源 Skill（支持 13 个平台）

> **作者**：阿旭瞎折腾 (@axu_ai)  
> **原文链接**：https://x.com/axu_ai/status/2137737350914650260  
> **发布日期**：2026-12-29  
> **摘要**：小游戏做出来不难，难的是发。抖音、B站、TapTap、小红书，每个平台的打包格式、登录方式、提审入口都不一样，同一个包要重复折腾十几遍，改个版本号又得重来。

ai-minigame-publisher 是一个开源的小游戏多平台发布 Skill，Claude Code、Codex、Cursor、Antigravity 都能装，装完对 agent 说一句“一键发布我的小游戏”就行。

核心能力：
1️⃣ 13 个平台分三档：抖音小站、抖音兴趣卡、Bilibili Toy、TapTap Maker、TapTap Play、Roblox、Meta Horizon 这 7 个走官方 CLI/API 直发；小红书小工具等 3 个自动打合规 ZIP 配发布台；腾讯游点灵等 3 个生成交接包
2️⃣ 自动识别工程：H5、Canvas 2D、Three.js、Godot、Cocos、Laya 都能认，缺哪个官方 CLI 先体检、经你同意再补装
3️⃣ 不会静默误发：先打包上传预览或草稿，你明确确认后才正式提审
4️⃣ 本地发布台：无 CLI 的平台生成 launchpad.html，一键复制标题、简介、ZIP 路径直达官方后台，还有国内 H5、海外出海、广告变现等 7 组预设

Github：https://github.com/paipiange2/ai-minigame-publisher

---

小游戏做出来不难，难的是发。抖音、B站、TapTap、小红书，每个平台的打包格式、登录方式、提审入口都不一样，同一个包要重复折腾十几遍，改个版本号又得重来。

ai-minigame-publisher 是一个开源的小游戏多平台发布 Skill，Claude Code、Codex、Cursor、Antigravity 都能装，装完对 agent 说一句“一键发布我的小游戏”就行。

核心能力：
1️⃣ 13 个平台分三档：抖音小站、抖音兴趣卡、Bilibili Toy、TapTap Maker、TapTap Play、Roblox、Meta Horizon 这 7 个走官方 CLI/API 直发；小红书小工具等 3 个自动打合规 ZIP 配发布台；腾讯游点灵等 3 个生成交接包
2️⃣ 自动识别工程：H5、Canvas 2D、Three.js、Godot、Cocos、Laya 都能认，缺哪个官方 CLI 先体检、经你同意再补装
3️⃣ 不会静默误发：先打包上传预览或草稿，你明确确认后才正式提审
4️⃣ 本地发布台：无 CLI 的平台生成 launchpad.html，一键复制标题、简介、ZIP 路径直达官方后台，还有国内 H5、海外出海、广告变现等 7 组预设

Github：https://github.com/paipiange2/ai-minigame-publisher

![image](https://pbs.twimg.com/media/HarEuJuaIAEksTR.png?name=orig)
