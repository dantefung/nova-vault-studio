---
title: "土豆姐 poteto：「software factory」是个该死的空词——把 Agent 判断推入确定性的 7 层清单"
date: "2026-12-07"
source: "X/Twitter"
author: "@poteto"
url: "https://x.com/poteto/status/2130046873268334977"
coverImage: "../images/poteto-software-factory-dead-7-layers/001.png"
---

# 土豆姐 poteto：「software factory」是个该死的空词——把 Agent 判断推入确定性的 7 层清单

> 英文长文（3068 字）。土豆姐（lauren，xAI Grok Bot 负责人）最后一次谈「software factory」——这词被语义扩散成毫无意义的 weasel word，希望它赶紧消亡。比起空谈工厂，更该具体谈能改善 Agent 结果的技术。核心主张：大多数技术把 Agent 判断推入确定性（determinism），带来更可预测的结果、更高 token 效率、代码库自我治理，且不锁定任何厂商专有产品（是你自己拥有的代码）。极少数需要 Agent 判断的规则/技能才需 eval 验证是否真改善结果——用任意 harness 让 agent 自己搭 eval suite 即可。最好的「工厂」是你自己用代码设计建造的。附 AIE talk 提炼的 7 层清单：① 代码形状（类型系统让非法状态不可表示、深模块、codemod 改语法树、删死代码）；② 静态分析（类型检查/自定义 lint/架构与导入边界/死代码检测）；③ 测试（集成与 E2E 多于单测、快照/黄金测试、属性测试、模糊测试、模型测试、差异测试、契约测试、变异测试）；④ 形式化方法（TLA+ 模型检查、Lean/Coq 证明助手、Z3 SMT）；⑤ 运行时（运行时验证/断言/不变量、确定性模拟测试 FoundationDB/Antithesis、录制回放、可观测性、feature flag、金丝雀）；⑥ 反馈环（CI 门禁、可复现构建、沙箱、快速测试循环、evals）；⑦ Agent 判断（仅上面工具都无法决策时才用规则/技能/prompt/code review）。附 YouTube AIE talk 链接。

<!-- more -->

here's the last thing i'll say about "software factory" - a term that has been so semantically diffused to become a meaningless weasel word. i really hope that this term dies off soon. it was perhaps useful a couple of months ago, but these days i think it's worth being more concrete and to talk about concrete techniques you can use to actually improve outcomes with agents.

here's a big (not exhaustive) list of things i extracted from my AIE talk you can ask your agents to research for you and explain. the best part is that you as a software engineer can upgrade your craft and learn about these things and implement it yourself in your codebase.

most of these techniques push agent judgment into determinism, leading to more predictable results, and much more token efficiency as your codebase governs itself. and it doesn't lock you into any vendor's proprietary products, since it's code you own yourself.

there is a tiny sliver of things that require agent judgment in the form of rules or skills. these need to be eval-ed so you can rigorously confirm if they actually improve outcomes or not. but you can build an eval suite for this yourself easily with any harness, just ask your agent

the best "factories" are the ones you build and design yourself with your own code!

---

1. Codebase shape (the right thing is the easy thing)

• Type systems, making illegal states unrepresentable, refinement types

• Refactoring, deep modules, clear module boundaries

• Codemods for repo-wide changes, done with tools that edit the syntax tree instead of find-and-replace

• Deleting dead code and legacy APIs so agents can't copy the wrong pattern

2. Static analysis (catches problems before anything runs)

• Type checking, custom lint rules, formatters

• Architecture and import-boundary checks, dependency rules

• Dead code and unused-export detection

3. Testing (checks behavior on examples)

• Integration, and end-to-end tests (less unit tests)

• Snapshot/expect and golden tests

• Property-based testing, fuzzing

• Model-based testing, differential testing (comparing two implementations), contract tests

• Mutation testing, which checks whether your tests would actually catch a bug

4. Formal methods (proves behavior on all inputs)

• Model checking with TLA+

• Proof assistants like Lean or Coq

• SMT solvers like Z3, design by contract

5. Runtime (checks what actually happens in production)

• Runtime verification, assertions, invariants

• Deterministic simulation testing (FoundationDB and Antithesis do this), record and replay

• Observability and tracing, feature flags, canary releases

6. The feedback loop (what makes all of the above usable by agents)

• CI gates, hermetic and reproducible builds, sandboxed environments

• Fast test loops, evals

7. Agent judgment

• Rules, skills, prompts, and code review, only for things no tool above can decide

https://www.youtube.com/watch?v=O_zcc6Xl12g

https://x.com/poteto/status/2130048297712636033

![](../images/poteto-software-factory-dead-7-layers/001.png)

## 相关页面

- [[concepts/pstack-engineering]]
- [[sources/suoha-lauren-prompt-ultimate-guide]]
