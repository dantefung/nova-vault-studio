---
title: "36 个 Skill 与 2 个内置 Agent 全量速查表"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/reference/02-skills-reference.html"
---

# 36 个 Skill 与 2 个内置 Agent 全量速查表

本速查表基于本地 `pstack` 插件源码（`v0.15.51`）整理，涵盖全部 36 个非原则类 Skill（可按需调用的任务指令包）与 2 个内置 Agent（由主会话派发执行的子代理）。文中 24 条 `principle-*` 编码原则属于单条约束规则，由 `/poteto-mode` 在执行中按需引用，不计入这 36 个工具型 Skill。

## 调用模式与通用边界

在使用下表前，先区分 `pstack` 中能力加载的三种触发方式：

- **自然语言自动触发**：在全部 36 个 Skill 中，只有 `/setup-pstack` 未设置 `disable-model-invocation: true`。当你在对话中提到配置模型或推理预算时，系统会自动加载它。其余 35 个 Skill 均禁止模型擅自加载。
- **用户显式触发**：在对话框输入 `/<name>` 直接运行对应 Skill。若你在 Claude Code 中使用该插件，命令统一带有插件前缀，即 `/pstack:<name>`，例如 `/pstack:poteto-mode`。
- **工作流内部路由**：当你启动 `/poteto-mode`（`pstack` 的任务总入口）后，它会根据任务匹配对应的 Playbook（分步执行清单），并在步骤需要时自动调用其它 Skill（例如跨模块改接口前调用 `/architect`、交付文档前调用 `/unslop`）。在 Cursor 中，用回车发送 `/poteto-mode` 仅在当前几轮生效；使用 `Option+Enter`（Mac）或 `Alt+Enter`（Windows）将其设为 Custom Mode（持久模式）后，它会在整个会话中持续生效，直到你主动退出或输入“new task”切换任务。

此外，部分 Skill 会指定独立的模型角色或文件路径作用域。例如 `/typescript-best-practices` 带有 `paths: ["**/*.ts", "**/*.tsx"]` 路径限定；`arena`、`swarm`、`interrogate` 等多代理工作流会读取 `/setup-pstack` 生成的模型配置文件（Cursor 中为 `~/.cursor/rules/pstack-models.mdc`，Antigravity 中为 `~/.gemini/config/rules/pstack-models.md`）。

## 36 个非原则类 Skill 速查表

### 入口、配置与帮助（3 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/poteto-mode` | 手动输入 `/poteto-mode`（单次或 Custom Mode 持久模式） | 任务总调度入口。把需求匹配到 22 个内置 Playbook 之一，建立待办清单，按步调用相关 Skill、Principle（执行原则）和 `poteto-agent` 完成开发与真实运行验证。 | 适合有明确验证标准的工程任务；闲聊或简单问答不要挂载。不要在提示词里硬写一长串 Skill 调用顺序，交由 Playbook 决定即可。 | [首个带验证的任务](../tutorials/01-first-verified-task.md)、[底层架构与按需路由](../explanation/02-architecture-and-safe-automation.md) |
| `/setup-pstack` | 自动触发（匹配配置/预算相关表述）或手动 `/setup-pstack` | 检测当前可用的模型列表，让你选择推理预算（`large`、`medium`、`small`），生成按角色分配模型的规则文件，并按项目情况询问是否生成运行时或形式化验证 Skill。 | 修改后的配置仅对**新开会话**生效，当前对话不会即时切换。不会跳过模型可用性校验去写入未授权的模型标识。 | [首个带验证的任务](../tutorials/01-first-verified-task.md)、[成本控制与排障指南](../how-to/14-cost-boundaries-and-troubleshooting.md) |
| `/poteto-help` | 手动输入 `/poteto-help` | 向导与选型问答。帮你排查模型配置、成本消耗、运行跑偏等问题，并针对具体任务推荐对应的 Skill 或 Playbook，附带可直接复制使用的提示词示例。 | 仅用于提问和选型指导，不会直接动手改代码。若你的消息本身是在下达研发任务（如“用 pstack 修这个 Bug”），应直接走 `/poteto-mode`。 | [写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md)、[成本控制与排障指南](../how-to/14-cost-boundaries-and-troubleshooting.md) |

