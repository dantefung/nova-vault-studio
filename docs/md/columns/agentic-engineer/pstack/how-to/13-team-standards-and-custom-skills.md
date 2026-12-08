---
title: "团队规范固化与自定义 Skill"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/how-to/13-team-standards-and-custom-skills.html"
---

# 团队规范固化与自定义 Skill

口头纠正 AI 只能管住当前对话，新开会话后还是会重复踩坑。新启动的 Agent 只看眼前打开的文件，会照着附近最像的代码抄，所以长篇提示词规则往往失效。

本文说明怎样用 `/correct` 把重复错误拦在代码结构里，用 `/no-prose` 自上而下审计并裁减面向代理的文档膨胀，用 `/reflect` 把对话教训沉淀到现有 Skill，用 `/automate-me`、`authoring-a-skill` 与 `eval` 制作并盲测自定义 Skill，以及用 `/technical-writing`、`/unslop` 和 `/bro` 保持文档清晰。如需搭建通过 Webhook 和 Tailscale 唤醒机器人的网页控制面板（`/make-bot-ui`），请查阅[专项参考与术语表](../reference/04-specialized-reference-and-glossary.md)。

## 用 `/correct` 把反复踩的坑锁进仓库结构

某类错误在仓库出现两次，就用 `/correct` 改造仓库。它会翻查近期提交、回滚记录、PR 审查意见和变通注释归类问题，再按防错力度从高到低选最合适的拦截层级：

1. **架构隔离**：状态只留单一归属、任务只留一条入口，隐藏内部模块让错误导入失效，合并手工同步清单，删掉旧写法和死代码。
2. **类型与静态检查**：用类型限制让非法状态无法编译；若仍能编过，就加 Lint 或 CI 校验，报错直接指明该改用哪个文件或函数。历史遗留多时先只拦新增增量。
3. **行为测试**：修正或删掉“行为坏了仍能通过”的无效测试。
4. **文档与规则表**：只把需人工判断的约定写进规则文件，并维护“规则与强制检查”对照表；错误不可能再发生时就删掉该规则。

```text
/correct 最近几次 PR 总有人绕过订单状态机直接改数据库字段，导致回调漏发。排查历史提交和审查记录里的重复错误，优先用模块边界和 Lint 拦住，并证明新检查能拦下过去错例。
```

**发送后你会看到什么**：

1. Agent 按错误类别给出证据、选定层级及放弃更高层级的原因，逐类提交修复，并证明本地与 CI 用同一条命令都能拦住历史错例。
2. 确需豁免的调用处，只能在报错行标注原因、过期日期和审批人。

## 用 `/no-prose` 审计并裁减面向代理的文档膨胀

`/correct` 和 `/no-prose` 分别从两端分工：`/correct` 从反复出现的代理错误出发自下而上编码仓库防线，而 `/no-prose`（默认设 `disable-model-invocation: true`）自上而下审计作用域内面向代理的非结构化 Markdown（`AGENTS.md`、`CLAUDE.md`、`.cursor/rules/**`、`.cursor/skills/**` 与架构文档），按四步裁掉无效说明：

1. **逐条盘点分类**：多文件审计先记录各自和总字节数，按单条声明分类为「复述代码或类型」「可机械化校验」「不可约简的判断规则」。
2. **先编码强制执行，再删废话**：联动 `principle-encode-lessons-in-structure`，删除已被代码、类型或 Lint 覆盖的说明；把可校验规则落为类型、指明替代用法的 Lint 或测试，确认能抓到真实违规后再删掉原文本（绝不与检查并存，也不凭猜测删除运行期或安全护栏）；精简常驻根文件。若零剩余或仅剩简短的不可编码运维与策略护栏，直接收尾而不做冗余消融。
3. **三臂盲测消融**：仍有散文需要论证留存价值时，按 `eval` 清单选 1 到 2 个带客观评分标准和探针测试的真实任务，事前登记裁剪门槛，在干净提交上各跑 3 组独立对照（A 完整指令与 Skill、B 仅领域指令、C 仅最小根指令且零 Skill 与额外文档），核对原始日志里真实打开过的文件与串题泄漏，只对脱敏 diff 和产物跑探针测试与跨厂商盲评。
4. **按门槛裁减并编码失败模式**：汇总 A/B/C 中位数、离散度、探针通过率与字节变化，删除未达门槛的文本，并把跨重复实验反复出现的失败模式落为测试、类型或 Lint，而非补写散文。

```text
/no-prose 审计本仓库根目录 AGENTS.md 与 .cursor/rules/，把可检查的约定转成 Lint 或测试并删除重复文档，对剩余文本跑三臂盲测消融。
```

## 用 `/reflect` 把单次对话教训沉淀到已有 Skill

`/correct` 改业务仓库，`/reflect` 改 Skill。会话结束前运行 `/reflect`，它会通读当前会话记录，找出你纠正过的做法、Agent 摸索出的命令怪癖、本可自动读取却由你口述的背景、漏跑的真实检查，以及该触发却漏掉的 Skill。

它只保留半年后仍成立、能改变未来行为、且归属本次用过的 Skill 的经验，剔除具体提交号、版本号和适合交给 Lint 的检查。若某 Skill 本该触发却没命中，它会调整其 `description`。

