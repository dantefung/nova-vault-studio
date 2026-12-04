---
title: "yiqiangchen：审计并裁剪 Agent -facing 的非结构化文本"
date: "2026-12-04"
source: "X/Twitter"
author: "@yiqiangchen_"
url: "https://x.com/yiqiangchen/status/2128678610890547347"
---

# yiqiangchen：审计并裁剪 Agent -facing 的非结构化文本

> 转述土豆姐 @poteto 观点：代码注释给 Agent 偷懒机会（避开复杂改动、用注释描述特殊性），在 Agent 时代这种实现会被快速复制传染；进一步从「代码注释」延伸到非结构化文本（提示词、Markdown、技能文件、规则），认为大部分是累赘甚至影响模型性能，能在代码中清晰表达的就该去掉。作者赞同并指出「代码是给人看的+充分注释」观念已过时——现在拿到项目第一反应是「hey claude 介绍这个项目」。附土豆姐的审计提示词：清点仓库所有 agent-facing 文本（AGENTS.md/skills/cursor rules/架构文档）及字节数，把每条声明分类为（重述代码或类型→删；可机械强制→转 linter/编译检查/类型 API/测试后删；不可约判断→仅精简保留）；先把可强制规则移进 CI/lints/tests 再删散文、把根指令缩到自动检查抓不到的部分；保留前做盲测消融 eval（选 1-2 个真实任务、客观 rubric、仅对盲测 diff 与构建产物评分、独立裁判模型+自动探测测试）；出评分卡指出哪些文档/skills 从未被打开、额外文本何处有害/有益，删掉未通过预注册裁剪规则的内容，反复出现的失败模式转成测试或 linter 而非新增散文。

<!-- more -->

土豆姐 @poteto 之前在演讲中说过，代码注释给了 Agent 偷懒的机会，Agent 可能会倾向于避开复杂的改动，而通过几行注释描述场景的特殊性，显然这对项目的迭代是有毒的，尤其是当今这种使用 Agent 进行开发的时代，这种有毒的实现会在项目内被快速复制并传染。

在最新的推文中，土豆姐将这一观点从“代码注释”进一步延伸到了非结构文本（例如提示词、Markdown 文档、技能文件和规则等等），她觉得大部分的非结构化文本都是累赘，这些存在甚至会影响模型的性能，如果能将其在代码中清晰的表达出来，那就应该去掉额外的文本。

我非常赞同。

大家是否记得在学习软件开发的时候，我们都接受过一个原则，代码是给人看的，所以优雅的代码结构和充分的注释是必要的。但这个观念现在看起来已经完全过时了，在 Agent 时代的开发中，不仅代码（包含注释）我们已经完全不看了，甚至很多时候我们都懒得再去阅读 README 文档，拿到新的项目源码第一反应就是“hey claude，请你给我介绍一下这个项目”。

土豆姐还贴心的给大家准备了一份提示词，用于清理项目中的非结构化文本，英文版在原推评论区，中文版我放在当前评论区了。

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

审计本仓库中所有面向 Agent 的非结构化文本（包括 AGENTS.md、skills、cursor rules、架构/规格说明的 markdown 文档等），尽可能将其中内容替换为可执行代码、类型定义、linter 规则和测试。然后通过实验证明哪些文本真正值得占用上下文窗口。

1. 盘点：列出每一个文档、规则和 skill 文件，标注其字节大小，并将其中的每条声明分类为：
   - 复述了代码或类型定义的内容（删除）
   - 可机械强制执行的内容（转换为 linter、编译器检查、类型化 API 或测试后，删除原文）
   - 不可简化的判断性内容（仅在表述简洁时才考虑保留）

2. 精简与强制执行：优先将可强制执行的规则迁移到 CI/linter/测试中，删除无效的散文描述，并将根指令缩减为仅包含自动化检查无法覆盖的部分。

3. 在保留任何剩余指令/skills 之前，先进行盲测消融评估：
   - 从本仓库中选取 1-2 个具有代表性的真实任务，配有客观评分标准和压力测试。
   - 运行前预先注册裁剪规则（例如：除非较大文本集的中位数得分比较小文本集高出至少 2 分，否则舍弃较大文本集）。
   - 在仅文本内容不同的干净提交上，对每种条件运行 3 次全新的隔离重复实验：
   - A：完整当前指令/skills
   - B：仅领域相关指令
   - C：仅最简根指令（0 个 skills/额外文档）
   - 审计对话记录以检查泄漏情况（核实实际打开了哪些文件，而非仅停留在系统提示词中）。
   - 仅对盲测的 diff 和构建产物进行评分（去除分支名、SHA 和备注），使用独立的裁判模型 + 自动化探测测试。

4. 报告评分卡，指出哪些文档/skills 从未被打开、额外文本在何处造成伤害或提供帮助，并删除所有未通过预先注册裁剪规则的内容。将任何反复出现的失败模式转化为测试或 linter，而不是新增散文。

## 相关页面

- [[sources/cu30rry-pstack-principles-playbook]]
- [[concepts/agent-skill]]
- [[concepts/guard-the-context-window]]