### 需求打磨与沟通表达（6 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/in-your-own-words` | 手动输入 `/in-your-own-words`，或由 `/interrogate` 自动调用 | 让 AI 在动手前用自己的话复述你的目标与要解决的问题，帮你核对双方理解是否一致。 | 只做理解对齐，不写代码也不产方案。适合需求容易产生歧义时的前置确认。 | [写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md) |
| `/sharpen` | 手动输入 `/sharpen` | 先诊断当前需求缺了什么（资深专家会补充什么、最原始的一手材料是什么、用什么工具、怎么客观验证），再把提示词重写得更深入而非更庞大。 | 只返回重写后的提示词，**不会直接执行任务**。产品偏好类选择留给你自己定，实验能测出的选项则要求后续 Agent 先做原型对比。 | [写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md) |
| `/reframe` | 手动输入 `/reframe` | 根据你的代码和描述，提炼 8 至 12 个行业专业术语及邻近领域的同类解法，核验每条外部引用后，用更精准的术语重写你的需求描述。 | 当你隐约知道想做什么、但不确定业界标准叫法时使用。无法核实来源的链接与术语会被删掉，不硬凑内容。 | [写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md) |
| `/bro` | 手动输入 `/bro` | 把 AI 刚刚发出的上一条回复，去掉行话和冗长修饰，用口语化的短句重新讲一遍。 | 仅改写上一条消息的表达，不重新查代码或推翻原结论。 | [写好提示词与中途纠偏](../how-to/01-frame-prompts-and-steer.md)、[团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |
| `/unslop` | 手动输入 `/unslop`，或由 `/poteto-mode`、`/technical-writing` 等流程路由调用 | 按固定规则编号清单清理文本中的“AI 腔”，删掉空洞副词、套话、破折号、装饰性 emoji、滥用比喻和多余总结。 | 适用于文档、PR 描述、回复正文和决策日志；不负责更改技术内容本身。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |
| `/technical-writing` | 手动输入 `/technical-writing`，或由 `/poteto-mode` 在写文档/PR/提交信息时调用 | 按 Diátaxis 文档分类（教程、操作指南、参考、解释）、Google 开发者风格、简明技术英语（STE）和 `/unslop` 规范撰写或审查技术文档。 | 不用于产品界面里的终端用户文案（UI 文案应遵循产品自身规范）；写 PR 描述时要求一分钟可读完，长日志改用链接附在外部。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |

### 代码理解与上下文检索（4 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/how` | 手动输入 `/how`，或由 `/teach` 调用 | 派发只读子代理（`readonly: true`）探索代码库，从架构视角讲清楚“某模块现在怎么运行”或“新代码该放在哪一层”。 | 只读不改代码，重点回答运行机制与归属分层；若想知道“当初为什么这么设计”，改用 `/why`。 | [看懂陌生代码](../how-to/02-understand-unfamiliar-code.md) |
| `/why` | 手动输入 `/why`，或由 `/teach`、`/no-comments`、`comment-sicko` 调用 | 从提交记录、PR 讨论和历史变更（而非仅看当前源码）中查明某段代码、某个阈值或设计决策背后的原因，并给出明确引用与推断标注。 | 遇到记录缺失时会直接说明“记录未回答”，不编造原因；不负责讲解当前代码逐行如何运行。 | [看懂陌生代码](../how-to/02-understand-unfamiliar-code.md)、[评审他人 PR 与处理线程](../how-to/10-review-others-prs-and-threads.md) |
| `/teach` | 手动输入 `/teach` | 并行调度 `/how` 和 `/why`，再用逐层递增的短段落、白话例子和分步图示（如 Mermaid 流程图或架构草图）把一个模块或改动讲透。 | 目标是让你理解而非直接改代码；回答中会保留 `/why` 对历史结论确定性的严谨措辞，不把猜测说成事实。 | [看懂陌生代码](../how-to/02-understand-unfamiliar-code.md)、[评审他人 PR 与处理线程](../how-to/10-review-others-prs-and-threads.md) |
| `/recall` | 手动输入 `/recall` | 跨历史会话（按文件修改时间检索，默认近 7 天）和共享记录（Git、Issue、PR、工单、报错追踪）重建你在某个主题上的工作上下文，输出简明现状简报。 | 适合换线程后找回进度或接手积压问题；若只是恢复某一个具体分支或单次会话用 `session-pickup` 清单，若只想看当前对话最后一条消息之后的进展用 `/ketchup`。 | [看懂陌生代码](../how-to/02-understand-unfamiliar-code.md)、[长时无人值守与断点接管](../how-to/12-overnight-and-handover.md) |

### 架构设计、编码与代码审查（7 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/architect` | 手动输入 `/architect`，或由 `/poteto-mode`、`/no-comments`、`/figure-it-out` 调用 | 写代码前先梳理受影响的系统，对比两种结构方案（类型定义、函数签名、模块边界），选出状态归属单一、调用方负担最小的方案并全程跟进落地。 | 适合跨函数边界或复杂状态改动；若单次尝试分歧很大或属于重大争议设计，会自动建议改走 `/arena`。简单单函数修改无需调用。 | [契约设计与原型试探](../how-to/03-design-contracts-and-prototypes.md)、[开发新功能与重构](../how-to/05-build-features-and-refactor.md) |
| `/tdd` | 手动输入 `/tdd`，或由 `bug-fix` 清单路由调用 | 先写一个能稳定复现当前 Bug 的最小失败测试并运行确认失败，再写最小修复代码让测试通过，用执行结果证明修复有效。 | 仅在项目已有低成本本地测试路径时使用。若写单测需要大范围 Mock、搭建重型环境或测试本身极脆弱，应跳过它，改用真实接口/脚本复现验证。 | [排查与修复 Bug](../how-to/04-investigate-and-fix-bugs.md) |
| `/typescript-best-practices` | 手动输入 `/typescript-best-practices`，或配置路径匹配 `**/*.ts` 与 `**/*.tsx` | 执行 TypeScript 16 条工程规范：用可辨识联合类型与构造约束消除非法状态、禁止无校验的 `as` 强转与 `any`、在系统边界用 Schema 解析外部数据、用 `never` 做分支穷尽检查。 | 仅面向 `.ts` 和 `.tsx` 代码阅读与编辑；鼓励在本地运行真实组件或框架原语，不滥用 Mock 或在交付代码里留 `console.log`。完整 16 条对照见 [专项速查与术语表](04-specialized-reference-and-glossary.md)。 | [开发新功能与重构](../how-to/05-build-features-and-refactor.md)、[并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md) |
| `/no-comments` | 手动输入 `/no-comments`，或由 `/poteto-mode` 在提审前调用 | 派发 `comment-sicko` 清理变更范围内的多余注释和坏代码掩饰注释，然后由主代理基于它的报告逐项修复根因、运行 `/architect`（若需重构）并把关键约束固化进类型或测试。 | 只在提交评审前针对指定文件或相对 `main` 的改动执行；若 `comment-sicko` 误删白名单注释或越界改代码，主代理会回滚重跑，二次失败则中止任务。 | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md) |
| `/blast-radius` | 手动输入 `/blast-radius` | 分析一个小改动在代码搜索（grep）之外可能破坏的下游行为，找出确保本次改动安全的“唯一关键事实”，并写出实际运行外部库或目标代码的脚本来证明它。 | 只写文字分析不算完成，必须用真实脚本或复现结果来证明或标明 `unproven`；大范围重构建议配合 `/arena` 多模型交叉排查。 | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md)、[评审他人 PR 与处理线程](../how-to/10-review-others-prs-and-threads.md) |
| `/interrogate` | 手动输入 `/interrogate`，或由 `/poteto-mode` 针对争议设计调用 | 派发多个不同模型的对抗审查者（默认 3 个），各自在独立 Worktree（Git 隔离工作树）里尝试攻破你的改动或方案，只保留**有真实运行命令和报错输出**的缺陷报告。 | 纯风格吐槽、命名建议或未实际运行的猜测会被直接剔除；只负责报告被证实的问题，**不会替你修改代码**。 | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md)、[评审他人 PR 与处理线程](../how-to/10-review-others-prs-and-threads.md) |
| `/benchmark-checklist` | 手动输入 `/benchmark-checklist`，或由 `perf-issue`、`hillclimb` 清单调用 | 对性能测试数字进行七项核查（是否找到瓶颈上限、配置是否对齐生产、是否突破硬件物理极限、是否统计错误请求、是否交替运行 5 次以上、端到端占比、工作是否真被执行）。 | 任何性能提升结论或工具选型前必过此表；缺少瓶颈定位、配置未调优或未确认错误率的跑分，结论只能标为 `inconclusive`（无定论）。 | [性能定位与持续调优](../how-to/06-profile-and-optimize-perf.md) |

