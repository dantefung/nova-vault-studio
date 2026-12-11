---
title: "principle-outcome-oriented-execution"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-outcome-oriented-execution/"
---

# principle-outcome-oriented-execution

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-outcome-oriented-execution)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-outcome-oriented-execution/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-outcome-oriented-execution/SKILL.md)（提交 `aa9d1df`）

# 面向结果的执行

优化可验证的终态，而非维持平滑中间态。

**原因：** 让每个中间步骤都完全稳定，往往产生临时兼容代码，最终变成长期债务。收敛于目标架构，在明确验证边界证明正确性。

**核心规则：**

  * 终态完整性优先于过渡稳定性
  * 中间破坏可接受，前提是已计划、有范围且可逆

**护栏：**

  * 用于具有明确阶段边界的计划重写与迁移
  * 声明何处可接受临时破坏
  * 迁移中对正在改动区域保持高信号检查
  * 计划完成时要求完整静态与运行时验证
