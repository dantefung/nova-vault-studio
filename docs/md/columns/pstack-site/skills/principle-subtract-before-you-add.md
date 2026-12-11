---
title: "principle-subtract-before-you-add"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-subtract-before-you-add/"
---

# principle-subtract-before-you-add

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-subtract-before-you-add)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-subtract-before-you-add/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-subtract-before-you-add/SKILL.md)（提交 `aa9d1df`）

# 先减后加

演进系统时，先移除复杂度，再构建。默认 subtraction。

把 simplification 当作持续投资。离开时设计应略更简单、能力相当或更强，surface 相同或更小。

  * 构造前先 sequence removal
  * 先 cut 再 polish（在投 quality 前先达到 minimum）
  * 为 observed usage 设计，不为 speculative edge case
  * 不要超出 spec 要求的 speculative validator、parser 或 guard
  * 简化 prompt（删 redundant instruction、过多 template）
  * 当 reference 无 novel content 时，删除而非留 stub