### 并行协作、长程托管与工具搭建（5 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/arena` | 手动输入 `/arena`，或由 `/poteto-mode`、`/architect` 调用 | 六阶段竞优流程（定标准、并发多模型、跨厂商裁判评分、选底座、手工嫁接优点、最终验证）。让多个子代理在各自隔离目录同时实现同一需求，取长补短合并出最佳方案。 | 跨厂商裁判必须避开主对话所用模型家族。适合探索关键结构方案；如果各候选方案彻底发散，说明题目没定义清楚，应重定标准再跑而非硬拼。 | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md) |
| `/swarm` | 手动输入 `/swarm`，或由 `/poteto-mode` 扇出任务时调用 | 把大任务拆成互不冲突的分片，或让多个 Worker 按同题竞速（支持 `first pass`、`rank all`、`best-of` 规则），默认在云端隔离环境并行执行并汇总为单份报告。 | 适合批量独立检查、多分支对比验证；不负责把多个版本揉合成一个代码文件（合优用 `/arena`）。只有需访问本地设备资源时才切回 `local` 环境。 | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md) |
| `/figure-it-out` | 手动输入 `/figure-it-out`，或由 `/poteto-mode` 在无合适现成 Playbook 时路由调用 | 为跨模块大迁移或无人值守长程任务现设计一套可审计流程：先明确可证伪的完成条件、风险等级与实验验证夹具，再逐单元做实验验证，并用 `/show-me-your-work` 记录决策轨迹。 | 适合耗时较长、需要事后向人交代清楚的复杂改造；简单常规任务直接由标准 Playbook 处理，不要过度设计。 | [长时无人值守与断点接管](../how-to/12-overnight-and-handover.md) |
| `/show-me-your-work` | 手动输入 `/show-me-your-work`，或由 `/poteto-mode`、`/figure-it-out` 调用 | 维护一份只追加不修改的 TSV 决策日志（默认放在本地 `decisions.tsv`），记录每个关键决策的时间、阶段、原因、证据路径和结果，并在交差前对比对话记录自查及引入异厂商模型审计。 | 跳过琐碎操作，只记决策分叉、单元验收、回滚与阻塞点；常规小任务无需开启，避免额外维护成本。 | [长时无人值守与断点接管](../how-to/12-overnight-and-handover.md) |
| `/make-bot-ui` | 手动输入 `/make-bot-ui` | 搭建一套点击页面按钮即可通过 Webhook 唤醒 Grok Bot 的本地网页控制台，包含创建 Webhook Routine、通过密钥请求卡安全收集 Sender Key、服务端转发以及可选的 Tailscale 内网穿透配置。 | 发送密钥严禁出现在前端页面、聊天文本或 Skill 文档中，必须保存在服务端配置目录；本地服务需监听 `0.0.0.0:<port>` 才能被 Tailscale 节点访问。参数清单见 [专项速查与术语表](04-specialized-reference-and-glossary.md)。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |

