---
title: "核心架构、跨平台适配与安全自动化"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/explanation/02-architecture-and-safe-automation.html"
---

# 核心架构、跨平台适配与安全自动化

理解 `pstack` 的底层设计，只需要抓住三条主线：路由器如何保护有限的上下文窗口、模型与宿主适配层如何在不同工具间保持一致行为，以及为什么工程经验必须放进代码库才能支撑安全的无人值守自动化。

## `/poteto-mode` 轻量路由器与子代理隔离

本地 `pstack` v0.15.51 包含 60 个技能目录（36 个功能型 Skill 与 24 条 `principle-*` 判断原则）、22 份 Playbook 工作清单和 2 个内置 Agent。如果开局把上百份文档全部塞进对话，模型既会被无关细则分散注意力，又会挤占源码与报错日志的空间，导致早期细节被提前压缩丢失。这正是 `guard-the-context-window` 原则要防住的退化。

因此，`/poteto-mode` 被设计成一个仅百余行的轻量路由器：

- **默认不自动注入**：除 `/setup-pstack` 外，多数技能在头部声明了 `disable-model-invocation: true`，装完插件不会往日常对话里塞规则，只在你显式调用或 Playbook 走到对应节点时按需读取。
- **单轮附着与常驻模式分离**：按回车发送 `/poteto-mode` 只对当前消息生效，随对话推进逐渐淡出；用 Custom Mode（Mac 按 Option+Enter，Windows 按 Alt+Enter，或在技能入口选 Use as Mode）启动才会持续留在每轮上下文中，切换任务时说一句 `new task` 即可重选清单。
- **四层职责边界清晰**：路由器只带 24 条原则的一句话触发索引，只有踩到对应节点（例如同一假设连改两次仍失败时读取 `attack-the-premise`）才加载原文，回复中也只引用本次实际读过的原则。

| 组件类型 | 数量与位置 | 核心职责 | 何时进入上下文 |
| --- | --- | --- | --- |
| Playbook（工作清单） | 22 份，`poteto-mode/playbooks/` | 规定执行顺序与验收门槛 | 匹配任务后只读 1 份，写入待办 |
| Principle（判断原则） | 24 条，`principle-*` 目录 | 约束工程取舍与验证标准 | 路由器只带索引，命中才读全文 |
| Skill（可复用工具） | 36 个独立技能目录 | 封装查因、设计、审查等动作 | 显式调用或清单步骤触发时加载 |
| `poteto-agent` | 内置子代理，`agents/` | 在隔离线程处理耗时大负载任务 | 主对话派发调查、改写或审查时启动 |

主线程与 `poteto-agent` 构成双层隔离。普通通用子代理看不到斜杠命令加载的规范，容易偏离工程要求；`poteto-agent` 启动时首行即接收读取 `worker.md` 的指令，完整读取 `poteto-mode` 的 `SKILL.md` 与宿主适配文档，并按需查阅叶节点原则。面对长日志、多文件扫描或并行评审，主线程只传递文件路径指针，由子代理消化后只带回精简结论与验证结果；默认每次新任务起新子代理，仅在需保留未提交改动、独立工作区或运行进程时才复用。

## 角色化模型路由与多宿主平台适配

把所有步骤交给最高推理档位会让批量检查变慢变贵，全用轻量模型又会在复杂排障上失手。`/setup-pstack` 将职责拆为 9 个角色（配置标记 `# defaults: 3`），分三组映射：5 个核心研发与判断角色（`feature, refactoring`、`bug-fix`、`perf-issue`、`hillclimb`、`judgment and prose`）、3 个多模型评审与跨厂裁判角色（`arena runners`、`interrogate reviewers`、`arena cross-judge pool`），以及 1 个机械执行与验证角色（`swarm workers`）。

预算分 `large`（`xhigh`）、`medium`（`high`）与 `small`（`medium`）三档，均以 `xhigh` 为上限并沿 `xhigh > high > medium > low` 阶梯平移。跨厂裁判池按列表顺序挑选与父对话不同厂商的模型（同一厂商不互相裁判）；设为 `inherit-parent` 或 `auto` 的角色跟随父对话模型且不担任裁判。

