---
title: "为什么多开 AI 往往只产出更多垃圾：拆解 pstack 的底层架构"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/articles/01-architecture.html"
---

# 为什么多开 AI 往往只产出更多垃圾：拆解 pstack 的底层架构

把 20 个没校准的 AI 代理同时放进代码库，你得到的不是 20 倍效率，而是 20 倍未验证的垃圾代码。

这是 Grok @Bot 架构维护者、React 核心团队成员、曾在 Meta、Netflix 和 Cursor 任职的 poteto 开源 `pstack` 时最核心的判断。在团队日均合入上百个 PR、她个人月均交付 2,000 个 PR 的节奏下，她靠这套工程纪律守住了代码质量。在她看来，吞吐量本身不是目标，先用工程纪律把单个代理做深（go deep first），并行才有意义。

这篇文章拆解 `pstack` 的底层架构，看它如何通过单一入口、上下文隔离和分角色模型预算，把多模型代理变成可控的工程系统。

## 单一入口 `/poteto-mode` 与 22 个 Playbook 路由

多数人用 AI 写代码时，习惯自己充当调度器，在提示词里手工指定“先看架构，再写代码，最后写测试”。人肉编排很累，还极易漏掉关键校验步骤。

`pstack` 把调度权收拢到一个入口：`/poteto-mode`。

你只需要在对话开头输入 `/poteto-mode` 和你的目标，它会先读取内联原则索引，再把任务匹配到内置的 22 个 Playbook 之一，并将该 Playbook 的步骤原样抄进待办清单，按顺序执行。

这 22 个 Playbook 覆盖了日常工程的绝大多数场景：

- **定位与调研**：`Investigation`（只读问答）、`Runtime forensics`（运行时症状取证）、`Trace forensics`（性能火焰图与堆快照分析）。
- **开发与修复**：`Feature`（新特性）、`Bug fix`（缺陷修复）、`Refactoring`（结构重构）、`Perf issue`（性能瓶颈）、`Hillclimb`（指标持续爬坡）。
- **设计选型**：`Prototype`（低成本原型验证）、`Visual parity`（像素级 UI 对齐）。
- **交付与无人值守**：`Opening a PR`、`Babysit`（盯 PR 直到可合并）、`Shipping`（独立验收与合入）、`Autonomous run`、`Autopilot-full`、`Autopilot-stack`。

如果遇到跨模块重构或 22 个 Playbook 都装不下的大任务，`/poteto-mode` 会自动路由给 `/figure-it-out`，由它现场设计一份可审计的执行阶段和决策日志。

## 主对话与 `poteto-agent` 的上下文隔离

单个代理容易越写越乱，常见原因是上下文被大量无关文件内容和失败尝试填满。

`pstack` 严格执行 `Guard the Context Window` 原则，把主对话和执行子代理拆开：

- **主对话**：收到 `/poteto-mode` 的对话窗口是唯一的总控台，负责维护 Playbook 进度、待办清单和所有子代理的派发与验收，主线程里只保留结论，不堆原始大文件内容或冗长日志。
- **执行子代理（`poteto-agent`）**：在 Playbook 步骤中派发编码或调研任务时，`pstack` 禁止使用通用的 `generalPurpose` 子代理，必须使用专门封装的 `poteto-agent`。

`poteto-agent` 在启动时有两条硬约束：

1. 派发提示词的第一行必须写明 `Read <path>/worker.md before anything else.`，确保它接管操作者的工作契约。
2. 动手前必须完整读取 `skills/poteto-mode/SKILL.md` 及其内联原则索引，遇到具体原则再按需打开对应的叶节点文件。

此外，`pstack` 默认采用“每次任务或重试都启新子代理（fresh subagent）”的策略。只有当工作依赖昂贵的本地状态（如未提交修改或正在运行的进程）时才复用旧代理，避免前一次失败的思路污染下一次排查。

## `/setup-pstack` 分角色模型预算

不同工程步骤对推理深度的需求完全不同，全部烧最贵的高阶推理模型既慢又贵。

运行 `/setup-pstack` 后，它会检测当前环境可用的模型，并生成一份全局常驻规则文件（Cursor 中为 `~/.cursor/rules/pstack-models.mdc`）。你可以在其中选择三档推理预算：`large (xhigh)`、`medium (high)` 或 `small (medium)`，且所有角色都不会超过 `xhigh`。

`pstack` 将模型按角色拆分配置：

- **编码、排障与架构判断**：`feature, refactoring`、`bug-fix`、`perf-issue`、`hillclimb` 和 `judgment and prose` 默认走高阶推理模型，保证设计与边界判断的准确性。
- **机械批量任务与验证**：`swarm workers` 默认使用高性价比的快速档位，适合多切片扫描或按固定脚本执行验收。
- **多模型评审席位**：`arena runners` 和 `interrogate reviewers` 默认配置跨厂商组合（如 `claude-fable-5-2-high`、`claude-opus-5-5-high-fast`、`gemini-4-neon-xhigh`），用模型多样性减少单一模型的盲区。

## 反差对比：手写步骤 vs 目标加可判定验收标准

理解了路由和隔离，日常给 AI 写提示词的方式会彻底改变。下面是一组真实场景的对比。

**反面做法：在提示词里手写步骤并预设原因**

```text
请先用 /architect 设计一下 CSV 导出模块，我觉得可能是内存溢出或者分页游标没重置。
然后你去改代码，改完用 /interrogate 审查一下，再写几个单元测试跑通告诉我结果。
```

这种写法有三个问题：手写技能顺序容易打乱 Playbook 原本的校验流程；提前给出“可能是内存溢出”的猜测，会把代理的排查范围锁死在错误方向上；“写几个单元测试跑通”无法证明导出功能真的修好了。

**正面做法：只给目标、可判定对错的标准与证据要求**

```text
/poteto-mode 昨天的发布后，CSV 导出会丢掉最后一行。已知失败任务 id 是 4812。
先复现，再修复。完成标准是 60k 行的测试夹具能导出全部行。
把修复前后的导出行数打印给我看。
```

这段提示词不到 70 字，却包含了 `pstack` 需要的全部信息：目标（修好丢行）、已知线索（job 4812）、真实约束（先复现）、可判定的完成标准（60k 行全导出）以及要交付的运行时证据（前后行数对比）。

遇到需求本身模糊或上下文杂乱的情况，不要先塞入自己的根因猜测。先用 `/in-your-own-words` 让代理把问题复述一遍，确认它没有抓错重点再动手；如果是跨会话的连续任务，先用 `/recall` 拉回历史上下文，避免每次重头解释。

把“怎么做”交给 Playbook，把“做成什么样才算完”留在自己手里，这是单代理稳定输出的前提。

下一篇，我们看 `pstack` 如何在 Feature 开发和 Bug fix 排障中，把“写代码”和“证明能跑”彻底拆开。