### 会话进度同步（2 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/ketchup` | 手动输入 `/ketchup` | 用 `/bro` 的大白话风格总结**当前对话从你上一条消息之后**发生的所有实质变化，先给配图/流程图，再按条目列出等待你拍板或操作的事项，并给出建议选项与风险。 | 严格只读，不改代码不启任务；总结字数尽量压在 100 词（英文口径）以内，但绝不为了凑短而省略待你决策的事项。若需跨多个历史会话找回上下文，用 `/recall`。 | [长时无人值守与断点接管](../how-to/12-overnight-and-handover.md) |
| `/ketchup-video` | 手动输入 `/ketchup-video` | 在 `/ketchup` 的基础上，把“发生了什么”渲染成一段带底部字幕的无声横屏幻灯片视频（最多 10 页，按新增字数控制停留秒数），把待你拍板的事项放在视频下方文字区。 | 仅允许在仓库外渲染视频文件，其余过程保持只读；每页幻灯片只讲一件事，禁止塞入文字列表或未真实截取的假界面截图。 | [长时无人值守与断点接管](../how-to/12-overnight-and-handover.md) |

### 运行时验证与形式化验证（5 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/create-verification-skill` | 手动输入 `/create-verification-skill`，或由 `/setup-pstack` 引导创建 | 先调研你的项目启动方式、用户交互界面（Web、CLI、TUI、API 等）和可捕获证据，再生成项目本地的 `/verify-<app>` Skill 与功能地图，并亲自跑通一遍才交付。 | 面向后续接手的 Agent 编写，禁止保留占位符，且清理环境时不得误删验证截图或日志；若仓库当前连构建启动都失败，需先修通或报错。 | [建立运行时验证 Skill](../how-to/07-build-runtime-verification.md) |
| `/maintain-verification-skill` | 手动输入 `/maintain-verification-skill` | 定期巡检已有的 `/verify-<app>` 技能和功能地图：并发核对源码实现、用单个会话实测每个功能点，只编辑验证技能目录自身，输出 `clean`、`changed` 或 `blocked` 结果。 | 绝不顺手修改业务产品代码；如果发现产品本身坏了，只记录为产品回归问题，禁止在文档里改写预期去迁就 Bug。 | [建立运行时验证 Skill](../how-to/07-build-runtime-verification.md) |
| `/create-formal-verification-skill` | 手动输入 `/create-formal-verification-skill`，或由 `/setup-pstack` 引导创建 | 针对测试难以覆盖的并发竞态、状态机或关键不变量，选用最低成本的形式化验证工具（如 TLA+ 模型检测或代码级校验器）建立验证模型并生成项目本地校验 Skill，同时故意制造破坏验证它确实能抓出 Bug。 | 不替你修改业务代码（除非你明确要求）；生成时必须记录所覆盖的源码文件与最后同步的 Git Commit，如果是 TLA+ 模型则规定通过 `/statechart` 解读结果。 | [形式化验证与状态图](../how-to/08-formal-verification-and-statecharts.md) |
| `/maintain-formal-verification-skill` | 手动输入 `/maintain-formal-verification-skill` | 当受保护的业务代码合并新提交或重构后，对照最后同步的 Commit 逐条审查变更，更新形式化模型或约束，重新运行并明确区分“验证模型过期（drift）”还是“代码真有 Bug”。 | 仅修改验证模型、测试夹具和验证 Skill 本身，不改产品代码，也不得为了跑通而削弱原有不变量属性。 | [形式化验证与状态图](../how-to/08-formal-verification-and-statecharts.md) |
| `/statechart` | 手动输入 `/statechart`，或由形式化验证 Skill 在跑 TLA+ / Lean 4 时调用 | 支持两种模式：用 TLC 检查 `TLA+` 模型并生成彩色 Mermaid 状态图（默认上限 500 状态、20 条箭头，超限仅画违例路径）；或直接编译 `Lean 4`（`v4.34.1`）定理文件生成引理依赖图 `lemmas.mmd`（上限 60 节点）、证明树 `proof.mmd`（上限 40 块）与审计报告 `report.md`。 | `--view` 严禁隐藏 `sorry`、失败步骤、自定义公理或未检原生代码，也不能篡改可信分级；Lean 模式退出码 `0` 表示闭证明，`1` 表示含审计问题，`2` 表示参数或可靠性校验失败。详细参数见 [专项速查与术语表](04-specialized-reference-and-glossary.md)。 | [形式化验证与状态图](../how-to/08-formal-verification-and-statecharts.md) |

