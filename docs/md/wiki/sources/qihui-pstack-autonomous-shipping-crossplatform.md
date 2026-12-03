---
title: "奇惠：pstack 工程化收官——无人值守、安全合入与跨平台适配"
date: "2026-12-02"
source: "X/Twitter"
author: "@qiwihuix"
url: "https://x.com/qiwihuix/status/2127941650068676865"
coverImage: "../images/qihui-pstack-autonomous-shipping-crossplatform/001.jpg"
---

# 奇惠：pstack 工程化收官——无人值守、安全合入与跨平台适配

> pstack 长文，讲无人值守循环、安全合入与跨平台适配三大块。**Autonomous run**：前提是已手工跑通一次、有真实排障信号、每阶段可叫停、常见错误已用 /correct 固化；过夜契约用可判定的退出谓词（如「旧调用方归零」）替代「跑几小时」；靠事件/心跳唤醒 + 最小迭代（推进则提交、没推进则回滚、不偷偷放宽标准）、不可逆红线（强推/部署/删数据/对外发消息必须暂停）+ 晨间跨模型审计 decisions.tsv。**Shipping**：四道防线——非作者云端验证代理用 control-ui/cli 模拟真实用户给 PASS/PASS+NOTES/FAIL verdict（CI 绿灯不算）、自底向上连续区间遇第一个非 PASS 即设 ceiling、`git patch-id` 比对防链式 rebase 漂移（只改测试/文档且构建产物一致时旧 verdict 仍有效）、逐个合入并读回确认真的进了 trunk。**跨平台适配**：通过 docs/harness/{antigravity,claude-code}.md 轻量文档适配器做工具映射（Task→invoke_subagent 等），零侵入迁移。收官建议顺序：先证据与自证（Prove It Works、/correct 固化），再开循环与多代理。

<!-- more -->

很多团队尝试过让 AI 代理通宵跑循环，结果早上醒来发现仓库里多了几十个半成品提交，甚至把主分支搞坏了。

`pstack` 的判断很明确：无人值守的前提不是“代理能循环”，而是“有可机器校验的退出条件、不可逆操作红线，以及独立于作者的验收机制”。这篇文章拆解 `pstack` 的长程运行（`Autonomous run`）、安全合入（`Shipping`）以及跨平台适配器设计。

## `Autonomous run`：用退出谓词替代“跑几个小时”

在把任务交给无人循环之前，`pstack` 要求先满足四个前置条件：你已经手工或旁观跑通了一次任务、代理手头有你用来排障的真实信号工具、每个阶段都能在未达标时叫停、且历史常见错误已经通过 `/correct` 固化成了检查。

满足前提后，一次标准的过夜契约只需要几句话：

```plaintext
/poteto-mode 我去睡了。在基于 <base> 的新 worktree 里把所有调用方迁移到新解析器。
完成标准是旧调用方归零、所有解析器夹具通过、旧 API 已删除。
保留决策日志，提交前不用问我。
/loop 直到完成。如果几小时后确实卡死，停下来写明原因。
```

这套机制靠三个核心设计保证不失控：

- 可判定的退出谓词（Predicate）：退出条件必须能由机器明确判定真假（例如“旧调用方归零”）。“工作 4 小时”不是退出条件，它只会制造 4 小时没有验收标准的无效动作。
- 事件或心跳唤醒 + 最小迭代：结合 Cursor 内置的 `/loop` 监听 CI、合并事件或定时心跳。每一轮只做证据支持的最小改动并立刻验证谓词，推进了就提交，没推进就回滚，绝不保留“也许有用”的试探代码；遇到平台期就换思路，绝不偷偷放宽退出标准来宣布胜利。
- 不可逆红线与晨间审计：遇到强推共享分支、线上部署、删数据或对外发消息必须暂停；可逆操作和中途顺手修掉的支撑性问题（另开独立 PR）直接推进不打断人类。每轮结果通过 `/show-me-your-work` 写入 `decisions.tsv`（记录时间、阶段、决策、原因、证据指针与结果）。早上回来时，先由跨模型家族的评审读取日志并生成一份 `Attention` 重点清单，你只需要审计关键决策，不用翻整晚的原始对话。

## `Shipping`：非作者验收与 `git patch-id` 防漂移

