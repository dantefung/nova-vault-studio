---
title: "ResetTor：土豆姐审计提示词的 4 步安全推进法"
date: "2026-12-05"
source: "X/Twitter"
author: "@ResetTor"
url: "https://x.com/ResetTor/status/2129178313608597722"
coverImage: "../images/reset-audit-prompt-4-step-control/001.jpg"
---

# ResetTor：土豆姐审计提示词的 4 步安全推进法

> 土豆姐审计提示词涵盖盘点/重构/批量实验/删文件，不建议无检查点一次性放任 Agent 自动删库。4 步：① 锁定边界只执行盘点，输出完整盘点表和分类方案经确认再进第 2 步（防误判关键业务暗知识）；② 审核文档转代码改动，把可机械化规则写成 ESLint/Ruff/TS 严格类型/架构单测，删旧文档前先跑通全部 CI；③ 确认实验方案与预算后跑盲测（3 条件×3 重复=9 次完整任务+独立裁判，先确认 Issue/PR 与 Rubric、预注册剪枝阈值、worktree 隔离脚本）；④ 验收记分卡与合入清理，核对从未打开/负收益文件，检查高频失败模式已沉淀为测试或 lint。

<!-- more -->

土豆姐（@poteto ）的这条提示词涵盖盘点、重构、批量跑实验和删文件，不建议在毫无检查点的情况下一次性放任 Agent 自动删库，建议按以下 4 步推进：

1. 锁定边界并启动阶段 1（盘点）
   将原提示词发给 Agent，同时在末尾补充一句控制指令，例如：“先只执行第 1 步，输出完整盘点表和分类方案，经我确认后再进入第 2 步。” 这样可以防止 Agent 误判某些关键业务暗知识。
2. 审核“文档转代码”改动（阶段 2）
   确认分类表后，让 Agent 执行第 2 步，把可机械化规则写成具体的 ESLint / Ruff / TypeScript 严格类型 / 架构单测，并要求它在删除旧文档前先跑通全部 CI 检查。
3. 确认实验方案与预算后再跑盲测（阶段 3）
   3 组条件 × 3 次重复（共 9 次完整任务运行）+ 独立裁判打分，会消耗较多的时间与 Token。建议先让 Agent 给出：
   • 选定的 1–2 个历史真实 Issue/PR 任务及客观 Rubric；
   • 具体的预注册剪枝阈值（可根据你的评分满分制调整，如 10 分制下领先 1 分或百分制下领先 5 分）；
   • 基于 git worktree 和全新会话的隔离运行脚本及去标识脚本。
   人工确认任务足够有代表性、成本可控后，再批量执行。
4. 验收记分卡与合入清理（阶段 4）
   对照 Agent 提交的记分卡与会话审计结果，核对被标记为“从未打开”或“负收益”的文件，合并最终清理 PR，并检查高频失败模式是否都已沉淀为自动化测试或 Lint 规则。

here's a prompt you can try

Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.

1. Inventory: list every doc, rule, and skill file, its byte size, and classify each claim into:
   - Restates code or types (delete)
   - Mechanically enforceable (convert into a linter, compiler check, typed API, or test, then delete the prose)
   - Irreducible judgment call (candidate to keep, only if concise)

2. Prune and enforce: move enforceable rules into CI/lints/tests first, delete the dead prose, and shrink root instructions to only what automated checks cannot catch.

3. Run a blinded ablation eval before keeping any remaining instructions/skills:
   - Pick 1 to 2 representative real tasks from this repo with an objective rubric and stress tests.
   - Pre-register a prune rule before running (for example: drop the larger text set unless its median beats the smaller set by at least 2 points).
   - Run 3 fresh isolated replicates per condition on clean commits that differ ONLY in the text under test:
   - A: full current instructions/skills
   - B: domain-only instructions
   - C: minimal root instructions only (0 skills/extra docs)
   - Audit transcripts for leaks (verify which files were actually opened vs just sitting in the system prompt).
   - Grade blinded diffs + built artifacts only (strip branch names, SHAs, and notes) using a separate judge model + automated probe tests.

4. Report the scorecard, which docs/skills were never opened, where extra text hurt or helped, and delete everything that fails the pre-registered prune rule. Turn any recurring failure modes into tests or lints, not new prose.

![](../images/reset-audit-prompt-4-step-control/001.jpg)

## 相关页面

- [[sources/stefan-pstack-no-prose-safe-worktree]]
- [[sources/poteto-audit-unstructured-text-prompt]]
- [[sources/yiqiangchen-poteto-audit-unstructured-agent-text]]
