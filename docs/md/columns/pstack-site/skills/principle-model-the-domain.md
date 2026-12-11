---
title: "principle-model-the-domain"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-model-the-domain/"
---

# principle-model-the-domain

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-model-the-domain)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-model-the-domain/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-model-the-domain/SKILL.md)（提交 `aa9d1df`）

# 建模领域

用数据结构编码领域，不要把领域规则散落在条件判断中。合适的结构能让非法状态无法表示，并删掉分支。

可以用状态机替代散落的布尔值或阶段检查，用类型化模型替代松散参数，用 map、registry 或可区分联合替代散布在多个文件里的分支，用 reducer 替代临时状态修改。访问方式需要时，也可用索引、队列或规范化集合。

不要强行抽象。现有代码清晰、局部且不太可能增长时，就保持简单。如果抽象只增加间接层，却没有删掉分支或非法状态，就要谨慎。

忽略这条原则的迹象：新功能又给 if/else 链添了一个分支，或新增的布尔值必须与另一个保持同步。
