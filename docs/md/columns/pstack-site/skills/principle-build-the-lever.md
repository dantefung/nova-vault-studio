---
title: "principle-build-the-lever"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-build-the-lever/"
---

# principle-build-the-lever

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-build-the-lever)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-build-the-lever/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-build-the-lever/SKILL.md)（提交 `aa9d1df`）

# 构建杠杆

工作并非琐碎时，构建执行它的工具（codemod、脚本、生成器或可重跑的检查），不要手工完成。是否琐碎才是门槛，不是重复次数。只有几处一眼就能看懂的编辑时，才跳过工具。

  * 先手工完成第一个单元，再构建工具，并在这个单元上重跑，证明结果一致。确保工具可以安全重跑。
  * 确定性工具优于并行分发。需要分发时，把操作步骤、验证契约和限制范围写成一个 skill，供子代理阅读且不能修改。
  * 应用这条原则会产出文件。diff 里没有脚本、codemod、生成器或 delegate skill，就说明没有应用它。工作跨 session 延续时，把工具也提交。
  * 构建能完成或证明任务的最小脚本，不要造框架。