### 经验沉淀与团队规范固化（4 个）

| Skill | 调用方式 | 核心作用（白话说明） | 适用边界与不适用场景 | 实战章节 |
| --- | --- | --- | --- | --- |
| `/correct` | 手动输入 `/correct` | 梳理近期提交、回滚记录和评审意见，归纳 Agent 反复犯错的同类问题（出现 2 次以上才算一类），按“架构消除 > 类型限制 > 报错即指明修法的 Lint/CI 检查 > 行为测试 > 规则文档”的优先级落地防错机制。 | 每条新加的拦截检查都要用历史真实错误证明它能拦截失败；纯靠写自然语言规则而不配检查手段是最后保底方案。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |
| `/no-prose` | 手动输入 `/no-prose`（`disable-model-invocation: true`） | 盘点作用域内面向代理的非结构化 Markdown（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、`.cursor/skills/**` 与架构文档），按 `principle-encode-lessons-in-structure` 先把可校验规则转为代码/类型/Lint/测试并删死文档，再对剩余文本按 `eval` 跑三臂盲测消融并淘汰未达门槛内容。 | 零剩余或仅剩简短运维与策略护栏时直接收尾，不做冗余消融；绝不凭猜测删除运行或安全护栏；重复失败模式须编码成检查而非补写散文。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |
| `/reflect` | 手动输入 `/reflect` | 通读当前完整会话记录，提取半年后依然成立的经验教训（如用户纠偏、隐藏命令习惯、遗漏的真机核验），分别路由到“接受/拒绝/待办检查项”清单，经你批准后修改对应 Skill。 | 严禁直接修改插件缓存目录（`plugins/cache/`）里的只读源码，只能复制到项目或个人 Skill 目录修改；也不会私自提交 PR。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |
| `/automate-me` | 手动输入 `/automate-me` | 扫描当前工作区的近期历史会话，结合结构化多选问答提炼你的个人协作偏好，通过宿主内置 `/create-skill` 与 `/unslop` 生成或更新专属的个人 `-mode` Skill。 | 只在当前工作区历史记录里挖掘，绝不跨项目读取私密聊天记录；适合沉淀跨任务通用的工作风格，如果是单一窄流程（如怎么写提交信息），直接用普通 Skill 即可。 | [团队规范与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md) |

