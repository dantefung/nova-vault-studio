---
title: "principle-guard-the-context-window"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-guard-the-context-window/"
---

# principle-guard-the-context-window

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-guard-the-context-window)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-guard-the-context-window/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-guard-the-context-window/SKILL.md)（提交 `aa9d1df`）

# 守护 Context Window

**原因：** Context 溢出会降低推理质量、产生压缩 artifact，并阻断进度。

**模式：**

  * **按阶段定规模并 cap scope。** 限制每阶段文件数、设定 turn budget、计入机制成本。
