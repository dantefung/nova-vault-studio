---
title: "principle-foundational-thinking"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-foundational-thinking/"
---

# principle-foundational-thinking

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-foundational-thinking)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-foundational-thinking/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-foundational-thinking/SKILL.md)（提交 `aa9d1df`）

# 基础思维

写逻辑前先把数据形状做对。尽早定义核心类型，追踪每种访问方式，并选择适合主要访问路径的数据结构。让结构保持 DRY，不必消除每一行重复。

在 actor 之间共享状态前，先问另一个 actor 并发修改时会怎样。如果答案不是「什么也不会」，就隔离状态。

先搭基础。能帮助后续每个阶段的东西（CI、测试、共享类型）要先做，但先删掉死代码。保持 commit 小而单一。
