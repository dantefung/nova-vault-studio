---
title: "principle-type-system-discipline"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-type-system-discipline/"
---

# principle-type-system-discipline

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-type-system-discipline)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-type-system-discipline/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-type-system-discipline/SKILL.md)（提交 `aa9d1df`）

# 类型系统纪律

让编译器拒绝不可能的状态、含义不匹配的原始类型和未处理的变体。

  * **为不同语义的原始类型分别定义类型。** 两个参数底层类型相同、含义却不同时，为它们分别定义类型。创建时验证一次。
  * **外部数据解析前都没有类型。** JSON、RPC 载荷、CLI 参数、配置、环境变量和数据库行，都应在边界经过解析函数，转换成类型化模型。
  * **从权威 schema 派生类型。** schema 文件定义数据形状时，从它派生类型，不要另写一份。

TypeScript 语法见 `typescript-best-practices` skill。
