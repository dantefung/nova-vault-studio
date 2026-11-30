---
title: "管四（@guansi）：Orca 试用半天——PC 端仍离不开 VS Code，但移动端看到了「大副」式调度方向"
date: "2026-11-17"
source: "X/Twitter"
author: "管四 (@guansi)"
url: "https://x.com/guansi/status/2111290004454699455"
---

# 管四（@guansi）：Orca 试用半天——PC 端仍离不开 VS Code，但移动端看到了「大副」式调度方向

> 非技术背景视角的 Orca 体验：满意点是手机与 PC 同步（出门不用开远程桌面，直接看任务、续对话、切 Agent）、多 Agent 切换流畅、能直观看五小时/每周额度；不满意点是 PC 端开发体验仍不如 VS Code（Diff、Markdown 预览、手工改文件后让 Agent 迭代）。关键观察：写代码方式已从「自己写」变成「给 Agent 分任务、审结果、处理异常」，任务拆解和调度都开始交给 Opus，作者称之为「大副」。手机是否够用取决于任务类型——复杂审查/架构适合 PC，看进度/回答问题/定下一步手机够。

<!-- more -->

今天试了一下 很多朋友推荐的 Orca，一个多智能体管理和调度平台。它可以同时管理 Claude Code、Codex、Grok 等多个 Agent，也可以让一个 Agent 调度其他 Agent 干活。

用了半天，整体感觉还不错。

最让我满意的是手机和 PC 之间的同步。以前出门想看看家里电脑上的 Agent 干得怎么样，还得打开远程桌面，在手机上费劲地操作电脑。现在直接打开 Orca，就能查看任务、继续对话、切换 Agent，方便多了。

另外，多 Agent 之间的切换也比较流畅，还能直观看到不同 Agent 的使用额度，尤其是五小时、每周额度还剩多少。对于我这种经常把 Claude 和 Codex 额度用光的人来说，这个功能相当实用。

不过，用下来也发现一些问题。

我平时主要在 VS Code 里使用 Claude Code、Codex 和 Kilo Code。习惯了以后，感觉比单纯的 CLI 舒服得多。比如直接查看代码 Diff，点击链接预览 Markdown，在编辑和预览之间切换，自己修改文件，再让 Agent 接着迭代。

Orca 虽然也提供了编辑器、Diff 和文件预览等功能，但实际操作起来，我还是觉得 VS Code 更顺手。

而且现在 VS Code 装上几个插件，已经能很方便地切换不同 Agent。尤其是 Opus 5.5 足够强，我直接让它调用 Codex、Kilo、Kimi 等 CLI Agent，就能完成相当复杂的多智能体协作。

所以，单论 PC 上的开发体验，Orca 暂时还没有让我放弃 VS Code 的理由。

但它的移动端让我看到了另一个方向。

仔细想想，我现在写代码的方式已经和一年前完全不同了。以前大部分时间都在自己写代码，现在越来越多的时间是在给 Agent 分配任务、审查结果、处理异常。甚至连任务拆解和调度其他 Agent，都开始交给 Opus 了。我称之为大副。

这种情况下，我真的还需要一直坐在电脑前面吗？

复杂的代码审查和架构调整，当然还是 PC 更合适。但如果只是看看任务进度、回答 Agent 的问题、决定下一步怎么干，手机完全够用了。

Orca 不是唯一看到这个方向的产品。Claude Code、Codex 等也已经开始提供移动端远程控制能力。这个市场的竞争，其实已经开始了。

我觉得未来几个月，这类工具很可能迎来一轮快速迭代。

谁能把 PC 上的深度开发和手机上的多 Agent 调度真正打通，谁就有机会抢先占领这个市场。

不过，对 Orca 这样的第三方平台来说，还有个挺现实的问题：如果将来 Claude Code 和 Codex 自己把移动端体验做得足够好了，用户还有多大必要再装一个 Orca？

挺期待接下来几个月，这帮厂商能把 Agent 的交互方式折腾成什么样。

## 相关页面

- [[sources/liuxiaopai-orca-worktree-first]]
- [[sources/meow-orca-multi-agent-orchestration-architecture]]
- [[sources/copperforge-orca-10-advanced-plays]]
