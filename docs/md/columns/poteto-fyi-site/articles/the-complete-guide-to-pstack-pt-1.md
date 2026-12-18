---
title: "pstack 完全指南（第一部）：验证就是一切"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/the-complete-guide-to-pstack-pt-1/"
---

# pstack 完全指南（第一部）：验证就是一切

> 在 agent 工具箱里，最高优先级的是一套高质量的「验证技能」——它更像关键基础设施而不是普通 skill。只要 agent 能自己闭环验证，你就不再是瓶颈；再配合 agent 友好的 CLI、Feature Map 与云端并行，整个团队（包括非工程师）的产出可以被放大 100–1000 倍。

## 核心论点

在 agent 工具箱里，最高优先级的是一套高质量的「验证技能」——它更像关键基础设施而不是普通 skill。只要 agent 能自己闭环验证，你就不再是瓶颈；再配合 agent 友好的 CLI、Feature Map 与云端并行，整个团队（包括非工程师）的产出可以被放大 100–1000 倍。

## 核心干货

- 验证的定义：agent 能自己验证工作是否正确，因此可以一直干到成功为止，而不用你在环路里当瓶颈；做好这件事，团队产出可提升 100-1000 倍。
- 用 /create-verification-skill 生成一套验证技能（含一个小 CLI 与 Feature Map）；技术栈要选「可调试」的：Electron/Web 用 CDP，iOS 用模拟器；必要时自建调试工具，甚至为此换技术栈。
- 「Build the Lever」：给 agent 工具，而不只是 markdown。CLI 要可组合（John Ousterhout 的 deep modules）、破坏性命令带 --dry-run、用子命令渐进披露、错误信息要告诉 agent 下一步该做什么、--help 要丰富、输出机器可读（JSON）。
- 别一上来就用 worktree 堆并行（吃存储与机器资源，视仓库与机器大约只到 10 个）：改用云端 agent——它们有真实计算机，能装依赖、跑应用、录屏截图；首次构建后做快照，后续启动很快。
- Feature Map 是「materialized memory」：一张可搜索的功能地图（功能是什么、用户视角怎么到达、怎么用 CLI 驱动、有哪些坑），由 agent 自动生成；而代码库本身就是终极形态的记忆。
- 维护同样是基础设施级工作：至少每天跑一次 /maintain-verification-skill；用 /swarm 扇出大量云端 agent 跑验证（确认性能收益、模糊测试防回归）；把验证技能塞进 routines/automations 自动复现用户报告，甚至自动修。

## 提示词与技法

### 开新功能（带证据）

```text
/poteto-mode build `<description of feature, any useful context>`. use /control-app to verify your changes and show me a video and screenshots as proof
```

把「验证」写进 prompt 本体：不是让它写完就算，而是要用 /control-app 跑一遍并交出视频与截图。

### 在 bot 里派云端 agent 建功能

```text
spawn a cloud agent to use /poteto-mode to build `<description of feature, any useful context>`. use /control-app to verify your changes and show me a video and screenshots as proof
```

在 Grok Bot 里让 bot 去「派活」而不是自己干：bot 当协调者，上下文窗口保持干净，云端 agent 拥有独立机器与全套模型。

### 性能工作（先测基线再证明收益）

```text
spawn a cloud agent to use /poteto-mode to improve the initial loading time of our app. first use /control-app to take a trace of the status quo, and identify opportunities for improvement. then do a targeted fix and use /control-app + a /swarm to confirm the win
```

先用 trace 量化现状，再做定点优化，最后用 /swarm 扇出足够样本量来证明赢了多少——而不是靠感觉。

### 验证 CLI（control-atlas 示例）

```text
node .cursor/skills/verify-atlas/control-atlas.mjs doctor
node .cursor/skills/verify-atlas/control-atlas.mjs new-session
node .cursor/skills/verify-atlas/control-atlas.mjs send "list open tasks in this project"
node .cursor/skills/verify-atlas/control-atlas.mjs snapshot
node .cursor/skills/verify-atlas/control-atlas.mjs screenshot /tmp/atlas-proof.png
```

把「怎么驱动应用」固化成一个小 CLI：健康检查、开新会话、发消息、抓无障碍快照、截图取证；agent 跑一条命令胜过写一次性脚本。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2094457600259842065。