## 2 个内置 Agent 速查表

`pstack` 在插件 `agents/` 目录中定义了两个专职子代理（`subagent: true`、`mainAgent: false`），用于被上层 Skill 调度执行具体任务：

| Agent | 调度方式与默认模型 | 职责与执行约束 | 边界与禁止事项 | 实战章节 |
| --- | --- | --- | --- | --- |
| `poteto-agent` | 由 `/poteto-mode` 在执行 Playbook 步骤时以 `subagent_type: "poteto-agent"` 派发；`model: inherit`（受 `/setup-pstack` 生成的按角色模型配置覆盖） | 承担 `/poteto-mode` 下的代码编写、排查与验证委派任务。开工前必须先完整读取 `poteto-mode/SKILL.md`（含内联 Principles 索引）和对应的宿主适配说明（如 Antigravity 下的 `docs/harness/antigravity.md`），并在应用某条原则时打开对应的 `principle-*` 叶子文件。 | 不能作为 `/poteto-mode` 本身的主控调度器（待办清单和子代理调度权归主会话）。默认每次新任务或修复轮次派发全新实例，只有本地未提交改动或运行中进程搬迁成本过高时才复用旧实例；仅当角色配置为 `auto` 或 `inherit-parent` 时，才改用 `generalPurpose` 且省略 `model`。 | [底层架构与按需路由](../explanation/02-architecture-and-safe-automation.md) |
| `comment-sicko` | 由 `/no-comments` 以 `subagent_type: "comment-sicko"` 派发；`model: inherit` | 专职清理冗余注释与排查绕过型代码的审查子代理，开场固定输出 `Yes... Ha ha ha... Yes!`。读取指定作用域或相对 `main` 的改动，删除叙事注释、分隔横幅、注释掉的废代码、长篇绕过辩解以及包庇错误逻辑的 lint/TypeScript 抑制注释；仅保留 5 类白名单注释（版权许可、经 `/why` 或源码追踪确认的外部依赖/协议限制、确有缺陷或纯风格的 `prettier-ignore`/lint 抑制、公开 API 文档注释、Issue/RFC 链接）。 | **只删注释和标记需要重构的问题符号（`MUST KILL`），绝不修改任何业务应用代码**。对于怀疑合理的 `IMPORTANT` 或 `do not remove` 注释，必须先查附近源码或调用 `/why` 核实，最终仅输出改动文件列表、删除数量、`MUST KILL` 清单和跳过项。 | [并行开发与代码审查](../how-to/09-parallel-work-and-code-review.md) |

