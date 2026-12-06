---
title: "Stephan：pstack /no-prose 的安全用法——独立 worktree 分支"
date: "2026-12-06"
source: "X/Twitter"
author: "@Stephan_Talk"
url: "https://x.com/Stephan_Talk/status/2129399589644218785"
---

# Stephan：pstack /no-prose 的安全用法——独立 worktree 分支

> Stephan 提醒别在大型项目裸跑土豆姐的审计 prompt，除非清楚其影响；更稳妥是把 pstack 升到最新版，用内置的新 skill /no-prose 在独立 worktree 分支中安全调用。该 skill 把可强制执行规则替换为代码/类型/lint/测试，用盲测、消融实验和 LLM-as-a-judge 评测并精简项目中的非结构化文本，范围为所有面向 Agent 的非结构化文件（AGENTS.md/CLAUDE.md/.cursor/rules/**/.cursor/skills/**/架构规范文档）。建议在独立 worktree 跑 /no-prose 观察删了什么、确认安全再提 PR merge。反例：若项目 skill 通过软链接安装，删除当前项目指向的目标 skill 内容，在本项目看似无害，却不一定对其它引用该 skill 的项目无害。附 no-prose SKILL.md 源码链接与土豆姐完整审计 prompt 引用。

<!-- more -->

不建议在大型项目中裸跑 lauren 提供的这条 prompt ，除非你清楚它可能的影响

更稳妥的方法是将 pstack 升级到最新版，lauren 已经将它内置到了 pstack 新的 /no-prose skill 中，可以在 独立的 worktree 分支 中安全调用它

简单来讲，这个 skill 会将可强制执行的规则替换为代码、类型、lint 和测试

它会用盲测、消融实验和 llm-as-a-judge 评分，来评测项目中的非结构化文本以进行精简

精简范围包括所有面向智能体的非结构化文件，例如 AGENTS.md 、 CLAUDE.md 、 .cursor/rules/** 、 .cursor/skills/** 以及架构或规范文档

我觉得为了稳妥起见，更安全的方式是用一个独立的 worktree 分支来执行 /no-prose ，以观察它删掉了哪些东西，确认安全后再提 PR merge

举个反例：如果项目级 skill 的安装方式是通过软链接的方式，那么它可能删除掉当前项目指向的目标 skill 中的部分内容，这个删除在当前项目看起来是无害的，但不一定对其它同样引用该 skill 的项目无害

源码来自：https://github.com/cursor/plugins/blob/main/pstack/skills/no-prose/SKILL.md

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

## 相关页面

- [[sources/poteto-audit-unstructured-text-prompt]]
- [[sources/yiqiangchen-poteto-audit-unstructured-agent-text]]
- [[sources/indie-maker-fox-audit-agent-text-empirical]]
- [[concepts/pstack-engineering]]
