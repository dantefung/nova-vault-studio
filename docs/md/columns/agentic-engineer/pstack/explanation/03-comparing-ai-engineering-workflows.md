---
title: "`pstack` 与主流 AI 工程工作流对比"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/explanation/03-comparing-ai-engineering-workflows.html"
---

# `pstack` 与主流 AI 工程工作流对比

很多团队跨过“对话式写代码”的阶段后，都会开始寻找更稳定的工程流程。除了 `pstack`，社区目前使用较多的还有 Matt Pocock 的 `mattpocock/skills`（代表命令 `/grill-me`）、`obra/superpowers`、`garrytan/gstack`、`EveryInc/compound-engineering-plugin` 以及规范驱动的 `github/spec-kit` 和 `BMAD-METHOD`。

这几套方案都在反对“提示词一写完就让 AI 自由发挥”，但切入点、强制门禁和沉淀经验的方式不同。理解它们的边界，有助于决定何时单用 `pstack`，何时把不同流程的优势混搭起来。

## 六套主流工作流定位总览

| 方案（来源） | 核心入口与代表命令 | 最强环节 | 沉淀经验的方式 | 最适合的团队与场景 |
| --- | --- | --- | --- | --- |
| `pstack`（Lauren Tan） | `/poteto-mode` 单入口按需路由 Playbook、Skill 与原则 | 运行时实证、存量排障调优、多模型审查（`/interrogate` `/arena`）、TLA+/Lean 4 | `/correct` 四级防错：优先改代码结构、测试与校验脚本，文字规则放最后 | 存量复杂代码库、高可靠交付、需要统一覆盖排障/性能/重构/过夜运行的团队 |
| `mattpocock/skills`（Matt Pocock） | `/grill-me` -> `/to-spec` -> `/to-tickets` -> `/tdd` -> `/code-review` | 编码前按决策树逐轮反问（附推荐答案），把需求与边界问透 | `/grill-with-docs` 写架构决策记录与术语表 | 需求模糊、接口边界未定、希望先和 AI 把设计聊透再写代码的场景 |
| `obra/superpowers`（Jesse Vincent） | `brainstorming` -> `writing-plans` -> `subagent-driven-development` -> TDD | 强制硬门禁：2 至 5 分钟原子任务、每任务独立子代理、强制红绿 TDD | 模块化技能与两阶段审查（先查规范一致，再查代码质量） | 单测基础完善、希望用强纪律防止 AI 跳过测试的研发团队 |
| `garrytan/gstack`（Garry Tan / YC） | `/office-hours` `/plan-ceo-review` -> `/review` -> `/browse` `/qa` -> `/ship` | 产品/CEO 视角评审加内置常驻 Chromium 浏览器真点真测 QA 闭环 | 角色化 `SKILL.md` 加带验证证据的 PR/CHANGELOG 发布流 | Web/SaaS 创业团队、强调前端真实交互验收与快速发版 |
| `compound-engineering`（EveryInc） | `/ce-explain` -> `/ce-plan` -> `/ce-work` -> `review` -> `/ce-compound` | 任务结束后的复利闭环：自动汇总教训供下一次计划检索 | `docs/solutions/`（带 YAML 元数据的知识库）加规则文件 | 长期迭代同一业务仓库、希望团队知识随任务积累的工程团队 |
| `github/spec-kit` 与 `BMAD-METHOD` | `/specify` -> Plan -> Tasks（Spec Kit）；多角色敏捷团队（BMAD） | 规范驱动开发（SDD），强调先签字确认正式规格文档再生成代码 | 版本化的 Markdown 规格文档或 YAML 敏捷蓝图 | 从 0 到 1 建新模块、跨多款工具协作（Spec Kit）或完整敏捷角色模拟（BMAD） |

## 逐项拆解：与 `pstack` 的核心差异

### 1. 对比 Matt Pocock 的 `/grill-me`（`mattpocock/skills`）

两套体系都反对“需求没对齐就埋头写代码”，但推进设计澄清的方法不同。

`/grill-me` 的核心机制是决策树与决策前沿：它会梳理出互相依赖的决策点，只追问前置条件已经落定的问题，并且每条问题都附带推荐答案，靠人机多轮采访把隐藏假设清零，再走 `/to-spec` 和 `/to-tickets`。

`pstack` 虽然也在编码前提供 `/in-your-own-words`、`/sharpen`、`/reframe` 和 RGDD，但更强调另一条边界：凡是能靠实验验证的技术选型，不要在对话里反复猜测，直接写最小原型用运行结果定夺，只把产品偏好留给人做决定，随后把重点放在运行时取证、对抗审查与合入。

两者非常适合配合使用：需求模糊时先跑一轮 `/grill-me` 把产品和接口边界定清，再把定型契约交给 `/poteto-mode` 执行实现、验证与审查。

### 2. 对比 `obra/superpowers`

