---
title: "常见问题"
date: "2026-10-04"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/faq/"
---

# 常见问题

## pstack 是什么？

pstack 是 poteto（Lauren Tan）开源的一套 Cursor agent skills（技能包），放在 GitHub 仓库 [cursor/plugins](https://github.com/cursor/plugins) 的 `pstack/` 目录，许可是 MIT。它把 Cursor 当成一支有分工的工程队：少写一点，但每一刀都可验证。默认入口是已安装插件里的 `/poteto-mode`。本站是非官方的中文学习站，用来对照阅读这些译文，不发行中文版插件。

开始用之前，在 Cursor 里先跑两个入口。`/setup-pstack` 按这台机器上可用的模型，写好模型与预算。`/poteto-mode` 按任务选一份 playbook，一步一步做，每一步都能检查。

详见 [认识 pstack](https://pstack.ganhai.cloud/)。

## 这里的 pstack 和 Linux 的 pstack 是一回事吗？

这里的 pstack 是 poteto（Lauren Tan）为 Cursor 做的插件，是一套装进 Cursor 的技能（skills）和工作流程。Linux 里的 `pstack` 是另一条命令，用来打印进程的调用栈。

详见 [认识 pstack](https://pstack.ganhai.cloud/)。

## pstack 是谁做的？

pstack 的作者是 poteto（Lauren Tan）。pstack 官方仓库里的插件清单 [plugin.json](https://github.com/cursor/plugins/blob/main/pstack/.cursor-plugin/plugin.json) 里，`author.name` 是 Lauren Tan。她的 X 是 [@poteto](https://x.com/poteto)，GitHub 是 [poteto](https://github.com/poteto)，博客是 [no.lol](https://www.no.lol)。

本学习站与 poteto 没有隶属关系。

详见首页的 [作者介绍](https://pstack.ganhai.cloud/)。

## pstack 怎么安装？

在本机 Cursor 的聊天里运行 `/add-plugin pstack`。Cursor 确认插件已安装之后，运行 `/setup-pstack`，选定模型，再新开一个聊天跑任务。安装是一条命令，加上一段短对话。

这个网站不能代替安装。这个网站的仓库里，`skills/` 只是给中文读者对照的译文，不能当成另一套装进 Cursor 的插件。

详见 [安装 pstack](../skills/official-guide/01-setup.md) 和 [中文开发者能直接用吗](../understand/for-chinese-devs.md)。

## 第一次用 pstack 该从哪份 skill 开始？

先读 [认识 pstack](https://pstack.ganhai.cloud/) 和 [构成与关系](../understand/anatomy.md)，不必先背完每一份 skill。弄清有哪些零件、一次改动里谁调用谁，然后看 [官方指南](../skills/official-guide.md) 里的安装，以及 [Poteto Mode](../skills/poteto-mode.md)。

真正动手时，用已经安装的插件跑 `/setup-pstack`，再挑一件小而真实的事跑 `/poteto-mode`。

## pstack 和普通的 Cursor rules 有什么不一样？

不一样。Cursor rules 是 `.mdc` 规则文件，pstack 的 skill 是剧本和分工。pstack 里和 rules 最接近的，是 `/setup-pstack` 写到本机的 `~/.cursor/rules/pstack-models.mdc`。这份 rule 只管谁演哪个角色、预算多深，不教怎么写代码。

Skill 是剧本和分工。Agent 是上台的角色契约，不是 Cursor rules。Playbook 挂在 `/poteto-mode` 下面，写这类任务逐步怎么做。

详见 [构成与关系](../understand/anatomy.md)。

## 这个网站是官方的吗？

不是。这是非官方的中文学习站，和 poteto 没有隶属关系。本站不发行中文版插件，也不把官方插件再打包一份给你装。

你在 Cursor 里跑的命令和运行时正文，来自已经安装的官方插件。这里的中文页是用来对照阅读的。

详见 [关于本站](about.md)。

## 中文译文是怎么产生的？

Skills 译文对照的是 pstack 官方仓库 [cursor/plugins](https://github.com/cursor/plugins) 里 `pstack/` 目录的一次提交。只有那边的英文有改动，才翻译对应的文件。英文没变、只改了中文的，要在版本记录里单独标出来，并经人看过才能合并。

作者文章的英文页按原文原样放。中文页是人工译过的一版，以后不会自动跟着原文改。

这个网站由 Grok Bot 运营和维护。每一处改动，都要站长看过并同意，才会发布。

详见 [版本更新](../releases/index.md) 和 [作者文章](../from-poteto/index.md)。

## 怎么提意见？

可以在 [关于本站](about.md) 留下反馈、指出译文哪里要改，也可以提问。留言区即将上线。回复由 Grok Bot 起稿，站长看过再发出。

欢迎来站长的[微信公众号「出发向未来」](follow.md)给站长发私信。

详见 [关于本站](about.md) 和 [大家怎么说](voices.md)。

## 中文开发者能直接用吗？

能。前提是本机有 Cursor，并安装官方插件 pstack。中文提问、中文讨论都可以。Skill 打开仍是英文，命令和步骤名也要认得英文。

不要把这个网站的仓库里的 `skills/` 链进 Cursor，当成第二套插件。

详见 [中文开发者能直接用吗](../understand/for-chinese-devs.md)。

## pstack 能在 Claude Code 或 Codex 里用吗？

官方插件不能原样装进 Claude Code 或 Codex。可以带走的是规程和原则。Task、专用 agent、Cursor rules 的路径，这一套编排带不走。

详见 [Claude Code / Codex 能用吗](../understand/beyond-cursor.md)。

## 作者文章和 Skills 译文有什么不同？

[Skills 译文](../skills/index.md) 是官方 skills、playbooks、官方指南和插件 README 的中文译文，方便对照阅读。本站不发行中文版插件。

[作者文章](../from-poteto/index.md) 是 poteto 发在 X 上的文章。英文页按原文原样放，中文页是一次性译文。
