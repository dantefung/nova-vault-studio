---
title: "qiwihui：pstack-all 更新——土豆姐 pstack 纯上游同步 + 多端支持 + 自动路由"
date: "2026-12-07"
source: "X/Twitter"
author: "@qiwihuix"
url: "https://x.com/qiwihuix/status/2129811962259538148"
---

# qiwihui：pstack-all 更新——土豆姐 pstack 纯上游同步 + 多端支持 + 自动路由

> pstack-all 更新：把 @poteto 的 pstack 原汁原味同步到更多 Agent 工具。① 保持 100% 纯上游同步（v0.15.51，60 个 skills），上游更新自动同步；② 修复 Antigravity 4 倍计费坑（移除插件 agents/ 目录，改内置 self/research 读 references/agents/ 提示词，避免 antigravity-cli#1890 的 4x 配额计费）；③ 新增运行端——除 Cursor/Claude Code/Antigravity 外，新增 Codex、GitHub Copilot（CLI & App）、共享 ~/.agents/skills/（支持 Gemini CLI/DeepSeek Harness/Prime Agent）；④ SessionStart 自动路由 Hook——多文件改动/架构设计/未知 bug 自动路由进 poteto-mode，内置 POSIX awk 模型表校验，支持 session hook: off 一键关闭；⑤ 零依赖 CLI 安装器 + 中文文档（已就绪 npm 打包，按需渲染仅 3.2MB），附完整 60 个 skills 中文速查表。仓库 github.com/qiwihui/pstack-all。

<!-- more -->

pstack-all 更新：把 @poteto 的 pstack 原汁原味同步到更多 Agent 工具，这次一次补齐了多端支持、自动路由和一键安装器：

1. 保持 pstack 100% 纯上游同步（v0.15.51，60 个 skills），上游更新自动同步

2. 修复 Antigravity 4 倍计费坑：移除插件 agents/ 目录，改为内置 self / research 读取 references/agents/ 提示词，避免触发 antigravity-cli#1890 的 4x 配额计费

3. 新增运行端：除 Cursor / Claude Code / Antigravity 外，新增 Codex、GitHub Copilot（CLI & App）与共享 ~/.agents/skills/（支持 Gemini CLI / DeepSeek Harness / Prime Agent）

4. SessionStart 自动路由 Hook：多文件改动、架构设计、未知 bug 自动路由进 poteto-mode，内置 POSIX awk 模型表校验，支持 session hook: off 一键关闭

5. 零依赖 CLI 安装器 + 中文文档：新增 pstack-all 安装命令行（已就绪 npm 打包，按需渲染仅 3.2 MB），附带完整 60 个 skills 中文速查表

仓库：https://github.com/qiwihui/pstack-all

## 相关页面


