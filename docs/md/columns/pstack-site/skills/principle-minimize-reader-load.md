---
title: "principle-minimize-reader-load"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-minimize-reader-load/"
---

# principle-minimize-reader-load

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-minimize-reader-load)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-minimize-reader-load/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-minimize-reader-load/SKILL.md)（提交 `aa9d1df`）

# 最小化读者负担

读者负担就是读者理解代码必须做的工作。它有两个彼此独立的方面：从问题追到答案要经过多少层，以及读者脑中要记住多少隐藏或可变状态。两方面都要控制。

  * 折叠只负责转发的层：只有一个调用方的包装器、没有第二种实现的适配器、只传递参数的方法。把逻辑内联。
  * 缩小状态范围：优先返回值而非修改状态，优先局部变量而非字段，优先字段而非模块状态，优先模块状态而非全局状态。能推导就不要同步维护。
  * 在边界处给不变量命名一次，不要让每个调用方各自解释。

检验： 新读者能否在 30 秒内回答「X 从哪来？」和「什么能改变 X？」若不能，砍层或砍 state。
