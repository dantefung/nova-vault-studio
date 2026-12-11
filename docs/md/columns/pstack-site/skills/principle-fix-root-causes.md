---
title: "principle-fix-root-causes"
date: "2026-12-05"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/skills-zh/principle-fix-root-causes/"
---

# principle-fix-root-causes

来源

这是中文译文，方便对照阅读。本站不发行中文版插件。

对照英文：[本站英文页](https://pstack.ganhai.cloud/en/skills-zh/principle-fix-root-causes)

英文原文出处：cursor/plugins 仓库 [`pstack/skills/principle-fix-root-causes/SKILL.md`](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-fix-root-causes/SKILL.md)（提交 `aa9d1df`）

# 修复根因

修故障本身，不要只修它显现的位置。根因是系统第一次做了不该做的事，或第一次没有处理本应处理的状态的地方。

  * 先复现。不断问「为什么」，直到答案指向代码里的错误决策。卡住时就插桩，读取实际状态。
  * 判断触发症状的状态是否合法。如果合法，就在出错处处理它。如果本不该存在，在出错处加检查只会掩盖 bug，要找出是什么产生了这种状态。守卫、重试、吞掉错误、钳制数值和丢弃状态，都是常见的掩盖方式。
  * 修复这类问题的所有位置，不只修眼前这个实例。
  * 如果决定性事实要深挖才找得到，就提出一条便宜、一直开启的信号，让人第一眼就能看见它。
