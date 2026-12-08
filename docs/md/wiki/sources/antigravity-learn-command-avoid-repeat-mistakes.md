---
title: "Antigravity 的 /learn：同一个坑别让 agent 踩第二次"
date: "2026-12-08"
source: "微信公众号"
author: "dev4linux"
url: "https://mp.weixin.qq.com/s/ITMxrdZN33Hw48imLefVIA"
coverImage: "../images/antigravity-learn-command/001.jpg"
---

# Antigravity 的 /learn：同一个坑别让 agent 踩第二次

> 做完一轮 Antigravity 任务后，可以执行一次 `/learn`。agent 会回头看这次对话，把你纠正它的地方整理成规则或技能。你批准后它才保存，下次开新对话会自动带上。

<!-- more -->

做完一轮 Antigravity 任务后，可以执行一次 `/learn`。

agent 会回头看这次对话，把你纠正它的地方整理成规则或技能。你批准后它才保存，下次开新对话会自动带上。

## 1. 为什么要执行 /learn

新开一个对话，带不上上次纠正过它的地方。

比如你花了二十分钟告诉它，这个项目跑测试必须加某个参数。对话一结束，这件事就没了。下次开新对话，它还会犯同样的错。

除非把这件事写下来，存成一条规则或一个技能。`/learn` 就是让 agent 自己来写。

## 2. 最简单的用法

在输入框里输入 `/learn`，后面什么都不用加。

具体来说，它会做四件事：

1. 找教训。翻你说过「不对」「换个办法」「失败了」的地方，对比失败的尝试和最后的解法，找出关键的那一步。
2. 分类。一句话能说清的约束，存成规则（rule）；一套多步的做法，存成技能（skill）。
3. 能改旧的就不新建。已有的规则或技能过时了，它在原文件上改，不另起一份重复的。
4. 先写提案。它不会直接改你的配置文件，而是先拿一份提案给你看。

![示意图](../images/antigravity-learn-command/001.jpg)

一个界面布局来回改了五遍，或者一个多步流程折腾了一个小时才跑通，这类任务结束后适合执行 `/learn`。

如果这次对话里没什么值得记的，它会直接说没有，不会硬凑一条。

`/learn` 在 App、CLI 和编辑器插件里都能用。

## 3. 直接告诉它记什么

如果你已经知道要记哪条，可以直接写在命令后面：

```text
/learn 这个仓库里跑 vitest 一律加 --pool=forks
/learn 把刚才用的数据库事务重试写法存成项目规则
```

英文原句：`/learn always run vitest with --pool=forks in this repo`；`/learn save the database transaction retry pattern we just used as a project rule`

这样它会跳过「找教训」那一步，直接分类，并决定存放位置。

## 4. 存项目级还是全局

规则和技能都分两种范围。只管当前项目的，存在项目文件夹里；所有项目都生效的，存在你电脑的用户目录下。

![示意图](../images/antigravity-learn-command/002.jpg)

- 规则：`AGENTS.md`、`GEMINI.md` 这类文件每次对话都生效。放在 `rules/` 目录里的单条规则，满足触发条件才生效。
- 技能：平时不加载，用到时才读取，也能当成 `/技能名` 命令手动调用。

存在哪里由 agent 判断，并写在提案里。不同意的话，批准前改掉就行。

## 5. 批准前看这三点

`/learn` 写的提案文件叫 `learning_proposal.md`，里面写着三件事：存成规则还是技能、为什么、具体加哪几行。

你可以在提案上加评论，让它改范围、改措辞、换位置。只有你明确批准，它才会动文件。

批准前建议看三点：

1. 记下的是不是最终解法。改了五遍的布局，要存第五遍的结论，不是前四遍的弯路。
2. 范围是不是太大。只跟这个项目有关的，别存成全局规则。
3. 是不是一句话能说完。说得完的当规则，说不完的当技能。

全局规则越积越多，每个新对话都要读一遍，会多耗 token（模型处理文字的计量单位）。

Antigravity 给规则设了两道上限：单个规则文件最多 24 KB，所有始终生效的规则加起来最多 2 万 token。超出后，最大的几个规则文件会被换成一行简介，agent 需要时再去读全文。

11 月的一次更新还修过一个问题：`/learn` 会一直往 `GEMINI.md`、`AGENTS.md` 里追加，直到超过上限，文件结尾被截掉。现在它更新规则前会先查大小，快超了就建议压缩、拆分，或者挪进技能。

因此建议先存项目级，用一阵子觉得确实通用，再挪到全局。

## 6. 动手前先问清楚

`/learn` 用在任务结束之后，`/grill-me` 和 `/plan` 用在动手之前。

- `/grill-me`：让 agent 先面试你。它一次只问一个问题，每题给几个选项，推荐答案排第一，你也可以自己写。代码里查得到的，它自己去查，不会来问你。
- `/plan`：先摸清代码，再写一份实施计划（implementation plan）。你批准之前，它不改代码。

两个命令可以写在同一行，先面试，再出计划：

```text
/plan /grill-me 给收藏夹接口加上按用户限流
```

英文原句：`/plan /grill-me Add per-user rate limiting to the bookmarks API`

这样组合时，agent 问完问题会写出计划，然后停下来等你审。不管你平时的审核设置是什么，你批准之前它都不改代码。在 App 里点 Proceed 就是批准。

![示意图](../images/antigravity-learn-command/003.jpg)

动手前问清楚，后面少走弯路。剩下需要纠正的地方，再交给 `/learn` 记下来。

## 常见问题

**问：`/learn` 是这几天才出的新功能吗？**  
答：不是。Antigravity 更新日志里，11 月 13 日的 CLI 版本已经在修 `/learn` 的问题，说明它至少 11 月中旬就有了。`/plan /grill-me` 连着写的用法，7 月的更新日志里就出现过。

**问：它会不会自己乱改我的配置？**  
答：不会。它一定先出提案，你明确批准之后才创建或修改文件。

**问：在哪里能用？**  
答：App、CLI 和编辑器插件三处都能用。

建议从下一个折腾了半天的任务开始。收尾时执行一次 `/learn`，批准前看一眼它选的范围。

## 参考链接

- Antigravity 文档：Learn command（/learn）https://antigravity.google/docs/commands/learn
- Antigravity 文档：Grill me command（/grill-me）https://antigravity.google/docs/commands/grill-me
- Antigravity 文档：Plan（/plan）https://antigravity.google/docs/plan
- Antigravity 文档：Slash commands overview https://antigravity.google/docs/slash-commands
- Antigravity 文档：Rules（大小上限与 token 预算）https://antigravity.google/docs/rules
- Antigravity 更新日志（CLI v1.5.8，2026-11-13；CLI v1.1.4，2026-07-18）https://antigravity.google/docs/changelog
