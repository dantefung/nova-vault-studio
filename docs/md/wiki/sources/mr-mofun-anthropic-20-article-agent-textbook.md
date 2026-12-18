---
title: "牧枫：Anthropic 的 20 篇 Agent 构建教科书"
date: "2026-12-17"
source: "X/Twitter"
author: "牧枫 (@mr_mofun)"
url: "https://x.com/mr_mofun/status/2133530353814192356"
---

# 牧枫：Anthropic 的 20 篇 Agent 构建教科书

> Anthropic 自家工程师发布关于构建 AI Agent 的 20 篇免费文章，从基础 Agent 循环和 MCP 到 16 个并行 Claude 写 C 编译器、用 Rust 重写 API。

<!-- more -->

Anthropic 自家工程师悄悄发布了一整本关于如何构建 AI Agent 的“教科书”，共 20 篇文章，全部免费开放，无付费墙。

从基础 Agent 循环和 MCP，到 16 个并行 Claude 写 C 编译器、用 Rust 重写 API，覆盖完整实践。

PATTERNS（模式）

1. Building effective agents：工作流 vs 自主循环、路由、编排器与评估器
   https://anthropic.com/research/building-effective-agents

2. Multi-agent research system：主 Agent 如何协调并行子 Agent 并合并结果
   https://anthropic.com/research/multi-agent-research-system

3. Context engineering：用压缩和结构化笔记整理最小高信号 token 集
   https://anthropic.com/research/effective-context-engineering-for-ai-agents

4. Contextual retrieval：给 chunk 加上下文，结合嵌入和 BM25 降低 RAG 失败
   https://anthropic.com/research/contextual-retrieval

TOOLS（工具）

5. Writing tools for agents：整合嘈杂端点，让 Claude 迭代工具 schema
   https://anthropic.com/research/writing-tools-for-agents

6. Advanced tool use：动态工具搜索与跨 1000+工具的编程式调用
   https://anthropic.com/research/advanced-tool-use

7. Code execution with MCP：从代码调用 MCP 工具，token 消耗从 15 万降到 2 千（降 98.7%）
   https://anthropic.com/research/code-execution-with-mcp

8. Agent Skills：渐进式披露，仅在任务匹配时加载 SKILL.md
   https://anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills

HARNESSES（harness / 运行框架）

9. Long-running agent harnesses：初始化与编码 Agent 在上下文窗口间交接干净状态
   https://anthropic.com/research/effective-harnesses-for-long-running-agents

10. Harness design for apps：规划者、构建者、批评者循环，支持数小时全栈构建
   https://anthropic.com/research/harness-design-long-running-apps

11. Scaling Managed Agents：把“大脑”（harness）与“手”（容器）解耦
   https://anthropic.com/research/managed-agents

12. Demystifying agent evals：代码评分、LLM 裁判与多轮轨迹校准
   https://anthropic.com/research/demystifying-evals-for-ai-agents

SAFETY（安全）

13. Claude Code sandboxing：操作系统级文件与网络隔离
   https://anthropic.com/research/claude-code-sandboxing

14. Claude Code auto mode：用户批准 93%提示，分类器自动审核风险操作
   https://anthropic.com/research/claude-code-auto-mode

15. How we contain Claude：纵深防御，限制爆炸半径
   https://anthropic.com/research/how-we-contain-claude

16. Confidential Inference：密码学证明的可信虚拟机，保护提示词与模型权重
   https://anthropic.com/research/confidential-inference-trusted-vms

AT SCALE（大规模）

17. Infrastructure noise in evals：CPU、内存、超时限制对基准的影响可能大于模型本身
   https://anthropic.com/research/infrastructure-noise

18. 16 Claudes write a C compiler：并行 Agent 团队构建能启动 Linux 内核的 Rust C 编译器
   https://anthropic.com/research/building-c-compiler

19. Migrating Messages API to Rust：Agent 团队逐 diff 验证新 API
   https://anthropic.com/research/migrating-api-to-rust

20. Redesigning source control：每日合并量增 10 倍，Anthropic 围绕 Scion 构建新 VCS
   https://anthropic.com/research/redesigning-source-control

建议今晚先从这三篇开始：Building effective agents、Context

engineering、Code execution with MCP。

## 相关页面


