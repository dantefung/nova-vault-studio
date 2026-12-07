---
title: "servasyy：年度最佳提示词——仓库非结构化文本审计（中文版）"
date: "2026-12-06"
source: "X/Twitter"
author: "@servasyy_ai"
url: "https://x.com/servasyy_ai/status/2129582581628989944"
---

# servasyy：年度最佳提示词——仓库非结构化文本审计（中文版）

> 土豆姐审计提示词的中文完整版，被称为年度最佳：审核仓库所有面向代理的非结构化文本（AGENTS.md/技能/cursor rules/架构规范 Markdown），尽可能替换为可执行代码、类型、lint 和测试，再用实验验证哪些文本真正值得占用上下文窗口。四步：清单（每条声明分类：重述代码→删/可机械强制→转 lint 类型 API 测试后删/不可约判断→仅精简保留）；精简与强制执行（可强制规则移进 CI/lints/tests，根指令只留自动检查抓不到的）；盲法消融评估（挑 1-2 真实任务+客观 rubric+压力测试、预注册剪枝规则、3 条件各 3 隔离副本 A 完整/B 仅领域/C 最小根指令、审计 transcript 泄露、仅对盲测 diff 与构建产物打分用独立裁判+自动探测测试）；汇报评分卡、删掉违反规则的内容、失败模式转测试或 lint 而非新文本。

<!-- more -->

据说这个是年度最佳的提示词：

审核此仓库中所有面向代理的非结构化文本（AGENTS.md、技能、光标规则、架构/规范 Markdown 文档），并尽可能将其替换为可执行代码、类型定义、代码检查和测试。然后通过实验验证哪些文本真正值得拥有上下文窗口。

1. 清单：列出所有文档、规则和技能文件，包括其字节大小，并将每项声明分类为： - 重述代码或类型（删除） - 可机械地强制执行（转换为代码检查器、编译器检查、类型化 API 或测试，然后删除文本） - 不可简化的判断（候选人只有在言简意赅的情况下才可保留）

2. 精简和强制执行：首先将可强制执行的规则移至 CI/lints/测试中，删除无用的文字，并将根指令缩减到仅包含自动检查无法捕获的内容。

3. 在保留任何剩余指令/技能之前，进行一次盲法消融评估： - 从该代码库中挑选 1 到 2 个具有代表性的真实任务，并制定客观的评分标准和压力测试。 - 在运行之前预先注册一个修剪规则（例如：除非较大的文本集的中位数比较小的文本集至少高出 2 个点，否则删除较大的文本集）。 - 对每个条件运行 3 个全新的、相互隔离的副本，这些副本使用干净的提交，这些提交仅在待测文本上有所不同： - A：完整的当前指令/技能 - B：仅限域的指令 - C：仅需最少的根指令（0 个技能/额外文档） - 审核日志记录是否存在泄露（验证哪些文件实际被打开，哪些文件只是停留在系统提示符中）。 - 仅对盲测差异和构建产物（去除分支名称、SHA 和注释）进行评分，使用单独的评判模型和自动探测测试。

4. 汇报评分卡，指出哪些文档/技能从未被打开，额外的文本在哪些方面起到了促进或阻碍作用，并删除所有违反预设清理规则的内容。将任何反复出现的失败模式转化为测试或代码检查，而不是新的文本。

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
