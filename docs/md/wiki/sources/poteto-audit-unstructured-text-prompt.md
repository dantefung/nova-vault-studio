---
title: "土豆姐：审计并裁剪 Agent-facing 非结构化文本的提示词（原文）"
date: "2026-12-03"
source: "X/Twitter"
author: "lauren (@poteto)"
url: "https://x.com/poteto/status/2128595523787431957"
---

# 土豆姐：审计并裁剪 Agent-facing 非结构化文本的提示词（原文）

> 土豆姐两条原推合并：① 代码库里大部分非结构化文本是累赘，自律就该跑 evals，它可能损害模型性能，能在代码里表达清楚就不需要文本。② 审计提示词：清点所有 agent-facing 文本（AGENTS.md/skills/cursor rules/架构文档）及字节数，每条声明分类（重述代码→删；可机械强制→转 linter/编译检查/类型 API/测试后删；不可约判断→仅精简保留）；先把可强制规则移进 CI/lints/tests 再删散文；保留前做盲测消融 eval——选 1-2 真实任务+客观 rubric，预注册裁剪规则（如大文本除非中位数比小文本高至少 2 分否则丢弃），在只差被测文本的干净 commit 上跑 3 组独立重复（A 完整指令/skills、B 仅领域指令、C 仅最小根指令），审计 transcript 泄露、只对盲测 diff 与构建产物评分（去分支名/SHA/备注）、用独立裁判模型；出评分卡指出哪些文档从未被打开、额外文本何处有害/有益，删掉未通过规则的内容，反复失败模式转成测试或 linter 而非新增散文。

<!-- more -->

increasingly feel like most if not all of the unstructured text you have in your codebase is a liability

if you're being disciplined about it you should run evals. you may be surprised to see that it can hurt model performance

much better to make it obvious in code so no text is needed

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

- [[sources/yiqiangchen-poteto-audit-unstructured-agent-text]]