代码写完只是半程，把一串相互依赖的 PR 栈安全合入主干才是真正的考验。`Shipping` Playbook 用四道防线管住合入过程：

1. 独立非作者 Verdict：每个 PR 必须由没有参与编写该代码的云端验证代理，使用 `control-ui` 或 `control-cli` 模拟真实用户跑一遍，并贴出 `PASS`、`PASS+NOTES` 或 `FAIL` 结论。CI 绿灯和机器人的 approve 都不能算 verdict，因为作者写的测试往往只覆盖了它以为自己写对的部分。
2. 自底向上与连续区间：从栈底最低的未合并 PR 开始往上检查，遇到第一个没有拿到 `PASS` 或 `PASS+NOTES` 的 PR 就停下，设为上限（ceiling）。上方的 PR 哪怕已经通过验证也必须等待，因为它们依赖下方的代码。
3. `git patch-id` 防链式 rebase 漂移：栈底 PR 合入后，上方 PR 需要 rebase，这会改变它们的 commit SHA。合入前，代理会用 `git patch-id` 比对旧 verdict 对应的补丁与当前 HEAD 的补丁是否一致。如果只改了测试、文档或 lint 配置，且构建产物与旧 SHA 一致（排除时间戳等已知噪声），旧 verdict 依然有效；如果是 dev server 这类没有静态构建产物的链路，或者业务代码有变动，就必须重跑验证。
4. 逐个合入并读回确认：合并底层 PR 后，必须主动读回 PR 状态确认它真的已经合入 `trunk`（防止 merge queue 只是入了队，或者 PR 错误合进了父分支），然后再将下一个 PR 的 base 改为 `trunk` 并 `--force-with-lease` 推送。合入期间严禁手动折腾分支栈。

## 跨平台适配：零侵入迁移到 Antigravity 与 Claude Code

`pstack` 最初是为 Cursor 生态编写的，技能文件里直接写着 `Task`、`AskQuestion`、`~/.cursor/rules/pstack-models.mdc` 和 `environment: "cloud"`。但它并没有把这些逻辑写死在代码里，而是通过一层轻量的文档适配器（`docs/harness/antigravity.md` 和 `docs/harness/claude-code.md`）实现跨平台运行。

适配器只做三件事：

- 工具与字段映射：在 Antigravity 中，`Task` 映射为 `invoke_subagent`，`AskQuestion` 映射为 `ask_question`，`environment: "cloud"` 映射为 `Workspace: "branch"`（独立 git worktree）；在 Claude Code 中，插件命令自动带上 `/pstack:` 前缀。
- 模型档位与规则路径映射：Cursor 里具体的模型 slug（如 `claude-opus-5-5-xhigh-fast`），在 Antigravity 里映射为 `inherit`、`pro`、`flash`、`flash_lite` 四个枚举档位；`/setup-pstack` 写入的规则路径则分别落到 `~/.gemini/config/rules/pstack-models.md`（必须带 `trigger: always_on`）和 `~/.claude/rules/pstack-models.md`。仓库根目录还提供 `node scripts/generate-pstack-harness-trees.mjs` 脚本，一键同步生成分发目录。
- 克制处理平台独占能力：遇到 Cursor 独有的 Automations 或 Bugbot 步骤时，适配器不强行造假替代，而是直接输出一行 `Skipped in Antigravity: <step>. <reason>.` 然后继续执行后续步骤。

## 给工程师的落地建议

如果你想把 `pstack` 的这套工程化方法用到自己的日常开发里，建议按以下顺序推进，不要一步到位全开：

1. 先跑通单代理深度：用 `/poteto-mode` 配合 `Feature` 和 `Bug fix` 走完几个真实任务，习惯“只给目标和可判定验收标准，不写步骤”的提示词写法。
2. 补齐实证与纠偏防线：落实 `Prove It Works`，用 `/correct` 把团队里重复踩坑的规则变成架构约束、类型或 lint。
3. 最后再开循环与多代理：确认单代理已经能稳定交付并自证可用后，再按需引入 `/arena`、`/swarm`、`/interrogate` 和过夜的 `Autonomous run`。

## 相关页面

- [[sources/qihui-pstack-feature-bugfix-playbook]]
- [[sources/cu30rry-pstack-10-essential-commands]]
- [[sources/edison-aware-multi-agent-orchestration-architecture]]
