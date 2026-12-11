---
title: "principle-redesign-from-first-principles"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-redesign-from-first-principles/"
---

# principle-redesign-from-first-principles

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-redesign-from-first-principles)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-redesign-from-first-principles/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-redesign-from-first-principles/SKILL.md)（提交 `aa9d1df`）

# 从第一性原理 Redesign

集成变更时，不要 bolt-on 到现有设计。按该需求从一开始就是基础假设的方式 redesign。

  * 读所有受影响文件并理解当前设计
  * 问：「若我们从零写这个且带这个新需求，会建什么？」
  * 把变更传播到每个引用：types、docs、examples、rationale section
  * 先想完整 redesign，再增量交付

这是向现有设计集成变更时保留 option value 的方法。
