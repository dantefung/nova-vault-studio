---
title: "qiwihui（@qiwihuix）：Gemini Neon 结合 pstack 工程方法实战——24 小时 43 次有效 PR 的极限生产力"
date: "2026-11-27"
source: "X/Twitter"
author: "qiwihui (@qiwihuix)"
url: "https://x.com/qiwihuix/status/2126305208015974450"
---

# qiwihui（@qiwihuix）：Gemini Neon 结合 pstack 工程方法实战——24 小时 43 次有效 PR 的极限生产力

> Web3 与 AI 开发者 qiwihui（@qiwihuix）分享了将 Google Gemini Neon 作为主力模型、结合 @poteto 的 pstack（Prompt Stack / Patch Stack）工程方法的实战成果：在 24 小时内完成 43 次高质量有效 PR 提交。面对自主 Agent（如 Antigravity）在长上下文或复杂工程下的失焦与退化，通过 pstack 手册（https://pstack.qiwihui.com/）构建结构化、轻量级、可验证的小步提交堆栈，将大模型的大上下文能力与严谨的 Git Patch 流水线深度绑定，实现了个体研发效能的指数级提升。

<!-- more -->

## 推文原文

谷歌 gemini Neon 模型已经成为了我主力模型了，虽然 antigravity 有些拉跨，但是配合 @poteto 的 pstack 工程方法，我的生产力飞起了，过去 24 小时提交了 43 次有效 PR，强力推荐
做了一个简单的 pstack 手册： https://pstack.qiwihui.com/

---

## 核心工程方法拆解

### 1. 为什么“自主 Agent”会疲软，而 pstack 能打出 43 次有效 PR？

在当前 AI 辅助研发的实践中，许多完全自主调度的端到端 Agent（如 Antigravity 类的黑盒多轮调度器）虽然概念超前，但在处理实际仓库长链路开发时，经常暴露两大痛点：
1. **长上下文状态漂移**：经过十几轮工具调用后，模型容易忘记最初的架构约束，在细节泥潭中“左右互搏”；
2. **缺乏原子化收敛**：自主 Agent 往往倾向于“大包大揽”，一次性修改数十个文件，导致人类评审成本极高、冲突频发。

而 @poteto 提出的 **pstack**（结合 Patch Stack 与 Prompt Stack 的堆栈式工程流）则采用了截然不同的哲学：
- **Prompt 原子化**：将复杂需求拆解为极其精确的单个微小阶段（Micro-step），每个 Prompt 仅负责一个明确的文件或逻辑切片；
- **Patch 线性堆叠**：模型生成的改动必须立即转化为 Git Patch 并跑通自动化验证，通过后立刻提交并成为栈上的下一层基础；
- **回滚成本接近零**：如果某一步出现漂移，直接 `git reset` 弹出该层 Patch 重新微调 Prompt，而不会污染整个会话状态。

### 2. Gemini Neon 与 pstack 的化学反应

qiwihui 之所以将 Gemini Neon 作为主力模型，核心在于其在代码推理吞吐、大上下文首字延迟以及严格遵循系统指令（Instruction Following）上的突出表现。配合 pstack 约束：
- **高吞吐低时延**：小步 Prompt 毫秒级响应，24 小时 43 次 PR 意味着平均每 30 分钟即可完成一次完整的“构思 - 生成 - 校验 - 提测 - 合并”循环；
- **确定性大于黑盒自由度**：限制 AI 在严格的 Git 工作副本与局部作用域内操作，人类充当流水线质检员与合并裁决者，兼顾了生成速度与代码基线的绝对安全。

---

## 关联页面与思考

- 开源工具接入：[[sources/solllin-captae-open-source-video-downloader]]（Captae 开源全能视频下载器与本地 Agent 接入）
- 代码质量法则：[[patterns/ub-mode-engineering-rules]]（Uncle Bob 工程整洁之道与 TDD 约束）
- 配置演进定律：[[patterns/software-config-language-evolution-law]]（软件配置演进定律与通用脚本收敛）
- 协作交接模式：[[patterns/agent-team-handoff-model]]（Agent 团队接力协作与上下文交接模型）\n