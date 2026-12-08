---
title: "pstack 工程实战手册"
date: "2026-05-13"
source: "pstack.qiwihui.com"
url: "https://pstack.qiwihui.com/"
---

# pstack 工程实战手册

> 本专栏归档自 qiwihui 整理的 pstack 工程实战手册（基于 pstack v0.15.51）。pstack 把"先定数据结构、写最小改动、再在真实环境里跑通验证"固定成默认流程，覆盖 22 个 Playbook、36 个 Skill、2 个内置 Agent 与 24 条工程原则。

- 原站：https://pstack.qiwihui.com/
- 中文完整 Markdown：https://pstack.qiwihui.com/llms-full-zh.txt
- 作者：qiwihui（https://qiwihui.com）

## 第一部分 · 起步与核心方法

- [01. 快速上手：安装、配置与首个带验证的任务](./tutorials/01-first-verified-task.md)
- [02. 从零走完一个完整功能：对齐背景、原型定型到合入 PR](./tutorials/02-end-to-end-feature-walkthrough.md)
- [03. 启动 /poteto-mode、打磨提示词与中途纠偏](./how-to/01-frame-prompts-and-steer.md)
- [04. 为什么先建立验证闭环，再放大并行规模](./explanation/01-why-verification-precedes-scale.md)

## 第二部分 · 日常开发与验证闭环

- [05. 接手陌生代码库、查清归属与历史取舍](./how-to/02-understand-unfamiliar-code.md)
- [06. 在写正式代码前锁定契约、架构与原型](./how-to/03-design-contracts-and-prototypes.md)
- [07. 用 /poteto-mode 排查与修复 Bug](./how-to/04-investigate-and-fix-bugs.md)
- [08. 用 /poteto-mode 开发新功能与安全重构](./how-to/05-build-features-and-refactor.md)
- [09. 用 /poteto-mode 定位性能瓶颈与持续调优](./how-to/06-profile-and-optimize-perf.md)
- [10. 为项目建立可重复执行的运行时验证 Skill](./how-to/07-build-runtime-verification.md)
- [11. 用形式化验证与状态图兜底并发与状态机](./how-to/08-formal-verification-and-statecharts.md)

## 第三部分 · 并行协作、交付与团队落地

- [12. 并行开发与多视角代码审查](./how-to/09-parallel-work-and-code-review.md)
- [13. 审阅同事的 PR 与回复人工 Review 意见](./how-to/10-review-others-prs-and-threads.md)
- [14. 提交 PR、看护流水线与安全合入](./how-to/11-pr-shipping-and-babysit.md)
- [15. 无人值守长程运行、暂停与跨会话交接](./how-to/12-overnight-and-handover.md)
- [16. 团队规范固化与自定义 Skill](./how-to/13-team-standards-and-custom-skills.md)
- [17. 核心架构、跨平台适配与安全自动化](./explanation/02-architecture-and-safe-automation.md)
- [18. pstack 与主流 AI 工程工作流对比](./explanation/03-comparing-ai-engineering-workflows.md)
- [19. 成本边界、升级与故障排查 FAQ](./how-to/14-cost-boundaries-and-troubleshooting.md)

## 第四部分 · 全量速查与技术参考

- [20. Playbooks 全量速查（22 个工作清单）](./reference/01-playbooks-reference.md)
- [21. 36 个 Skill 与 2 个内置 Agent 全量速查表](./reference/02-skills-reference.md)
- [22. 24 条工程原则速查表](./reference/03-principles-reference.md)
- [23. 专项速查、跨宿主安装与全书术语表](./reference/04-specialized-reference-and-glossary.md)

## 深度系列文章

- [01. 为什么多开 AI 往往只产出更多垃圾：拆解 pstack 的底层架构](./articles/01-architecture.md)
- [02. 从编译通过到证明能跑：pstack 的单任务开发与排障流程](./articles/02-dev-debug-loop.md)
- [03. 什么时候该上多代理：分清 /arena、/swarm 与 /interrogate](./articles/03-multi-agent.md)
- [04. 24 条原则与 /correct：把一次纠偏变成永久防线](./articles/04-principles-correct.md)
- [05. 无人值守、安全合入与跨平台适配：pstack 的工程化收官](./articles/05-shipping-autonomous.md)