## 易混能力对照与宿主命令边界

### 功能相近的 Skill 怎么选

| 容易混淆的组合 | 核心区别 | 选择建议 |
| --- | --- | --- |
| `/how` vs `/why` vs `/teach` | `/how` 讲代码现在怎么跑；`/why` 查历史提交和 PR 看当初为什么这么定；`/teach` 同时调用前两者，再按教学节奏拆图讲透。 | 只看结构用 `/how`，追溯前因后果用 `/why`，自己要彻底学懂并准备接手改动用 `/teach`。 |
| `/arena` vs `/swarm` | `/arena` 让多模型写同一题，最后互相评比并人工融合成一个最佳版本；`/swarm` 把大任务切分片或赛马，汇总出一份结果报告。 | 设计关键方案或接口定型用 `/arena`；批量检查多文件、跑多路测试或比对候选指标用 `/swarm`。 |
| `/interrogate` vs `/blast-radius` | `/interrogate` 找多模型攻破当前改动本身的逻辑漏洞；`/blast-radius` 顺着调用链和运行时依赖往下查它会不会把别处弄坏，并用脚本证明关键安全前提。 | 质疑 PR 实现靠不靠谱用 `/interrogate`；担心小改动波及隐藏上游或第三方库行为用 `/blast-radius`。 |
| `/recall` vs `/ketchup` vs `session-pickup` | `/recall` 跨最近多条会话与工单重建某主题的全局上下文；`/ketchup` 只总结当前对话自你上一条消息以来的进展和待拍板事项；`session-pickup` 是接管某一个特定分支或旧会话的 Playbook。 | 隔几天继续某项目用 `/recall`，长会话中途看总结和待办确认用 `/ketchup`，明确接手某个具体分支用 `/poteto-mode` 触发 `session-pickup`。 |
| `/figure-it-out` vs `autonomous-run` | `/figure-it-out` 适用于没有现成模板的大工程，核心是先为你设计出带审计轨迹的阶段方案；`autonomous-run` 是 `/poteto-mode` 内部 Playbook，负责照着已有终止条件无人值守推进单个任务。 | 任务形状未知、需要边做边沉淀可审计流程用 `/figure-it-out`；目标和验收命令已经明确、只想让它自己跑到绿灯用 `autonomous-run`。 |
| `/correct` vs `/no-prose` | `/correct` 从近期提交和审查里反复出现的代理错误出发，自下而上编码仓库防线；`/no-prose` 自上而下审计现有文档、规则和 Skill，先将可校验规则编码，再用三臂盲测消融删掉无效散文。 | 代理反复踩同一类业务坑用 `/correct`；感觉 `AGENTS.md`、规则或 Skill 越写越长且不确定哪些真有效用 `/no-prose`。 |

