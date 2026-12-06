---
title: "独立开发者狐狸：审计 Agent-facing 文档的实践反馈"
date: "2026-12-05"
source: "X/Twitter"
author: "indie_maker_fox"
url: "https://x.com/indie_maker_fox/status/2129003071812620699"
coverImage: "../images/indie-maker-fox-audit-agent-text-empirical/001.jpg"
---

# 独立开发者狐狸：审计 Agent-facing 文档的实践反馈

> 实践土豆姐的审计提示词：思路巧妙在「把能自动化的规则写成代码或测试而非留文档」+「盲测对比实验决定哪些文档值得留」，而非瞎猜。用 Gemini Neon 按项目规模可能启动几十个 subagent 依次处理，约消耗 AI Pro 5 小时额度。在 TanStarter 和 MkSaaS 模板中都试了，基本把项目中的文档都删了——代码即真相，代码能自解释就无需文档。最终值得留的主要是 ADR（架构决策记录），matt skills 会自动写。附 1 张配图。

<!-- more -->

土豆姐最新的这个提示词真的不错，可以将项目中的垃圾文档全部干掉，非常推荐大家都去试试看，代码质量更上一层楼。

思路很巧妙，把能够自动化的规则写成代码或者测试，而不是留下文档。还有就是盲测，哪些文档值得留不是瞎猜，而是做对比实验。

如果是用 Gemini Neon 模型，根据项目规模，可能会陆续启动几十个 subagent 依次处理，约消耗 AI Pro 的 5 小时额度用量。

我在 TanStarter 和 MkSaaS 模板中都试了，基本上已经我放在项目中的文档都给删除了，代码即真相，只要代码可以自解释，那就无需文档说明。

什么文档是最终值得留下的内容呢？主要就是 ADR，Architecture Decision Record，也就是当初架构为什么是这么设计的记录，如果你常用 matt skills 的话，那么肯定不陌生，这套技能是自己会写这个的。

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

![](../images/indie-maker-fox-audit-agent-text-empirical/001.jpg)

## 相关页面

- [[sources/yiqiangchen-poteto-audit-unstructured-agent-text]]
- [[concepts/agent-skill]]
