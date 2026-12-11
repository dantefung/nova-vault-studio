---
title: "Opening a PR"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/poteto-mode/playbooks/opening-a-pr/"
---

# Opening a PR

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/poteto-mode/playbooks/opening-a-pr)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/poteto-mode/playbooks/opening-a-pr.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/opening-a-pr.md)（提交 `aa9d1df`）

### Opening a PR

其他每个 playbook 结束时都会调用它。

在从 trunk 切出的 git worktree 里工作，不要混入无关工作。把改动整理成小而易落地的 commit。提交前用 `cursor-team-kit` 的 `/deslop` 检查 diff。

标题格式：`type(scope): subject`。改动由某个真实符号承载时，在标题里点名它。正文是给评审者看的简短说明，不超过 40 行，按顺序使用以下 `##` 标题，空的部分省略：`## Why`、`## What changed`、`## Scope`、`## Tradeoffs`（只写评审者可能追问的已拒绝方案）、`## Blast Radius`、`## Verification`。

stack 后续 PR 以父分支为 base。PR 通过运行提供的 PR 工具创建，并设 `draft: false`。没有 PR 工具时，用不带 `--draft` 的 `gh pr create`；若 Origin CLI 能识别仓库，则用 `origin pr create --status open`。开 PR 不会启动 babysit。
