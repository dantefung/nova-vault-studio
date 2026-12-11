---
title: "principle-prove-it-works"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-prove-it-works/"
---

# principle-prove-it-works

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-prove-it-works)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-prove-it-works/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-prove-it-works/SKILL.md)（提交 `aa9d1df`）

# 证明它有效

直接检查真实对象来验证每项输出：运行功能、读取实际值、检查 diff。文件修改时间、自报结果、缓存输出和「能编译」都不能代替直接检查。检查失败时，先怀疑观察方法，再怀疑系统。

## 能写成脚本的检查就写成脚本

尽可能用脚本检查。能重复执行同一比较的确定性脚本，比一次目测更可靠。让人能看到脚本输出；只有工作量大或复杂、需要日后审计过程时才提交脚本和结果。
