---
title: "仓库里的 AGENTS.md、Cursor rules、Skill 文档越堆越厚，AI 反而越来越笨"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/fix/bloated-markdown/"
---

文本清债 /correct · /no-comments Subtract Before You Add · Guard the Context Window
# 仓库里的 AGENTS.md、Cursor rules、Skill 文档越堆越厚，AI 反而越来越笨

Lauren 12 月 3 日高赞实战 Prompt（1.8 万赞）：把仓库里所有面向 Agent 的非结构化文本做一次彻底审计，能删的删、能转 Lint/类型/测试的全部下沉到确定性代码。
```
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
```

## 对应的 pstack 技能

/correct · /no-comments
 [pstack 官方仓库 ↗](https://github.com/cursor/plugins/tree/main/pstack)
## 背后原则

Subtract Before You Add · Guard the Context Window

## 这条提示词的完整拆解
 [审计所有非结构化 agent 文本（四步提示词）  完整原帖 · 适用场景 · 核心洞察](../prompts/audit-all-unstructured-agent-facing-text-four-step-prompt.md)
## 其他翻车场景

* [需求太乱、信息太杂，怕 AI 理解歪了白干一小时](vague-intent.md)
* [叫 AI「优化一下」或「重构一下」，它只敷衍改了两三行](timid-output.md)
* [心里大概知道想要什么体验，但专业词匮乏、怎么描述 AI 都做不到位](cant-name-it.md)
* [AI 嘴上说「已修复 / build passed」，一跑全是幻觉和假提速](fake-success.md)

非官方整理。原版提示词逐字摘录自  [X 原帖 (2026-12-03 · 18.2K likes)](https://x.com/poteto/status/2128595523787431957) 。
