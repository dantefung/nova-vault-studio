---
title: "principle-make-operations-idempotent"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-make-operations-idempotent/"
---

# principle-make-operations-idempotent

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-make-operations-idempotent)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-make-operations-idempotent/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-make-operations-idempotent/SKILL.md)（提交 `aa9d1df`）

# 让操作幂等

设计每个会改变状态的操作，让它无论运行多少次、无论上次停在哪里，最终都会收敛到正确状态。

每一步都根据当前状态决定怎么做，而不是根据上次运行原本打算做什么。读取当前状态，与目标比较，只应用两者的差异。

一次运行留下的东西（锁、临时文件、写了一半的记录、已认领的任务），下一次运行必须能根据证据判断它是否失效。这个证据必须适用于上次运行可能停止的每个位置。先写入临时路径，再重命名到目标位置。

检验：连续运行两次会怎样？上次运行在每个可能点崩溃会怎样？如果答案取决于留下了什么，就加一个 reconciliation step。
