---
title: "principle-sequence-verifiable-units"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-sequence-verifiable-units/"
---

# principle-sequence-verifiable-units

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-sequence-verifiable-units)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-sequence-verifiable-units/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-sequence-verifiable-units/SKILL.md)（提交 `aa9d1df`）

# 将工作编排为可验证单元

把工作拆成小单元，每个单元都以可检查的状态结束。当前单元通过检查后再继续。

在批量修改、迁移或一系列相似编辑中，每个单元都按这个顺序进行：确认当前状态正常，做一项修改，运行检查，然后继续。即使编辑工具能自动完成修改，也要逐项检查。

按能证明工作的顺序交付：先提交失败的测试，再提交修复。先做删减，再调整结构；先记录基线，再做处理。每个提交单独落地。
