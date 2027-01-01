---
title: "夏木GROW：顺着土豆姐的 AI 软件工厂挖出的 10 个 GitHub 项目（5 个层次）"
date: "2026-12-31"
source: "X/Twitter"
author: "夏木GROW (@Tanghulu188)"
url: "https://x.com/Tanghulu188/status/2138455107775631477"
coverImage: "../images/tanghulu188-poteto-software-factory-10-projects-5-layers/001.jpg"
---

# 夏木 GROW：顺着土豆姐的 AI 软件工厂挖出的 10 个 GitHub 项目（5 个层次）

> 夏木 GROW 顺着土豆姐的 AI 软件工厂整理出 10 个 GitHub 项目，分 5 个层次解决「同一个错误反复犯 / 换窗口就忘 / 修一个 Bug 制造三个 / 嘴上说修好了 / 折腾一晚积分扣完没做完」：pstack+how、noodle+brainmaxxing、React Compiler、verification-skill-example/Playwright/Bombadil、TLA+/Lean。

<!-- more -->

不是……土豆姐，你到底还有多少好东西没拿出来啊？？？😂

顺着她的 AI 软件工厂一路往下挖，整理出了 10 个 GitHub 项目，涵盖了 AI 自动开发、多智能体协作、长期记忆、自动测试和错误拦截。

平时用 Muse、Claude Code、Codex 做产品的兄弟，真的可以好好研究一下。

尤其是经常遇到下面这些问题的人：

· 同一个错误，提醒了八百遍还在犯

· 换个对话窗口，之前的要求全忘了

· 修复一个 Bug，顺手制造三个新 Bug

· 嘴上说已经修好了，打开一看还是老样子

· 折腾了一晚上，积分扣完了，功能还没做好

土豆姐这套玩法，最值得学习的地方就在于，她把这些问题拆开来解决了。

我给大家整理成了 5 个层次。👇

1. 先让 AI 搞清楚自己在干什么

pstack + how

一个负责提供成熟的软件开发工作流，一个负责把复杂的项目架构和代码逻辑讲明白。

接手一个老项目，先让 AI 搞懂整个项目，再动手修改。

2. 给 AI 分配岗位，建立长期记忆

noodle + brainmaxxing

一个负责管理多个 AI Agent，一个负责把经验和教训长期保存下来。

开发、审查、测试各司其职，之前踩过的坑也可以留给下一次任务参考。

3. 能交给程序优化的，尽量别反复麻烦 AI

React Compiler

针对 React 项目，自动处理部分原本需要开发者手动完成的性能优化，减少不必要的重复渲染。

4. 让 AI 自己证明它真的做完了

verification-skill-example

Playwright

Bombadil

这三个是我最建议普通人研究的。

先列出用户能够进行的所有关键操作，再让程序模拟真人使用产品。

正常点击、输入、提交、刷新，甚至故意打乱操作顺序，寻找隐藏的 Bug。

以后 AI 再说自己修好了，让它把实际测试结果交出来。

5. 对绝对不能出错的逻辑进行严格验证

TLA+ + Lean

涉及复杂状态、并发逻辑、关键算法时，可以进一步通过数学建模和形式化证明来验证。

这一层普通人暂时用不到，可以先收藏。

土豆姐在 pstack 的项目介绍里写过一句话，我特别喜欢：

If you want to go fast, go deep first.

想要跑得快，先把功夫做深。

很多人每天花大量时间研究怎么让 AI 多干点活，却很少研究怎么让 AI 少干点错活。

而后者，可能才是最省时间、最省积分的地方。

10 个 GitHub 项目地址放在评论区了，具体功能和使用思路也给大家拆成了 4 张图。👇

![](../images/tanghulu188-poteto-software-factory-10-projects-5-layers/001.jpg)

![](../images/tanghulu188-poteto-software-factory-10-projects-5-layers/002.jpg)

![](../images/tanghulu188-poteto-software-factory-10-projects-5-layers/003.jpg)

![](../images/tanghulu188-poteto-software-factory-10-projects-5-layers/004.jpg)

土豆姐 AI 软件工厂相关的 10 个 GitHub 项目，全部整理好了。⭐

一、让 AI 理解项目

① pstack｜土豆姐的工程开发工作流

https://github.com/cursor/plugins/tree/main/pstack

② how｜理解项目架构和复杂代码

https://github.com/poteto/how

二、让 AI 分工协作、积累经验

③ noodle｜多智能体任务编排

https://github.com/poteto/noodle

④ brainmaxxing｜长期记忆与技能改进

https://github.com/poteto/brainmaxxing

三、自动优化代码

⑤ React Compiler｜React 性能优化

https://github.com/facebook/react/tree/main/compiler

四、让 AI 自己测试和验收

⑥ verification-skill-example｜功能验收模板

https://github.com/poteto/verification-skill-example

⑦ Playwright｜模拟真人操作浏览器

https://github.com/microsoft/playwright

⑧ Bombadil｜随机交互与异常测试

https://github.com/antithesishq/bombadil

五、关键逻辑验证

⑨ TLA+｜复杂系统建模与验证

https://github.com/tlaplus/tlaplus

⑩ Lean｜数学证明与算法验证

https://github.com/leanprover/lean4

不建议大家一口气全部安装。

直接把这条推文发给你的 Muse、Claude Code 或者 Codex，再复制下面这段提示词：

「逐一阅读以上 10 个 GitHub 项目的官方文档，结合我当前的项目、开发环境和历史错误记录，判断哪些工具适合我。

优先解决重复犯错、上下文丢失、无效返工和缺少自动验收的问题。

区分可以直接安装的工具、只能借鉴的工作流以及当前不需要的项目。

给出优先级、实施方案和预期效果，等我确认后逐步配置，并通过实际测试验证效果。」

## 相关页面

- [[sources/xuliang-poteto-software-factory-10-github-projects]]
- [[sources/jackmudr-poteto-software-factory-3127-prs]]
- [[sources/emberbuilds8-poteto-software-factory-7-repos]]
