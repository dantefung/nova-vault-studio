---
title: "陈成：How I work with Agents——我的 AI 编程与工作方法"
date: "2026-12-03"
source: "X/Twitter"
author: "陈成 (@chenchengpro)"
url: "https://x.com/chenchengpro/status/2128469422981750916"
---

# 陈成：How I work with Agents——我的 AI 编程与工作方法

> 作者（Mayoi 编辑器作者）纯手写的当下 AI 编程与工作方法长文。核心观点与实践：**几乎不挑模型与 Code Agent**——模型用 opus 5.5 / gemini 4 neon / qwen 4 / dsf / gpt 6.2 sol 按速度成本分场景，Code Agent 用 qodercli / claude code / codex / agy 模型在哪用哪；因为现在很少直接用 TUI，大部分任务只关心结果和需要人决策的中间点，过程文本/工具调用/思考已不重要。**ADE 用 Herdr core 驱动**（少开 Herdr app，只在需要时查看或接管）——用它调度稳、且走真实 TUI 避免 `claude -p` 消耗过快和 agy 封号；**编辑器用自写 Mayoi**，看 git/issue/PR、开 terminal 驱动 agent，支持 terminal background 设为 herdr core 让任务在 Herdr app 里出现，实现「任务执行与 UI 解耦」（作者称这是 ADE 必备能力）。**研发模式分场景**：简单改动直接执行；bug/小 feature 走 analyze then impl（找 root cause，多路径时让人决策）；大 feature/严肃项目走 design 模式（n 轮打磨设计再交给 AI）；然后 worktree 实施 → review → merge main/提 PR → `/loop` 盯 PR 到合并。**Review 分场景**：自己 vibe coding 不过 review；正式项目/拿不稳的走一轮或多轮，通常内置 `/code-review`，大 feature 走 deep review——删 6-8 个 subagent 按不同维度 review、汇总、区分 critical 与其他，通常只修 critical；PR 要求「证明做好了」，能可视化就可视化（推荐 orca 的 PR template）以降低 review 投入。整套从任务到合并全自动，作者只提任务、需要决策时工具来问，好处是减少注意力分散（同时开 n<10 个并行任务）。**每个项目配 coordinator**（类比 superagent / cursor projects / claude projects / firstmate），负责分配/续接任务、选研发模式、盯 PR CI 到合并；项目相关 loop/schedule/event 连接外部系统，遇新 PR/issue/crash 日志/用户反馈时让作者决策（提到 qoder 的 qbot 异曲同工）。最后加 **relay server** 把 iPhone/MBP/MacMini/Windows/VPS 串起来管理所有设备与其中的 code agent，可在手机上管任务、也可一个任务调起不同设备的不同 agent（如 feature 做完让 Windows 机器做兼容性验证）。

<!-- more -->

How I work with Agents

纯手写一篇，讲讲当下我的 AI 编程和工作方法。

模型和 agent 我基本啥都会用一些。模型用的比较多的是 opus 5.5、gemini 4 neon、qwen 4 和 dsf，以及 gpt 6.2 sol，出于速度和成本考虑，不同场景用不同的模型。code agent 也是，模型在哪就用啥，qodercli、claude code、codex 和 agy，完全不挑。

不挑 code agent 的原因在于，目前已经相对比较少直接用 tui。按现在模型的能力和并发的任务数，大部分任务都不太需要关心过程，只要关心结果和中间需要人做决策的部分。所以中间态的文本、调用了啥工具、做了啥思考，都已经不那么重要。

ADE 工具我用的 Herdr app，但也很少直接开 Herdr app 查看，而是通过 herdr core 来驱动任务，慢是慢点，但比较稳。然后只在需要时才上 Herdr app 看一眼，或者在需要人为接管时，上 Herdr app 来接管。用 herdr core 驱动 code agent 的原因，除了 herdr 很好的调度能力之外，还有是这种方式用的是 tui，和用户真实使用一个样，所以没有 claude -p 消耗过快和 agy 潜在封号的问题。

编辑器用自己写的 Mayoi。主要几个用途，看 git 记录、看 github issue 和 pr、开 terminal 驱动 code agent。注意 Mayoi 支持配 terminal background 为 herdr core，这样 terminal 任务就能出现在 Herdr app 里，同时让编辑器和 terminal 任务解耦，编辑器可以随便更新或关闭。感觉任务执行和 UI 解耦是现在 ADE 工具的必备能力。

用 AI 执行任务区分场景用不同的研发模式。最简单比如改个文案或者很确定的就执行；修 bug 或小 feature 走 analyze then impl 的模式，会要求找到 root cause，同时有多条路时让人来做决策；大 feature 或严肃项目会走 design 模式，交流 n 轮把 design 打磨清楚后再交给 ai 执行。然后 worktree 实施，之前不用 worktree 现在真香。然后走 review。然后走 merge main 或提 pr 。然后跑 /loop 盯 pr 直到被 merge 。

review 也区分场景。自己 vibe coding 的项目不过 review；正式项目或拿不稳的 implement 走一轮或多轮 review，通常会走 code agent 内置的 /code-review，大 feature 会走 deep review，删除 6-8 个 subagent 基于不同维度 review 然后汇总然后区分 critical 和其他，通常只会修 critical 的问题。

同时为了方便 review，pr 会需要证明自己把这件事做好了，能可视化的尽量可视化，方便人在 review 时可以尽量少的投入。比如 orca 的 pr template 就挺好。

注，以上从任务开始到被 merge 是自动的。我只做一件事，就是提任务。然后有需要做决策的地方，我的工具会自己来问我。这样的好处是，减少注意力分散，因为通常会开 n 个（n 小于 10）并行的任务。我之前是自己手动切，往往切到一个干了会之后会忘记之前有哪些需要等我接着做的，然后 Herdr 下的 session 越堆越多，哪个都不想关掉。

我会给每个项目配个 coordinator，类似之前比较火的 superagent、cursor projects、claude projects 和 firstmate，我理解都是一个东西。最早得知这个概念，应该是 9 月份 maka 的同学在和我说他正在做这个。我也是最近 11 月底才给自己的工具加上这个能力，真香。我大部分任务只能 coordinator 交流，他会分配任务或接着前面的任务继续，用合适的研发模式，帮我盯 pr 的 ci 直到被 merge。同时会有些项目相关的 loop / schedual / event 连接外部系统和信息，在有新 pr 或 issue 或 crash 日志或用户 feedback 等时，让我做决策。（注：qoder 刚发的 qbot 试了下也不错，感觉和 coordinator 模式异曲同工，推荐深度试试。）

我给这一套加了个 relay server，把 iphone、mbp、macmini、windows 和 vps 都串起来，管理所有设备和设备里的 code agent。一个好处是可以在手机上管理任务。另外，一个任务可以调起不同设备的不同 agent，比如一个 feature 开发完，需要做 windows 的兼容性验证，就可以开个子任务交给 windows 机器验证。

## 相关页面

- [[sources/chencheng-mayoi-fast-gpu-editor-for-agentic-era]]
- [[concepts/multi-agent-remote-control-layers]]
- [[sources/qizong007-paseo-vs-herdr-orca-t3code-selection]]
- [[concepts/agentic-architectures]]

## 相关页面

- [[agent-workflow-engineering]] — 本长文提炼出的 Agent 工作流工程概念页