```text
/reflect 回顾这次会话里我纠正过的测试命令和漏跑的检查，整理成对应 Skill 的长期修改建议。
```

**发送后你会看到什么**：

1. Agent 先列出**拟采纳**、**已剔除**和**待自动化**三份清单，等你确认后再改文件。
2. 它不会直接改只读插件缓存目录，而是复制到 `.cursor/skills/<skill>/` 或 `~/.cursor/skills/<skill>/`（Antigravity 下对应 `.agents/skills/` 或 `~/.gemini/config/skills/`）再改副本，且不自动推送或提 PR。

## 制作个人工作流 Skill 并做盲测（`eval`）

### 生成个人习惯 Skill 与日常编写

想让 Agent 稳定遵循你的回复风格、验证门槛和提 PR 习惯，运行 `/automate-me`。它会先检查是否已有个人 `-mode` Skill（有则只挖掘上次编辑后的新记录），再用并行子代理按时间片扫描本工作区对话，保留多片共同出现的习惯，并用多选题补齐偏好。接着调用 `/create-skill` 生成 `<handle>-mode` Skill（默认设 `disable-model-invocation: true`），用 `/unslop` 精简后通过独立 worktree 提 PR。

```text
/automate-me 扫描我在这个工作区最近三周的对话，把我在代码验证、PR 粒度和中文回复风格上的固定习惯整理成个人 mode Skill，先给我看草稿再开 PR。
```

编写或修改单一任务型 Skill 时，直接通过 `/poteto-mode` 触发 `authoring-a-skill` 清单：校验 `name`、`description` 与引用路径，删掉不改变决策的废话，用路径引用其他 Skill 而不抄录正文，结构性 Skill 补测例后按 `opening-a-pr` 提交。

```text
/poteto-mode 为“发布前检查数据库迁移向后兼容性”编写一个新的项目 Skill，按 authoring-a-skill 规范校验触发条件、引用路径与示例，完成后提交到独立 worktree。
```

### 用 `eval` 做盲测验证

改完 Skill 后直接问模型“新版好不好”会失真，因为模型会顺着规则名字迎合回答。让 `/poteto-mode` 执行按改动规模裁定力度的 `eval` 清单（机械式修复跳过完整盲测，只启用能改变合入决策的控制项）：

1. **事前登记与对照设计**：开跑前冻结变体、任务、校验项、排除规则与晋级门槛；同一 `(task, model)` 配对未修改对照组，存在误触发或膨胀风险时补负对照任务，多部分改动加最小子集或留一消融；先定义确定性行为检查，仅为主观维度保留 3 到 6 条保密评分准则。
2. **彻底去标识与基线试跑**：准备隔离目录与贴近真实用户的提示词（严禁出现 `eval`、`test`、`judge`、`experiment`、`rubric`、`score`、`compare`、`benchmark`、`candidate`、`arena`，也不准要求自报 Skill）；扩量前先单次试跑基线以排除天花板或地板效应。
3. **重复并行与防偏置盲评**：按 `/arena` 并行多模型，随机波动可能翻转结论时跑 `k >= 2` 次重复（报告离散度或 `pass^k`，噪声内差异标为无定论）；先跑确定性检查（能定结论就跳过裁判），否则派跨厂商盲评裁判，两两对比交换 A/B 顺序跑两轮（翻转记平局）并核查冗长偏置（verbosity bias）。
4. **审计日志与人工对照**：读当前工作区 `agent-transcripts/`（严禁跨 `~/.cursor/projects/*/` 扫描）确认变体真实打开且对照组零串题；出现退出或未按规程执行时先报告全量意向性分析（intention-to-treat）；涉及人类阅读文本或判断质量时输出盲化基线/变体对照，人工通读后决定晋级、精简或否决。

## 用 `/technical-writing`、`/unslop` 和 `/bro` 保持文档清晰

- **`/technical-writing`**：按四层规范审校文档与 RFC。先选定唯一一种 Diátaxis 模式（教程、操作指南、参考或原理解析，不混写），用“你”与主动语态写步骤（禁用“简单”“轻松”“快速”），前置条件写在动作前，每句只写一个指令并消除模糊代词；它会自动衔接 `/unslop`。
- **`/unslop`**：清理 AI 套话、空洞修饰词、破折号、装饰性 emoji 和抽象黑话，把虚词换成具体机制或数字。
- **`/bro`**：Agent 上条回复堆满术语时，发送 `/bro` 让它立刻用直白的话重述一遍。

```text
/technical-writing 审校 docs/release.md，拆掉混合模式里的背景闲话，改写成直接命令并核对真实路径。
```

```text
/unslop 清理这篇故障复盘草稿里的套话、破折号和抽象比喻，只保留具体事实和数字。
```

```text
/bro
```

## 下一步读什么

- 理解按需路由、跨宿主适配与代码库记忆背后的设计逻辑：[核心架构、跨平台适配与安全自动化](../explanation/02-architecture-and-safe-automation.md)
- 掌握成本边界、何时退出 `/poteto-mode` 以及常见故障排查：[成本边界、升级与故障排查 FAQ](./14-cost-boundaries-and-troubleshooting.md)
- 查阅 `/make-bot-ui` Tailscale 接线参考、TypeScript 16 条规则与术语表：[专项参考与术语表](../reference/04-specialized-reference-and-glossary.md)
