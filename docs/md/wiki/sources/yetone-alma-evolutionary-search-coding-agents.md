---
title: "Alma 把 Karpathy 的演化搜索工作流做进看板：多个 Coding Agent 并行试错"
date: "2026-12-31"
source: "X/Twitter"
author: "yetone (@yetone)"
url: "https://x.com/yetone/status/2138421135159230594"
---

# Alma 把 Karpathy 的演化搜索工作流做进看板：多个 Coding Agent 并行试错

> 受 Karpathy 软件工厂（autoresearch）启发，Alma v0.4.3210 把「演化搜索」工作流做进看板和 Legion：人定目标与边界，多个 Coding Agent 在独立 worktree 并行试错，看门狗防早停，宿主机真实校验 + 独立代码审查裁判，更优且更简洁的保留推进、失败自动回退归档到 Git ref，主分支全程零污染。

<!-- more -->

受 Karpathy 软件工厂（autoresearch / https://spawn.sh/）启发，把这套「演化搜索」工作流直接做进了 Alma v0.4.3210 的看板和 Legion 里。

核心思路很简单：不再指望靠几轮对话一次写对，而是人定目标与边界，多个 Coding Agent（Claude Code / Codex / OpenCode 等）在独立 worktree 里并行试错，看门狗防早停；由宿主机真实校验 + 独立代码审查做裁判，更优且更简洁的保留推进，失败的自动回退并归档到 Git ref。主分支全程零污染，天亮打开 Diff 和日志一键合并或建 PR。

不用写脚本，也不用自己配验证命令——看板自动驾驶和 Legion 小队都支持直接用自然语言描述验收目标，大模型自动读仓库推导并宿主机干跑自检。

Desktop / Server / CLI / iOS / Android 已同步更新：https://alma.now/

[video](https://video.twimg.com/amplify_video/2138420446513254400/vid/avc1/1920x1080/jsVWuToXmwH1fbdD.mp4?tag=29)

## 相关页面

- [[sources/jamesda-orca-ssh-worktree-design-mode-tips]]
- [[sources/khazix-agent-autoloop-open-source-architecture]]
- [[sources/poteto-software-factory-dead-7-layers]]
