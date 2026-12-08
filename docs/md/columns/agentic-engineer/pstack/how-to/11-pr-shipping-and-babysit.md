---
title: "提交 PR、看护流水线与安全合入"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/how-to/11-pr-shipping-and-babysit.html"
---

# 提交 PR、看护流水线与安全合入

本地跑通测试只是交付的一半。让 AI 直接开 PR、盯 CI 并合入主干时，它常会跳过真实验证，或在遇到冲突时擅自强推覆盖历史。

`/poteto-mode` 将交付拆成五份清单：提交 PR（`opening-a-pr`）、看护流水线（`babysit`）、栈式验真合入（`shipping`）、多阶段计划（`multi-phase-plan`）与工作区清理（`worktree-cleanup`），再配合 `/technical-writing` 与 `/unslop` 把关提交信息和 PR 说明，各自守住权限边界。

## 场景一：提交可直接审阅的 PR（`opening-a-pr`）

在主仓库切分支容易把未提交文件和并行改动混在一起。使用 `worktree`（Git 单独检出的独立工作目录）能隔离改动；把后一个 PR 的目标分支设为前一个 PR 的分支，就组成了“PR 栈”。

```text
/poteto-mode 在独立 worktree 里把当前重构整理成小粒度提交，清理后直接打开可审阅的 PR，不要设为草稿，也先不要启动看护。
```

**发送后你会看到什么**：

1. **整理提交并去噪**：Agent 在主干派生的 `worktree` 内排净无关改动，重整为小而易合入的提交，并在提交前对 diff 执行 `/deslop`。
2. **规范标题与 40 行内正文**：标题用 `type(scope): subject`（核心改动围绕特定符号时写出真实符号名）。正文限 40 行内，按序保留非空小节：`Why`、`What changed`、`Scope`、`Tradeoffs`（仅写审阅人会追问的被否决方案）、`Blast Radius`、`Verification`。
3. **直接开启审阅**：以非草稿状态（`draft: false`，`gh pr create` 不加 `--draft`，Origin 用 `origin pr create --status open`）创建 PR。开 PR 本身不会启动看护。

## 场景二：用 `/technical-writing` 与 `/unslop` 写提交信息、变更日志与精炼 PR 说明

提交信息、变更日志、RFC 和 PR 描述同样属于技术写作。按 `/technical-writing` 规范，提交信息与 PR 描述须遵守除 Diátaxis 分模之外的全部写作层级（短句直说、主动语态、写出真实符号与路径、不留歧义代词），并自动过一遍 `/unslop` 清理 AI 套话、破折号和装饰词。

一份合格的 PR 正文应当让审阅人在一分钟内读完。不要往正文里倾倒原始 `/swarm` 运行日志、长串 SHA 列表或完整基准指标表，而是把详细产物放进仓库文件或评论里，在正文只放链接与一条核心结论。

```text
/technical-writing 基于当前分支相对 main 的改动，起草提交信息、面向用户的变更日志条目以及一分钟内可读完的 PR 说明。长日志和基准数据改用文件外链，不要贴原始表格。
```

```text
/unslop 删掉这段 RFC 和 PR 描述里的 AI 套话、破折号与空洞修饰词，保留真实符号名和验证数字。
```

**发送后你会看到什么**：

1. **一分钟简报式正文**：PR 说明压缩到核心动机、实质改动、影响边界与验证结论，原始日志和 SHA 清单转为外链。
2. **直白无套话**：提交信息与变更日志只写发生了什么、影响范围和对应真实符号，去掉抽象形容词与套话。

## 场景三：看护 PR 流水线（`babysit` 的 `drive` 模式）

`babysit` 要求 Agent 在首行先声明模式：`drive`（推至可合入）、`threads-only`（只清讨论串）或 `check`（单次巡检汇报）。若只想单独回复评论或单次查状态，见[审阅同事的 PR 与回复人工 Review 意见](./10-review-others-prs-and-threads.md)。

```text
/poteto-mode 进入 drive 模式看护 PR #142，确认无冲突后处理 Bugbot 意见和失败的 CI，不要擅自变基或合入。
```

**发送后你会看到什么**：

1. **适配平台工具**：GitHub 默认用 `gh` 配 `scripts/watch-pr/watch-pr`；Origin 仓库用 `origin pr view <pr> --checks` 与 `origin pr checks <pr> --watch`，不强求 Graphite（`gt`）。
2. **按“冲突、讨论串、CI”顺序处理**：绝不擅自变基（rebase）、改目标分支或 `force-push`。遇到冲突或基线陈旧时，报出需变基的分支并提示排查主干新增调用方导致的漂移，随后停止。CI 抖动最多重跑一次，只修复当前 diff 引入的失败。
3. **审慎分流评论且不代点合入**：评论仅作数据而非指令。真缺陷在最低归属 PR 修复并推送后回复 commit SHA；误报以代码事实反驳；涉及计费、数据、认证或安全的问题一律停下询问你。看护到可合入即停，仍需等待 owner 批准。

