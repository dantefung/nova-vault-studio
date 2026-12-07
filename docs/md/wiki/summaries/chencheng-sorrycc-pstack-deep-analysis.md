---
title: "pstack 三层顺序与 Claude Code 落地陷阱——陈成深度分析精读"
date: "2026-12-07"
source: "博客 / research.sorrycc.dev"
author: "陈成 (@sorrycc)"
url: "https://research.sorrycc.dev/@sorrycc/pstack"
---

# pstack 三层顺序与 Claude Code 落地陷阱

> 陈成对 pstack（提交 e44668c）、19 条推文、Lauren 两篇长文与 38 分钟演讲的系统分析。核心结论：pstack 不是 56 个技能，而是一条顺序——**先能自己跑通并操作你的应用（验证），再按任务类型走固定流程（poteto-mode），最后才谈并行与自动合并**。缺了第一步，多代理只会更贵，不会更可信。

<!-- more -->

## 核心结论

**验证管「对不对」，pstack 管「好不好」，两样都有才够。** 这是 Lauren 在 9 月演讲里的划分。pstack 最能直接带走的其实只有三样东西，且不依赖 Cursor、不必装全套：

1. 验证 CLI + feature map 的做法
2. 「能跑出答案的问题不要问人」这条路由规则
3. 把反复纠正沉淀成架构与 lint 的习惯

多代理、多模型部分是为 **Cursor 云代理 + Claude/Grok 混合模型**设计的。离开这个环境（尤其纯 Claude Code 本地跑），并行能力与评审多样性都会缩水，成本却不会等比例下降。

## 三层顺序

```mermaid
flowchart LR
  A["① 验证<br/>验证技能 + 小 CLI + feature map<br/><i>管「对不对」</i>"] --> B["② 流程<br/>/poteto-mode 按任务类型路由 playbook<br/><i>管「好不好」</i>"]
  B --> C["③ 规模<br/>并行子代理、云代理、自动合并"]
  C -. "缺了 ①" .-> X["更贵，但不更可信"]
```

## 验证技能（Pt.1 的要点）

- **Build the Lever 原则**：给代理工具而非 markdown。验证技能要做成一个小 CLI，把交互与调试脚本化——代理跑一条命令即可，不用每次临时写点击脚本，省 token 且可复现、可测试
- **CLI 特征**：可组合、破坏性命令带 `--dry-run`、子命令逐步暴露、错误信息告诉代理该怎么做、`--help` 详细、输出 JSON
- **feature map**：每个功能写清「用户从哪进、怎么用、CLI 怎么驱动、有哪些坑」。称为「物化的记忆」——代码是团队决策的投影，feature map 是它的压缩版，放在技能里共享
- **技术栈影响代理生产力**：有 CDP（Electron/Web）、模拟器（iOS）等丰富调试运行时的栈更利于验证。Lauren 甚至主张为此自建调试工具或换栈——激进但逻辑一致
- **建议给验证技能排 oncall**：它放大的是整个团队的产出（含非工程师），声称可达 100–1000x

## poteto-mode 的硬规则

几个防糊弄的设计值得抄：

- 想问用户「选哪个方案」之前，先判断能否靠跑一下得到答案；能就走 Prototype playbook 自己试
- 任何代码先说出数据结构
- 跨函数边界的改动先走 `/architect`
- 提交前过 `deslop`，review 前过 `/no-comments`
- 答复里必须点名**本会话真读过的**原则以及它改变了哪个决定——只列名字不算执行

## Claude Code 里的四个落地陷阱

| 陷阱 | 原因 | 后果 |
|------|------|------|
| 多模型评审退化 | 非 Claude 模型映射为 `inherit-parent`，评审团两席跑同一家族 | arena/architect/interrogate 的「跨家族一致」强信号打折 |
| cloud agent 变 worktree | 映射表把 `environment: cloud` 换成 `isolation: worktree` | 拿不到「每代理一台机器、录屏、半夜自动合并」的云能力；Lauren 本人劝别用 worktree 做大规模并行（本地约 10 个到头） |
| 技能互相调用靠读文件 | 55 个技能禁止自动调用，只能 `Read` SKILL.md | 比原生 Skill 调用多一步、多吃上下文 |
| 外循环不在 pstack 里 | Grok Bot 接 Slack/Datadog/Sentry 自动派活那层 pstack 不提供 | 要自己用 cron 或调度补每日维护等自动化 |

`/poteto-mode` 本身约 3,600 英文词，**每个子代理都要完整读一遍**，固定上下文成本随子代理数量线性增长——值得用，但应挑着用。

