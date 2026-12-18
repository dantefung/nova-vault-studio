---
title: "pstack 完全指南（第二部）：研究、计划与架构"
date: "2026-12-18"
source: "poteto.fyi"
url: "https://poteto.fyi/articles/the-complete-guide-to-pstack-pt-2/"
---

# pstack 完全指南（第二部）：研究、计划与架构

> 验证解决之后，下一个问题是「到底该建什么」。pstack 的答案是：先用 /teach、/recall、/how、/why 建立可压缩、可传承的心智模型，再用 prototyping 与 /architect 以「代码」而不是抽象文档来做计划——作者以此每月向生产环境交付数千个 PR，同时保持极高的代码质量。

## 核心论点

验证解决之后，下一个问题是「到底该建什么」。pstack 的答案是：先用 /teach、/recall、/how、/why 建立可压缩、可传承的心智模型，再用 prototyping 与 /architect 以「代码」而不是抽象文档来做计划——作者以此每月向生产环境交付数千个 PR，同时保持极高的代码质量。

## 核心干货

- 他持续观察到两个失败模式：一是意图没被充分/准确描述，二是 agent 缺少正确做事的上下文；两者同源，解法是把高质量上下文「喂」进上下文窗口。
- 间接提示（indirect prompt）：先让 agent 用自己的话复述 Slack 线程里的问题——逼它把噪音压缩成问题陈述、让你立刻发现误解，同时不让你的假设把它带偏。
- /teach 在底层调用 /how（追运行时机制，跨多目录/服务时派并行 explorer agent 在快模型上跑）与 /why（并行查 Git 历史与 PR 评论、Linear、Notion 设计文档、Slack、Datadog、Sentry、code lineage、分析仓库事件）。
- /recall 把过往会话的富上下文拉回来，新开的会话不必从零重建「昨天做到哪」。
- 计划要靠代码做：readme driven development（先写教程/README，反推 API 与架构）；/technical-writing 用 Diátaxis 把文档拆成 Tutorial / How-to / Reference / Explanation 四种模式，再叠 /unslop 去 AI 味。
- 用 prototype playbook 与 /architect 取代「接受第一版设计」：并行多模型候选 + 跨模型 cross-judge 评审；实现时若发现接口需要额外参数或状态就上报，若架构被判错就整体丢弃重来。不要对抽象计划做对抗式评审——agent 会幻觉出永远不会发生的理论风险。

## 提示词与技法

### 复述式间接提示

```text
/poteto-mode read this slack thread. restate in your own words and in plain english what you think the underlying issue is
```

先压缩再动手：让 agent 把嘈杂讨论压成结构化问题陈述，你在它写第一行代码前就能纠正跑偏。

### 让 agent 解释取舍

```text
/teach me why you implemented it this way and not `<other way>`. what were the tradeoffs you made and why?
```

要求它把实现选择与权衡讲成人能懂的话；这个过程同时也在逼 agent 自己补上「没读代码就自信断言」的漏洞。

### 跨会话召回上下文

```text
/recall the work i did yesterday on virtualization and then read this bug report on slack
```

新会话先召回旧会话的富上下文，再接上当前任务，避免每次重新建心智模型。

### 并行原型对比

```text
/poteto-mode prototype a few options for `<feature request>`. use /control-app* and take videos/screenshots for me to review and choose from
```

让 agent 在应用或临时目录里造一次性草图，把 2-3 个变体放在一个切换器后面，用验证 CLI 驱动、截图、量真实时序与布局，供你挑选。

### 架构立项

```text
/poteto-mode we need to add rate limiting for external webhooks. /architect this first, and answer any open questions with prototypes. let me review before proceeding.
```

先把接口/类型定死（多模型候选 + cross-judge），开放问题用原型回答，最后才让人审。

### 可验证的迁移计划

```text
/poteto-mode create a plan to migrate our entire UI library to StyleX. break the migration into small, verifiable PRs. each PR must have its visual regression tests and live verification steps. i want the final result to be 100% identical compared to the original - bugs included
```

把大改造拆成小 PR，每个都自带视觉回归与实机验证步骤，并明确「连 bug 都要一致」这种可判定的完成标准。

### 复现优先的修 bug

```text
/poteto-mode repro this with /control-app. if it repros on main, fix it and show me a video as proof
```

先复现（且在 main 上复现）再修，最后用视频作为证据——而不是口头声称修好了。

### 把设计转成执行计划

```text
/poteto-mode turn this design into a plan
```

设计满意后再生成战术执行计划；计划里每个任务都以「真的跑过并通过验证」为完成标准，而非「测试写完」。

---

信源核验：以上英文 Prompt、数字与引语均摘录自公开发布的原帖 https://x.com/poteto/status/2097732320606507506。
