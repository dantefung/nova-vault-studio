---
title: "审计所有非结构化 agent 文本（四步提示词）"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/prompts/audit-all-unstructured-agent-facing-text-four-step-prompt/"
---

# 审计所有非结构化 agent 文本（四步提示词）

> 一条可直接使用的四步审计提示词：清点仓库里所有面向 agent 的非结构化文本（AGENTS.md、skills、cursor 规则、架构/规格 markdown）及其字节数，把每条断言分为“复述代码”“可机械执行”“不可约的判断题”；先把可执行的搬进 CI/lint/测试再删散文；对剩下的文本做盲测消融实验（A 全量 / B 仅领域 / C 最小根指令，每条件 3 次隔离重复、预注册剪枝规则、独立评委模型打分），最后删掉没通过规则的一切，并把反复出现的失败模式变成测试而不是新文字。

## 中文提示词（对照翻译）

```text
审计这个仓库里所有面向 agent 的非结构化文本（AGENTS.md、skills、cursor rules、架构/规格类 markdown 文档），并尽可能把它们替换成可执行的代码、类型、lint 和测试。然后用实证方法证明：到底哪些文本真的配占用它的上下文窗口。

1. 清点：列出每一份文档、规则和 skill 文件及其字节数，并把每一条声明归类为：
   - 只是复述代码或类型（删掉）
   - 可以机械地强制执行（改造成 linter、编译器检查、类型化 API 或测试，然后删掉这段散文）
   - 不可约的判断题（候选保留对象，但前提是足够简洁）

2. 精简并强制执行：先把可强制执行的规则搬进 CI/lint/测试，再删掉失效的散文；把根指令压缩到只剩自动检查抓不到的那部分。

3. 在保留任何残余指令/skill 之前，先跑一次盲测消融评估：
   - 从这个仓库里挑 1 到 2 个有代表性的真实任务，配上客观的评分标准和压力测试
   - 开跑之前先预注册一条裁剪规则（例如：除非较大文本集的中位数比小文本集至少高 2 分，否则丢掉较大的那个）
   - 每个条件在「只差被测文本」的干净 commit 上跑 3 次全新的隔离重复：
     - A：完整的当前指令/skill
     - B：仅限领域的指令
     - C：只有最小根指令（0 个 skill/额外文档）
   - 审计 transcript 有没有泄漏（确认哪些文件真的被打开过，而不是只是躺在系统提示里）
   - 只给盲化后的 diff 和构建产物打分（去掉分支名、SHA、备注），用独立的裁判模型加自动化探针测试

4. 汇报评分卡：哪些文档/skill 从来没被打开过，多余的文本在哪里帮了忙、在哪里拖了后腿；删掉所有没通过预注册裁剪规则的内容。把反复出现的失败模式变成测试或 lint，而不是再写一段新散文。
```

## 原版英文提示词（逐字）

```text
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

## 适用场景

当你怀疑 AGENTS.md / skills 已经膨胀、或想证明某段规则到底值不值那点上下文时；适合交给一个专门的 Project agent 跑完整轮审计。

## 核心洞察

文字只有两种去处：变成可执行的约束，或被实验证明值得占用上下文；两者都不满足就该删。

## 完整英文原帖

```text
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
```

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖；中文版为对照翻译，非原帖原文 https://x.com/poteto/status/2128595523787431957。