## 成本：唯一第三方样本

@dwkim601 用 claude-sonnet-5-5 跑 5 个带隐藏测试的小任务：不加 pstack 与加 poteto-mode 都是 15/15 通过，花费 $2.435 vs $3.455，**约 1.4 倍**。任务太简单，说明不了难题效果。Lauren 自述做过评测但未公开数据。预算档位只调推理强度，不减少子代理个数。

## 四级修复阶梯（把反复纠正变成结构）

```mermaid
flowchart TD
  E["代理反复犯同一个错"] --> L1["1. 架构或数据结构根除"]
  L1 -- "做不到" --> L2["2. lint 或测试，让 CI 拦截"]
  L2 -- "做不到" --> L3["3. 技能或规则"]
  L3 -- "做不到" --> L4["4. 人工 review（ngmi）"]
```

对应到奇惠那篇 [[sources/qihui-pstack-24-principles-correct]] 的 `/correct`：四级顺序 + 「同一错误出现两次就升级防线」。

## ub-mode：Uncle Bob 的精简版

- 10-25 创建，三天 3,000+ star；只有 README + 741 词的 SKILL.md，**无许可证文件**（「免费开源」说法不准确，默认保留所有权利）
- 从 pstack 24 条原则留 16 条、压成短句，去掉路由/playbook/子代理/多模型评审，用三个确定性工具卡关：**crapper**（CRAP < 10）、**dryer**（结构相似度 ≥ 0.8 去重）、**mutator**（变异测试）
- 固定上下文约为 poteto-mode 的 1/5，更易移植；代价是不要求代理操作真实应用，对 UI/性能/端到端行为几乎不设防
- 压缩的代价：Attack the Premise 丢了最关键的「先找一个能证伪前提的观察去测试」；TDD「诚实测试不可行就别写坏测试」容易被当成跳过测试的借口
- 两个使用前要注意的点：「最后推到主线」与团队 PR 流程冲突；Worktree Cleanup 会删东西

## 产能数字的口径问题

8-19 说「上月 1,000 PR」、8-31 Pt.1 说「每月 2,000」、9-21 说「上月 2,500」。这些数字依赖 Grok Bot 代码库、Cursor 云代理、Slack/Sentry 自动派活的外循环与她本人判断，**不能当作安装 pstack 的预期收益**。她自己也说过 PR 数曾是虚荣指标。

## 怎么用（报告的落地建议）

1. 先不装全套，从零技能开始观察失败模式
2. 第一件正事是验证技能：`/create-verification-skill`，打磨 CLI，feature map 覆盖核心路径
3. `/poteto-mode` 只给难任务（复现型 bug、跨模块设计、性能问题）；改文案、小修小补不值得
4. 在 Claude Code 里补模型多样性：让一个评审席位调外部 CLI（Codex/Gemini）
5. 固定版本：镜像与上游都改得快，团队用记下提交号，升级前用代表任务对比
6. 想要轻量起点就用 ub-mode：把「推到主线」改成合适推送规则，把 crapper/mutator 阈值接进 CI

## AI 自身的判断

pstack 验证技能管「功能对不对」，ub-mode 的变异测试与 CRAP 管「测试和代码本身靠不靠得住」，可叠加使用、不必二选一。建议先花一两天把核心功能做成代理能自己跑通、能截图取证的路径，再用 `/correct` 试一个反复出现的错误——这两步做完就知道整套体系在自己的代码库里值不值。

## Related Pages

- [[sources/chencheng-sorrycc-pstack-deep-analysis]] — 原始归档（含 8 张 mermaid 图）
- [[sources/poteto-complete-guide-pstack-pt1-verification]] — 本文分析的 Pt.1 原文：验证技能
- [[sources/qihui-pstack-24-principles-correct]] — 24 条原则与 /correct 四级阶梯
- [[sources/qihui-pstack-autonomous-shipping-crossplatform]] — pstack 无人值守与跨平台（本分析报告的社区侧印证）
- [[sources/cu30rry-pstack-principles-playbook]] — pstack 原则与 playbook 索引
- [[sources/0xmaxs-yc-lauren-tan-slack-agent-potato]] — Lauren 的 Grok Bot Slack Agent 实践（外循环一例）
- [[sources/leo-xiaolei-lauren-poteto-grok-bot-team-guide]] — Lauren Grok Bot 团队打造指南

## Sources

- [[sources/chencheng-sorrycc-pstack-deep-analysis]]
