---
title: "Poteto：软件工厂该死，7 类把 Agent 判断推向确定性的技术"
date: "2026-12-08"
source: "X/Twitter"
author: "qiwihui (@qiwihuix)"
url: "https://x.com/qiwihuix/status/2130135057163825399"
---

# Poteto：软件工厂该死，7 类把 Agent 判断推向确定性的技术

> qiwihui 转述/翻译 Poteto 关于「software factory」的观点：该词应淘汰，真正有用的是 7 类可落地技术（代码库形状、静态分析、测试、形式化方法、运行时、反馈环、Agent 判断）及 AIE 演讲链接。

<!-- more -->

. @poteto 关于「软件工厂」（software factory）想说的最后一件事：

这个词已经被语义稀释成毫无意义的含糊话。我真希望它赶紧消亡。几个月前或许还有点用，但现在更值得说具体一点：谈谈那些真能用 Agent 把结果做更好的具体技术。

下面是一份我从 AIE 演讲里整理出来的清单（并不穷尽），你可以让 Agent 去帮你研究、解释。最好的一点是：作为软件工程师，你可以自己升级手艺，学这些东西，并亲自在代码库里落地。

这些技术大多是把 Agent 的判断推往确定性：结果更可预期，代码库越能自我约束，token 也越省。而且不会把你锁进某家厂商的专有产品，因为这是你自己拥有的代码。

只有一小撮事需要以规则或 skill 的形式留给 Agent 判断。这些必须做评测（eval），才能严格确认它们到底有没有改善结果。但你完全可以自己用任意 harness 搭一套评测套件，让 Agent 帮你就行。

最好的「工厂」，是你用自己的代码亲手设计、亲手搭建的那些。

1. 代码库形状（让正确的事变成容易的事） • 类型系统、让非法状态无法表示、精化类型 • 重构、深模块、清晰的模块边界 • 用改语法树的工具做全仓 codemod，而不是全文查找替换 • 删掉死代码和遗留 API，免得 Agent 抄错模式
2. 静态分析（在任何东西跑起来之前就抓住问题） • 类型检查、自定义 lint 规则、格式化工具 • 架构与导入边界检查、依赖规则 • 死代码和未使用导出检测
3. 测试（用例子检查行为） • 集成测试和端到端测试（少写单元测试） • Snapshot / expect 与 golden 测试 • 基于属性的测试、模糊测试 • 基于模型的测试、差分测试（对比两种实现）、契约测试 • 变异测试：检查你的测试是否真的能抓住 bug
4. 形式化方法（在所有输入上证明行为） • 用 TLA+ 做模型检查 • Lean、Coq 这类证明助手 • Z3 这类 SMT 求解器、契约式设计
5. 运行时（检查生产里真正发生了什么） • 运行时验证、断言、不变量 • 确定性仿真测试（FoundationDB、Antithesis 在做）、录制回放 • 可观测性与追踪、功能开关、金丝雀发布
6. 反馈环（让上面这些真正能被 Agent 用起来） • CI 门禁、隔离且可复现的构建、沙箱环境 • 快速测试循环、评测（evals）
7. Agent 判断 • 规则、skill、提示词、代码评审——只留给上面那些工具决定不了的事
   视频：https://www.youtube.com/watch?v=O_zcc6Xl12g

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

## 相关页面

- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/poteto-complete-guide-pstack-pt1-verification]]