两套体系都强调用隔离上下文的子代理防污染、用 `git worktree` 隔离分支、先定计划再写代码，但对 TDD 的刚性与流程粒度看法不同。

`superpowers` 把红绿 TDD 设成硬门禁（先写业务代码再补测试会被规则要求删掉重来），并固定拆解成 2 至 5 分钟完成的原子子任务，每个任务配独立实施子代理和“规范一致 + 代码质量”两阶段审查。

`pstack` 的 `/tdd` 主张“宁可不加测试，也不加坏测试”：只要存在低成本本地测试路径就先写失败测试；但在需要重型脚手架或脆弱 Mock 的场景（如真实界面、异步链路），允许跳过单元测试，改用 `/create-verification-skill` 跑真实运行检查兜底，同时补充了性能采样与 TLA+/Lean 4 形式化建模能力。

### 3. 对比 `garrytan/gstack`

两者都拒绝“编译通过就算完”，要求以可重复执行的真实运行结果作为交付前提。

`gstack` 的特点是把创业团队角色（`/office-hours`、`/plan-ceo-review`、`/plan-eng-review`、`/review`、`/qa`、`/ship`）与一个内置常驻 Chromium 守护进程（`/browse`）打包成开箱即用的 Web 交付流水线，前后端全栈产品团队上手最快。

`pstack` 不绑定浏览器运行时，定位更偏通用工程底座：既能配合项目自己的浏览器验收脚本，也原生覆盖后端性能剖析（`trace-forensics`、`hillclimb`）、状态机形式化证明与长时过夜无人值守流程。

### 4. 对比 `EveryInc/compound-engineering-plugin`

两套流程都认为“不能指望 AI 靠聊天记忆改掉老毛病”，任务完成后必须把教训写回仓库。

`compound-engineering` 把 `/ce-compound` 做成显式收尾阶段，将踩坑经验、成功做法和设计取舍沉淀成带 YAML 元数据的 `docs/solutions/` 知识文档，供下一次 `/ce-plan` 自动检索复用。

`pstack` 的 `/correct` 则按四级防错阶梯推进：优先调整代码结构与类型约束让错误写不出来，其次补自动化测试与静态检查拦在合并前，把“写入规则文档让 AI 阅读”排在最后一位。前者偏重团队经验知识库，后者偏重代码级硬拦截。

### 5. 对比 `github/spec-kit` 与 `BMAD-METHOD`

两者同属规范驱动派，用显式阶段产物取代即兴对话。`github/spec-kit` 通过 `specify` CLI 串联轻量 Markdown 规格流水线，并兼容 40 多款编码工具；`BMAD-METHOD` 则通过架构师、产品经理、测试等敏捷人设与 YAML 蓝图协同产出设计。

这类框架非常适合从 0 到 1 构建全新模块并长期留存正式规格文档。但在存量系统里排查线上缺陷、定位慢查询、做行为保真重构或处理 PR 讨论串时，每次都走一遍完整规格流会偏重；`pstack` 通过单入口按需加载 22 套 Playbook，在存量维护与高频日常任务里切换更轻量。

## 如何选型与混搭

如果按团队当前主力场景做单选，可以参考下面的取舍：

- **存量复杂系统日常维护、性能调优与严格代码审查**：主用 `pstack`。
- **0 到 1 的 Web/SaaS 产品迭代且强依赖浏览器验收**：可直接用 `gstack`。
- **单测基础完善、需要强制红绿 TDD 纪律防 AI 偷懒**：优先看 `obra/superpowers`。
- **重视正式规格留档、团队使用多种不同 IDE 与 CLI**：参考 `github/spec-kit` 或 `BMAD-METHOD`。
- **希望把每次排障与设计经验沉淀成可检索团队知识库**：参考 `compound-engineering`。

实际落地中不必非此即彼，一套成本较低的混搭组合是：

1. **前期需求对齐**：任务模糊时先用 `/grill-me`（或 `gstack` 的 `/office-hours`）通过多轮问答定清产品边界。
2. **编码、验证与审查**：把收敛后的边界交给 `/poteto-mode` 执行原型对比、实现、运行时验证与 `/interrogate` 审查。
3. **长期防错沉淀**：能写进类型、测试和脚本的，用 `pstack` 的 `/correct` 做硬拦截；偏业务上下文与排障思路的，按 `compound-engineering` 的做法归档到仓库文档目录。

## 下一步读什么

- 回顾单入口路由与安全自动化四阶段设计：[架构原理与安全自动化的四个阶段](02-architecture-and-safe-automation.md)
- 在编码前锁定契约与原型对比：[编码前设计契约、提问与最小原型](../how-to/03-design-contracts-and-prototypes.md)
- 将高频踩坑转化为代码级防错约束：[团队防错固化与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md)
- 查看 `pstack` 的适用边界与成本控制：[何时不用 pstack、成本控制与排障 FAQ](../how-to/14-cost-boundaries-and-troubleshooting.md)
