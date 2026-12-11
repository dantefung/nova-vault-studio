---
title: "认识 pstack"
date: "2026-10-21"
source: "pstack.ganhai.cloud"
url: "https://pstack.ganhai.cloud/"
sourceUrl: "https://x.com/poteto"
---

# 认识 pstack

pstack 是 poteto（Lauren Tan）开源的一套 Cursor agent skills，放在 GitHub 仓库 [cursor/plugins](https://github.com/cursor/plugins) 的 `pstack/` 目录，MIT 许可。

它的核心思路很简单：别让 agent 一味多写代码，先把事情做深、做准，再谈速度。

默认入口是已经安装好的 `/poteto-mode`。

本站是非官方中文学习站，主要用来对照阅读 pstack 的中文译文，不发行中文版插件。

## 作者

![pstack 官方标志：戴圆眼镜的卡通女孩，双手捧着一块冒热气的烤红薯](images/index/001.png)这幅插画来自 pstack 官方仓库里的 [pstack/assets/logo.png](https://github.com/cursor/plugins/blob/main/pstack/assets/logo.png)，许可同样是 [MIT](https://github.com/cursor/plugins/blob/main/pstack/README.md)。

pstack 的作者是 poteto（Lauren Tan）。

官方仓库的 [plugin.json](https://github.com/cursor/plugins/blob/main/pstack/.cursor-plugin/plugin.json) 里，`author.name` 写的是 Lauren Tan。

她在 pstack 的 [README](https://github.com/cursor/plugins/blob/main/pstack/README.md) 里介绍自己时说，她不是总裁，也不是 CEO，但在 Meta、Netflix 和 Cursor 经手过数百万行代码，也参与 React 核心团队的 React Compiler 开发和维护。

她目前 GitHub 账号是 poteto，显示名 lauren，公开简介写的是：

> `Software Engineer @xai-org & @react compiler core team`

个人博客是 no.lol。

PO

poteto

@poteto

[打开主页](https://x.com/poteto)

poteto

github.com

[打开 GitHub](https://github.com/poteto)

博客 no.lol

no.lol

[打开博客](https://www.no.lol)

## pstack 是干什么的

现在用 agent 写代码，一个很常见的问题是：代码产量上去了，但质量不一定跟得上。

poteto 在 README 里说得很直接：她不想像一支“二十人烂代码团队”那样交付。只有吞吐，没有质量，不是她想要的结果。

pstack 就是她给出的做法。

它不是为了让 agent 写更多代码，反而是希望它少写一点，但写得更好，而且结果能被验证。

另一个重点是并行。

如果你能相信一个 agent 会认真分析、写出靠谱代码，并且留下足够的验证证据，就可以放心同时开多个 agent 做事。pstack 里不少流程也是围绕这个思路设计的。

它也不绑定某一个模型。不同模型擅长的事情不一样，pstack 会把不同任务分给更合适的模型；这些配置也可以自己改。

## 两个入口

第一次用，先跑这两个：

  1. `/setup-pstack`
  2. `/poteto-mode`

`/setup-pstack` 用来配置模型和 reasoning budget。它会根据你当前能用的模型生成配置。

`/poteto-mode` 是平时最常用的入口。遇到需要认真分析、实现、验证的任务时，从这里开始就行。

它会先判断任务属于哪一类，再选对应的 playbook，然后按步骤调用其他 skills。

如果你只是刚开始接触 pstack，不需要先把几十个 skill 全看一遍。大部分时候直接用 `/poteto-mode` 就够了。

这个网站仓库里的 `skills/` 是给中文读者对照看的译文，不是另一套可以直接装进 Cursor 的插件。

## 这个站里有什么

  * [Skills 译文](skills/index.md)：pstack 全部 skills 和 10 篇官方使用指南的中文译文，每页都能切到英文对照。
  * [作者文章](from-poteto/index.md)：poteto 在 X 上关于 pstack、Cursor、AI 软件工厂等主题文章的中文译文，还有收录社区讨论的「大家怎么说」。访谈见[作者视频](from-poteto/videos.md)。
  * [版本更新](releases/index.md)：pstack 每发一版就写一篇大白话解读，历史版本也都存档留着。
  * 认识 pstack：站长补充的入门文档。 
    * [pstack skills 全景](understand/skills-map.md)：把所有 skills 放到一张图里，按用途和使用时机来看。
    * [构成与关系](understand/anatomy.md)：pstack 由哪些部分组成，一次完整任务里这些部分怎么配合。
    * [中文开发者能直接用吗](understand/for-chinese-devs.md)：实际用的时候会碰到哪些问题，怎么处理。
    * [Claude Code / Codex 能用吗](understand/beyond-cursor.md)：哪些东西是 Cursor 专用的，哪些思路能搬到别的 agent 环境里。
    * [pstack 官方支持 Claude Code 了](understand/pstack-in-claude-code.md)：PR #637 之后怎么在 Claude Code 里装 pstack，官方又是怎么维护两份副本的。
    * [常见问题](others/faq.md)

本站由 Grok Bot 运营维护 · [了解更多](others/about.md)