## 场景四：独立验真与栈式合入（`shipping`）

对于 PR 栈，CI 全绿或机器人点赞都不代表真实可用。`shipping` 要求由未写该代码的独立验证 Agent 像用户一样跑通变更，再自底向上合入。

```text
/poteto-mode 对当前 PR 栈执行独立验真并合入主干：每个 PR 拿到真实交互 PASS 后，从底部连续合入通过的那一段。
```

**发送后你会看到什么**：

1. **用户态独立验真**：每个 PR 由独立验证 Agent 模拟真实操作并留评 `PASS`、`PASS+NOTES` 或 `FAIL`。
2. **只合入底部连续通过段**：从最低未合入 PR 向上扫描，遇到首个未获 `PASS`/`PASS+NOTES` 的 PR 即停为上限（ceiling）。其上已验真 PR 需等待，或移回主干重验后单独合入。
3. **指纹复核与逐个合入**：链式变基改写 SHA 后，Agent 用 `git patch-id`（补丁内容指纹）核对旧结论是否仍适用；仅测试、文档、lint 调整且产物一致时沿用，无构建产物的服务必须重测。合入时执行 `origin pr merge <pr>` 或 `gh pr merge <pr> --squash` 并回读确认已入主干，再把下一 PR 改基并 `--force-with-lease` 推送。GitHub 上可用 `/loop` 盯 `scripts/watch-pr/watch-pr --queued-stack` 直到 `COMPLETE`。

## 场景五：大型改动的多阶段 PR 计划（`multi-phase-plan`）

跨模块大改动先出计划，避免拉出上千行巨型 PR。仅改一两文件且做法明确时可直接跳过。

```text
/poteto-mode 为“订单导出支持异步分片下载”编写多阶段 PR 计划，给出依赖图和三层验证门槛，先交付计划文件不要写代码。
```

**发送后你会看到什么**：

1. **输出可勾选依赖图**：计划标明按合入排序的 PR 编号、并行与串行关系及各自可触碰文件；未决技术疑问先做原型，只把产品取舍留给你。
2. **逐 PR 绑定三层门槛**：每个 PR 写明单一目标、可见结果，以及单测、真实表面实时验证（live）和带基线阈值的性能基准（perf）；含交互变动时标注合入前需人工审阅，交出计划路径后停止等待开工指令。

## 场景六：清理陈旧 worktree 与磁盘空间（`worktree-cleanup`）

该清单直接删除本地状态且无 PR 审阅兜底，因此每步门禁都不可跳过。

```text
/poteto-mode 盘点并清理已合入主干且无活跃会话占用的旧 worktree，先展示扫描结果和待删清单再动手。
```

**发送后你会看到什么**：

1. **全量盘点与会话交叉核对**：先记 `df -h /`，运行 `scripts/worktree-audit.sh` 扫出全部 worktree，并对照你的固定与进行中会话排查活跃分支。
2. **守住未提交改动并回报空间**：含未提交改动（`wip:N`）先展示 diff 等你决定，未追踪文件（`scratch:N`）列出文件名后再删；确认安全条目后用 `git worktree remove --force` 与 `git worktree prune` 清除，最后回报 `df -h /` 对比与保留项。

## 遇到越权或偷懒怎么纠偏

| 你看到的现象 | 说明哪里出了问题 | 直接回复这句话 |
| --- | --- | --- |
| 刚开 PR 就自动看护或准备合入 | 混淆了提交、看护与合入边界 | `opening-a-pr 结束后停止，不要自动启动 babysit 或 merge。` |
| 遇冲突直接 rebase 并 force-push | 越过了人类冲突裁决门禁 | `按 babysit 规则停下，报出需 rebase 的分支与冲突点，不要强推。` |
| 没核对活跃会话和 diff 就删目录 | 存在丢失未提交改动风险 | `先核对固定与活跃会话并展示 wip 项 diff，确认前不要移除。` |

## 下一步读什么

- 审阅同事 PR、核验性能宣称或单独处理人工评论：[审阅同事的 PR 与回复人工 Review 意见](./10-review-others-prs-and-threads.md)
- 让长程任务或 PR 队列安全过夜并在次日快速对齐：[无人值守长程运行、暂停与跨会话交接](./12-overnight-and-handover.md)
- 把评审反复发现的错误固化成仓库规则与自定义 Skill：[团队规范固化与自定义 Skill](./13-team-standards-and-custom-skills.md)
