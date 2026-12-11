---
title: "how"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/how/"
---

# how

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/how)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/how/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/how/SKILL.md)（提交 `aa9d1df`）

# How

探索代码库，回答「X 是怎么工作的」这类问题。

如果范围不明确，先说明你的理解，再开始探索。用户可以纠正方向。

## 1\. 讲解

启动一个 `subagent_type: generalPurpose`、`readonly: true` 的 Task 子代理，让它一次完成探索和讲解。提供用户的问题和以下说明：

> 你要为资深工程师写一份架构说明。探索代码库，并写出一份说明，让不熟悉这部分的资深工程师读完后建立扎实的心智模型，足以自信地开始工作。你只能只读访问代码库。

## 2\. 呈现

呈现子代理的输出。可以为清晰度或补充对话上下文做少量编辑。不要大幅改写。
