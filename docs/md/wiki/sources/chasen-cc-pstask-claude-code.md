---
title: "魔改 pstack 为纯工程版 CC-Pstask，Claude Code 可直接安装"
date: "2026-12-21"
source: "X/Twitter"
author: "Chasen (@chasen_liao)"
url: "https://x.com/chasen_liao/status/2134921593835196578"
---

# 魔改 pstack 为纯工程版 CC-Pstask，Claude Code 可直接安装

> Chasen 觉得原始 pstack 在 Claude Code 里不好用，自己魔改成 CC-Pstask 开源。四块改动：只留 52 个纯工程核心 Skill、平时零上下文开销（不塞全局 SessionStart 钩子）、做 CC 原生适配（修掉 Cursor 专属字段、打通子 Agent 调度与 Worktree 隔离）、自带 /sync-upstream 同步上游。

<!-- more -->

觉得土豆姐的原始 pstack 插件在 Claude Code 里不太好用，干脆自己魔改了一个纯工程版 CC-Pstask，开源出来给大家直接安装配置

主要改了四块：

1 只留 52 个纯工程核心 Skills

保留了 22 个 Playbooks、24 条第一性工程原则，还有 architect、interrogate、arena、swarm、blast-radius 这些硬核研发技能，直接砍掉 bro、ketchup、ketchup-video、make-bot-ui 等 8 个非工程噪音

2 平时零上下文开销

不塞全局 SessionStart 钩子，51 个技能默认按需触发，日常简单任务不白占系统提示词和 token

3 做了 Claude Code 原生适配

修掉了上游 Cursor 专属模型字段导致的 Agent 工具报错，打通 CC 的子 Agent 调度、Worktree 隔离和模型按角色动态传参，默认给了一套高低混搭的 small 档位，跑 /setup-pstack 就能随时切 small / medium / large

4 自带 /sync-upstream 同步上游

上游 cursor/plugins 更新时，进仓库跑一下 /sync-upstream 就能自动甄别新技能并三方合并，不用每次手动重改适配

在 Claude Code 里可以直接用插件市场装：

- /plugin marketplace add Chasen-Liao/CC-Pstask
- /plugin install cc-pstask@cc-pstask

想用无前缀的 /poteto-mode、/how、/interrogate 短命令，直接把下面这句话发给 Agent 让它帮你装：

「帮我把 https://github.com/Chasen-Liao/CC-Pstask 按 README 里的本机直装方式安装并配置到 Claude Code 全局环境，装完告诉我怎么用 /setup-pstack 切模型档位」

https://github.com/Chasen-Liao/CC-Pstask

## 相关页面