### 常见但并非 `pstack` 自带的斜杠命令

在插件文档或工作流步骤中偶尔会遇到以下命令，它们属于宿主环境或其他插件，不属于 `pstack` 的 36 个 Skill：

- `/add-plugin`、`/plugin`：宿主（Cursor 或 Claude Code）的插件安装与市场管理命令，用于安装 `pstack`。
- `/loop`、`/create-skill`：宿主内置功能（分别用于定时循环执行检查与创建 Skill 文件），其中 `/automate-me` 会调用 `/create-skill` 落盘。
- `/deslop`：属于 `cursor-team-kit` 插件的清理命令（同一插件还提供 `control-ui`、`control-cli` 工具），`/poteto-mode` 仅在提交前步骤里提示配合使用。
- `/orchestrate`：部分团队环境里可能安装了其它插件提供的同名命令，`pstack` 自身不包含该 Skill。
- `/verify-*`：不是预设全局命令，而是你在一个仓库里运行 `/create-verification-skill` 后自动生成的项目本地验证 Skill（例如针对具体应用的启动与交互脚本）。
- `/pstack:*`：Claude Code 平台中安装 `pstack` 插件后，所有命令自动挂载的命名空间前缀写法（例如 `/pstack:poteto-mode`）。

### Cursor 专属能力与 Antigravity 适配跳过行为

以下三项能力在官方插件说明中出现，但属于 Cursor 平台专属机制，不注册为 `pstack` 的通用 `skills/` 目录项。在 Antigravity 中按 `docs/harness/antigravity.md` 规则做等效映射或显式跳过（输出 `Skipped in Antigravity: <step>. <reason>.` 后继续后续步骤）：

| Cursor 专属能力 | 在 Cursor 中的作用 | Antigravity 等效方式或跳过行为 |
| --- | --- | --- |
| `in-cloud` 云端代理与 `environment: "cloud"` | 为每个并行子代理分配独立云端虚拟机和分支，避免争夺本地工作树、端口与构建产物。 | 映射为 `invoke_subagent` 的 `Workspace: "branch"`（隔离 Git worktree）或 `Workspace: "share"`；在不支持分支工作区的远程云端 VM 上使用 `Workspace: "inherit"` 并手动建 worktree；依赖 Cursor 云端控制台的步骤按跳过规则记录并继续。 |
| Cursor Projects 协调器 | 提供一个持久线程的协调代理（本身不写代码），统一管理多条云端并行子代理并汇聚历史会话上下文。 | 由当前主会话充当协调者，通过 `invoke_subagent`、`send_message` 或 `/swarm` 调度并行子代理；跨会话恢复用 `/recall` 或 `session-pickup` 替代。 |
| `benny` 自动化包（`automations/benny`）与 Cursor Automations | 基于 Cursor Automations 的休眠自动化包（不注册为斜杠 Skill），用于 Slack 问题单分诊、自动复现与草稿修复；同时提供 `update_state` Webhook 例程与 `SendToUser` 密钥请求卡。 | Antigravity 不内置 Cursor Automations、`update_state` 例程与 `secret-request` 卡片。遇到这类步骤时输出单行跳过声明（必要时留出 URL 或密钥占位符），本地定时监控则改用宿主定时调度能力。 |

## 下一步读什么

- 核对全部 22 个 Playbook 的触发语与阶段门禁：[Playbooks 全量速查表](01-playbooks-reference.md)。
- 按现象查找可直接复制的原则纠偏短句：[24 条工程原则速查表](03-principles-reference.md)。
- 查阅 TypeScript 16 条规则、`/statechart` 参数、`/make-bot-ui` 接线与跨宿主安装表：[专项速查、跨宿主安装与全书术语表](04-specialized-reference-and-glossary.md)。
