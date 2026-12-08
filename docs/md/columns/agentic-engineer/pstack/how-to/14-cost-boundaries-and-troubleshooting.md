---
title: "成本边界、升级与故障排查 FAQ"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/how-to/14-cost-boundaries-and-troubleshooting.html"
---

# 成本边界、升级与故障排查 FAQ

`pstack` 用子代理、独立验证和多模型面板换取确定性，代价是更高的 Token 消耗和等待时间。把每处单行修改都套进全套工作流，既浪费额度又拖慢节奏。

本文给出四项直接可落地的操作边界：何时不用 `/poteto-mode` 以及怎样退出、如何按预算和面板长度压低 Token 成本、如何用 `/poteto-help` 零消耗选型并对照 FAQ 排障，以及升级到 `v0.15.51` 时的规则迁移注意点。

## 何时不用 `/poteto-mode` 与退出准则

把 `/poteto-mode` 留给真正需要严格验证、多步拆解或改动后果难撤回的任务。以下场景直接用普通对话即可，不必启用模式：

- **一眼看穿的小改**：改错别字、单行配置调整、明确的一处重命名或简单格式化。
- **纯探索性问答**：随手问一个语法细节、概念解释或临时读几行文件，不涉及改代码或下工程结论。

如果你通过 Custom Mode（Mac 按 Option+Enter，Windows 按 Alt+Enter，或在技能菜单选 Use as Mode）开启了常驻 `/poteto-mode`，临时要做小改或换话题时有三种退出方式：

1. 直接在界面退出 Custom Mode，回到普通对话。
2. 留在同一会话但切换目标时，发送 `new task` 触发重新匹配，或直接写明“这一轮不需要按模式执行”。
3. 日常只需单次严谨执行时，改用普通回车发送 `/poteto-mode`，它只附着在当前消息，后续随对话自然淡出。

## 控制 Token 与模型成本

`pstack` 的额外 Token 主要花在子代理和多模型评审面板上。需要控成本时，按下面四个开关逐一收紧：

1. **降档预算或拆分主从模型**：重跑 `/setup-pstack`，将预算从默认的 `large`（`xhigh`）切到 `medium`（`high`）或 `small`（`medium`）。也可以让主对话保持强模型，把高频编码或批处理角色换成更轻快的模型。
2. **缩短评审面板列表**：`arena runners` 和 `interrogate reviewers` 的列表里每写一项就会多派一个子代理（包括 `auto` 或 `inherit-parent` 别名项）。把三人面板减为两人，成本立刻降三分之一。
3. **用 `auto` 或 `inherit-parent` 跟随主对话**：将非核心角色设为 `auto` 或 `inherit-parent`，子代理就会省略独立模型字段、直接复用父对话模型，避免在低配会话里意外拉起昂贵模型。
4. **把常规验证和 `/swarm` 交给快档模型**：将 `swarm workers` 角色设为更快的模型档位（在 Antigravity 下可将机械核查或批处理角色设为 `flash` 或 `flash_lite`），把强推理留给根因定位和架构决策。

```text
/setup-pstack 把默认预算调整为 medium，并将 interrogate reviewers 精简为两个模型，保留我已自定义的编码角色配置。
```

## 用 `/poteto-help` 零消耗选型与排障

拿不准该选哪个 Skill，或想知道某条流程怎么配时，先问 `/poteto-help`。它只回答问题、给出一条可直接复制的提示词并附文档链接，**不会启动实际任务**，避免在没想好前白烧一轮工作流 Token。

```text
/poteto-help 我只想审查同事的一个小 PR 并核验他的性能数字，应该用哪两个命令？请只给建议和提示词，先不要动手。
```

遇到运行跑偏或环境报错时，按以下 FAQ 直接处置：