`pstack` 技能原文按 Cursor 接口编写，跨宿主运行时通过适配层（Harness）翻译工具名、模型字段与专属功能：

| 适配维度 | Cursor（原生基准） | Claude Code | Antigravity |
| --- | --- | --- | --- |
| 命令格式 | 无前缀，如 `/poteto-mode` | 带 `pstack:` 前缀，如 `/pstack:poteto-mode` | 无前缀，直接用 `/poteto-mode` |
| 模型规则文件 | `~/.cursor/rules/pstack-models.mdc` | `~/.claude/rules/pstack-models.md` | `~/.gemini/config/rules/pstack-models.md`（须含 `trigger: always_on`） |
| 模型指定方式 | 精确 slug 或 `inherit-parent`/`auto` | 按 Claude Code 适配映射 | 四档枚举 `inherit`、`pro`、`flash`、`flash_lite`（禁传 Cursor slug） |
| 子代理与隔离 | `Task`、`poteto-agent`、`environment: "cloud"` | 按 Claude Code 适配映射 | `invoke_subagent`、`self`/`research`/`poteto-agent`、`Workspace: "branch"` 或 `"share"` |
| 专属功能处理 | 原生支持 `/loop`、Bugbot、Automations | 遇专属步骤输出一行跳过说明后继续 | Automations 或无检查的 Bugbot 写 `Skipped in Antigravity:` 并继续；PR 改用 `gh` |

这种显式降级策略保证一套工程流程能在三大宿主稳定复用：有原生等价能力的直接映射（如 Antigravity 用 `gh pr create` 替代内置 PR 工具、用独立角色提示词运行多代理审查），纯平台专属步骤则透明跳过而不中断主流程。

## 代码库作为持久记忆与安全自动化的四个阶段

聊天窗口是易失的。新开会话、上下文压缩或并行派生子代理后，口头叮嘱就会消失；新 Agent 只会照着打开的附近代码照抄。按 `encode-lessons-in-structure` 原则，需要长期生效的经验必须沉淀进仓库的五类持久载体：架构与静态检查、项目本地验证 Skill、修订后的规则与工作流、按 `build-the-lever` 原则封装的可复用控制脚本，以及可审计的 `decisions.tsv` 决策轨迹。

在仓库具备自检能力之前直接开过夜循环，只会成倍放大返工。迈向安全的无人值守自动化必须依次跨过四个阶段：

1. **直接验证**：先按真实路径亲手或盯着 Agent 跑通一次，摸清真实输出和异常信号，绝不用“编译通过”或纯 Mock 代替。
2. **可复现工作流**：把人类用来判断对错的信号封装成 Agent 可调用的验证 Skill 或控制 CLI（`build-the-lever`），让每步都能自证通过。
3. **代码库成为共享记忆**：把重复踩坑锁进类型、Lint 与模块边界，清理会误导子代理的旧写法，使跨会话交接不依赖聊天历史。具体操作见[团队规范固化与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md)。
4. **安全无人值守自动化**：在前三阶段站稳后，才启用带可判定完成条件的过夜循环与批量队列，并按 `make-operations-idempotent` 要求让脚本与状态写入具备幂等性（先读现态补差值、原子替换关键文件、自动清理陈旧锁），确保崩溃重跑也能收敛到正确状态。具体执行步骤见[无人值守长程运行、暂停与跨会话交接](../how-to/12-overnight-and-handover.md)。

## 下一步读什么

- 回顾为何验证必须先于并行扩展：[为什么验证必须先于并行扩展](./01-why-verification-precedes-scale.md)
- 查看无人值守运行、暂停与审计的具体提示词：[无人值守长程运行、暂停与跨会话交接](../how-to/12-overnight-and-handover.md)
- 学习如何把反复踩坑固化进仓库与自定义 Skill：[团队规范固化与自定义 Skill](../how-to/13-team-standards-and-custom-skills.md)
- 了解何时不用 `/poteto-mode`、成本控制与排障方案：[成本边界、升级与故障排查 FAQ](../how-to/14-cost-boundaries-and-troubleshooting.md)
- 横向对比 `/grill-me`、Superpowers、gstack 等主流工程工作流并做选型混搭：[pstack 与主流 AI 工程工作流对比](./03-comparing-ai-engineering-workflows.md)
