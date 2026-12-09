---
title: "fastsh：单文件 Rust 工具让 Windows 上 AI Agent 提速并省额度"
date: "2026-12-08"
source: "X/Twitter"
author: "Voxpopuli (@DLDX028)"
url: "https://x.com/DLDX028/status/2130125167573758269"
---

# fastsh：单文件 Rust 工具让 Windows 上 AI Agent 提速并省额度

> Voxpopuli 介绍 fastsh：单文件 .exe 替代 Windows PowerShell，常驻内存命令、并行执行、压缩长输出喂给 AI，宣称可提速并降低 Claude Code/Antigravity/Codex 成本。

<!-- more -->

卧槽，一个单文件工具就能让 AI Agent 最高执行提速 38 倍、省下 48% 额度消耗 🤯

昨晚在日文圈一夜爆了 8.9 万浏览、2,300 书签的免费 Rust 神器「fastsh」，用单个 .exe 替掉 Windows 龟速 PowerShell，专治反重力、Claude Code、Codex 卡顿

连日本博主实测也跑出 34 倍提速，核心狠在这 3 点：

• 告别反复启动和假死：内置 50+ 常用命令常驻内存，不再每次重开 PowerShell（150ms → 0.1ms）；后台子进程忘关管道 150ms 自动切断，彻底治好白等 25～60 秒卡死

• 并行跑 + 压上下文省一半钱：一次并行跑 10～15 条命令，长网页和日志先压成 <8.8KB 目录图再喂给 AI；反重力总耗时 61.5 秒 → 20.9 秒，Claude Code 账单 $0.43 → $0.22

• 5 秒一键装完还能秒卸：兼容 Antigravity / Claude Code / Codex / Cursor / Windsurf，自带纯本地面板实时看省了多少时间和 Token

免费 MIT 开源，Windows 10/11 直接下 Release 里的 exe 跑一行命令就接好了（原推 @qwinkletee / @studio_yebisu），开源地址：

https://t.co/kp4vfTN1gA

[video](https://video.twimg.com/amplify_video/2130125043808239616/vid/avc1/960x1080/YyO7tyHe56USe594.mp4?tag=29)

把仓库地址甩给你的 agent 让它配好就行https://t.co/cWZ0A13x3u

## 相关页面