| 看到的现象 | 原因 | 处置方式 |
| --- | --- | --- |
| 聊了几轮后 `/poteto-mode` 失效了 | 启动时按的是普通回车，只生效一轮 | 用 Option+Enter（Mac）或 Alt+Enter（Win）开 Custom Mode，或每项新任务显式带 `/poteto-mode`。 |
| 随口问的问题被当成上一任务的下一步 | 仍在同一清单上下文中 | 明确说 `new task`，或声明本轮不需要套用模式。 |
| 改完 `/setup-pstack` 模型配置没生效 | 规则文件仅对新会话加载 | 关闭当前窗口，新开一个会话再运行。 |
| Token 开销远高于预期 | 预算档位偏高或评审面板过长 | 重跑 `/setup-pstack` 选 `medium`/`small`，缩短面板列表，简单改法不用 `/poteto-mode`。 |
| Skill 没有自动触发 | 除 `/setup-pstack` 外默认均设 `disable-model-invocation: true` | 手动输入 `/<skill>`，或在 `/poteto-mode` 下由对应 Playbook 触发。 |
| 在 Claude Code 中输入 `/poteto-mode` 找不到命令 | Claude Code 为插件命令统一加了命名空间前缀 | 改用 `/pstack:poteto-mode`、`/pstack:setup-pstack` 等带 `pstack:` 前缀的写法。 |
| 在 Antigravity 中模型规则没被读取 | Antigravity 不读 `.mdc`，且缺少 `trigger: always_on` 会被静默忽略 | 确认文件在 `~/.gemini/config/rules/pstack-models.md` 且 YAML 头包含 `trigger: always_on`。 |
| 并行子代理互相覆盖了改动 | 多个写入代理共用同一个工作区 | 要求每个代理使用独立 Git worktree，或交由隔离分支/云端工作区运行。 |
| 遇到 worktree 锁文件或目录冲突报错 | 上次异常中断遗留了过期锁或陈旧 worktree | 先跑 `git worktree list` 核对无活跃进程，再按 `worktree-cleanup` 清理并执行 `git worktree prune`。 |
| 过夜任务忙活很久却没有交付物 | `/loop` 只给了时长，没有可判定真假的完成条件 | 改为可执行命令判定的验收断言（如测试全绿且旧调用清零）。 |
| 回复只拿“构建通过”宣称修好 | 违背 `prove-it-works` 原则 | 直接回复：“按 prove-it-works 原则，贴出真实命令、流程或数据回读输出。” |
| 子代理超时或触发配额耗尽 | 单次切片过大或高档位模型额度触顶 | 拆小 `/swarm` 切片，重跑 `/setup-pstack` 降档，或检查当前会话剩余额度后重启单步任务。 |

## 升级与迁移注意点

升级插件后，按下面四步确认环境与规则文件同步到最新规范：

1. **核对当前版本**：查看插件目录下的 `plugin.json`（Antigravity 为 `.antigravity-plugin/plugin.json`），确认已更新到 `v0.15.51`。Claude Code 中第三方市场默认关闭自动更新，可在 `/plugin` 的市场页开启或手动更新。
2. **重跑 `/setup-pstack` 完成旧规则迁移**：旧配置中的 `# budget: unlimited` 会在重跑时自动迁为 `large`（当前所有角色均以 `xhigh` 为上限）；早于 `# defaults: 3` 的旧默认项与已退役角色行也会被自动清理，同时保留你手工改动过的角色选择。
3. **核对各宿主规则路径**：Cursor 写入 `~/.cursor/rules/pstack-models.mdc`（含 `alwaysApply: true`），Claude Code 写入 `~/.claude/rules/pstack-models.md`，Antigravity 写入 `~/.gemini/config/rules/pstack-models.md`（含 `trigger: always_on` 且只用 `inherit`/`pro`/`flash`/`flash_lite` 四档枚举，不写 Cursor slug）。
4. **新开会话验证生效**：规则重写完成后新开会话，先发一条 `/poteto-help` 检查模型配置状态再启动正式任务。

## 下一步读什么

- 回到提示词构建与运行中纠偏技巧：[写好第一条指令与中途纠偏](./01-frame-prompts-and-steer.md)
- 深入了解按需路由、模型分档与跨宿主适配原理：[核心架构、跨平台适配与安全自动化](../explanation/02-architecture-and-safe-automation.md)
- 对比 `/grill-me`、Superpowers、gstack 等主流 AI 工程工作流的边界与混搭方式：[pstack 与主流 AI 工程工作流对比](../explanation/03-comparing-ai-engineering-workflows.md)
- 查阅术语表与专项参考清单：[专项参考与术语表](../reference/04-specialized-reference-and-glossary.md)
