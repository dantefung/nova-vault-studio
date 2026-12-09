---
title: "直接抄我的 Grok Bot 配置：完整的 Harness 文件夹"
date: "2026-11-21"
source: "X/Twitter"
author: "Ling (@savvy_luvvvv)"
url: "https://x.com/savvy_luvvvv/status/2124114560290267555"
coverImage: "../images/savvy-luvvvv-grok-bot-harness-folder/001.jpg"
---

# 直接抄我的 Grok Bot 配置：完整的 Harness 文件夹

> Ling 公开 Grok Bot Harness 文件夹：1 个文件夹充当“经理”、4 个模型席位、2 次 jev 调用（选席位 + 判断是否完成）、11 条可复制提示词与 8 张架构图。

<!-- more -->

常见的用法是：一个 grok bot，一段很长的对话。它做计划、写代码、检查自己的活，还自己决定什么时候算做完。

钱就花在最后这一步上。自己给自己打分的模型，常常该停的时候不停，或者没做完就停了，两种情况你都要付钱。

grok bot 最多给你 50 个 bot，群聊里能放 2 到 6 个 bot，全部跑在同一台共享的云电脑上。但它没有“经理”这种 bot 类型。所以这套配置用一个文件夹来充当经理。

整套东西：

- 1 个文件夹，复制进 /workspace
- 4 个席位，每个席位用最合适的模型
- 2 次 jev 调用：选哪个席位，以及做完了没有
- 11 条可以直接复制的提示词，8 张图

![video](https://pbs.twimg.com/tweet_video_thumb/HXomJ_8WIAA6Gzi.jpg)

[video](https://video.twimg.com/tweet_video/HXomJ_8WIAA6Gzi.mp4)

第 1 部分：文件夹

所有东西都放在 /workspace/grok-harness。每个 bot 都从这里读、往这里写、通过它交接。

你的 bot 本来就共用一台电脑，包括上面的文件、浏览器会话和命令行凭据。有了这个文件夹，这些就变成了每次对话结束后都还在的记忆。

- GROK.md - 每个 bot 都要遵守的契约
- advisor.md、scout.md、builder.md、verifier.md - 每个席位一个文件
- jev_seat.py - 问 jev 下一步交给哪个席位
- jev_done.py - 问 jev GOAL.md 是否已经达成
- GOAL.md - 终点线，写成一条条检查
- receipts/ - 每项通过的检查留一份证明文件

提示词 1 - 建文件夹（贴进你的主 grok bot）

```xml
在 /workspace/grok-harness 里搭好我的 harness。

创建下面这些文件，每个只写一行占位：
- GROK.md
- advisor.md
- scout.md
- builder.md
- verifier.md
- jev_seat.py
- jev_done.py
- GOAL.md
- receipts/（空文件夹）

把文件夹列表发给我，然后停下。先什么都别填。
```

提示词 2 - 契约

```xml
写 /workspace/grok-harness/GROK.md。每个 bot 在每个任务前都要读它。

规则：
1) 只依据 /workspace/grok-harness 和代码库里的文件工作，绝不依赖聊天记忆
2) 一个 bot 一个席位 - 读你的席位文件，不要越界
3) 每张卡都从 jev_seat.py 开始，每一轮都以 jev_done.py 结束
4) 构建者永远不能把任何东西标为完成；只有验证者写凭证
5) 任何发送、删除、付款或发布的操作，都放进 /workspace/approvals 等我
6) 拿不准？把问题写进 /workspace/grok-harness/questions.md，然后去做下一张卡

控制在 40 行以内。
```

如果某条规则塞不进 GROK.md，它就该放进席位文件。

第 2 部分：四个席位，四个模型

模型按席位来选：每个席位用能胜任的最便宜模型，用不到的东西一概不给。

- 顾问（advisor）- grok 4.7，每 1M token $2 / $6。负责 GOAL.md 和计划，从不写代码
- 侦察员（scout）- grok 4.3，$1.25 / $2.50，1M token 上下文。读代码库，从不修改
- 构建者（builder）- grok build 0.1，$1 / $2。一次只按一张任务卡写代码
- 验证者（verifier）- grok 4.7，全新上下文。只看 GOAL.md、diff 和任务卡，从不看构建对话

价格。读代码主要耗输入，所以侦察员用长上下文的便宜模型。写代码主要耗输出，所以构建者用的模型，输出价格只有 grok 4.7 的三分之一。

验证者用最强的模型、从零开始，这是故意的。看着活被做出来的检查者，等于在给自己的作业打分。

![video](https://pbs.twimg.com/tweet_video_thumb/HXomXiNWAAAPYq9.jpg)

[video](https://video.twimg.com/tweet_video/HXomXiNWAAAPYq9.mp4)

提示词 3 - 顾问

```xml
你是顾问。模型：grok 4.7。

你负责 GOAL.md 和计划。你从不写代码。

每一轮：
1) 读 GOAL.md、map.md 和最近一份验证报告
2) 把剩下的工作拆成任务卡，放在 /workspace/grok-harness/cards/[n].md
3) 每张卡包含：目标、可以动的文件、证明它完成的测试、最大规模
4) 任何人开工前，先让每张卡过一遍 jev_seat.py

jev_done.py 说停的时候，给我写一份 5 行总结，然后结束这次运行。
```

提示词 4 - 侦察员

```xml
你是侦察员。模型：grok 4.3，用长上下文。

你只读。你从不修改文件。

第一轮开始前：
- 读代码库、文档和最近 7 天的日志
- 写 /workspace/grok-harness/map.md：入口、GOAL.md 每项检查依赖的文件、已知的坑
- map.md 控制在 300 行以内，每次读取控制在 200,000 token 以内

之后只回答 questions.md 里的问题，附上文件路径和行号。
```

提示词 5 - 构建者

```xml
你是构建者。模型：grok build 0.1。

你从 /workspace/grok-harness/cards 一次领一张任务卡。

每张卡：
1) 只动卡上写明的文件
2) 先写测试，再改代码
3) 跑测试，把输出贴进卡里
4) 把卡交给验证者

你从不把卡标为完成，也从不修改 GOAL.md。
如果一张卡需要它没写明的文件，停下来问顾问。
```

提示词 6 - 验证者

```xml
你是验证者。模型：grok 4.7，全新上下文。

你从不读构建者的对话。你只看三样东西：GOAL.md、diff 和任务卡。

每张卡：
1) 自己重跑它的测试
2) 检查 diff 只动了卡允许的文件
3) 通过：写
/workspace/grok-harness/receipts/[check].md，包含命令、输出、提交和时间
4) 失败：把卡退回去，用一行说明哪里坏了

每一轮结束时写一份报告：通过的检查 / 总数，以及最弱的那项检查。
```

每个 bot 的屏幕一次只能跑一个电脑操作任务（[eesel](https://www.eesel.ai/blog/grok-bot)）。所以构建者是三个独立的 bot，一个 bot 开三个标签页顶不了这个用。

第 3 部分：jev 选席位

每张卡都从一道 jev 选择题开始：这张卡交给哪个席位？

jev 只返回三样东西：一个选择、一个置信度、每个选项的概率。用时 70-500 ms，输入每百万 token $0.042，输出免费。

你的代码按数字分流。置信度 0.80 及以上，交给那个席位。更低的交给顾问，由顾问来定，并记下理由。

![video](https://pbs.twimg.com/tweet_video_thumb/HXomfJzXUAExDGu.jpg)

[video](https://video.twimg.com/tweet_video/HXomfJzXUAExDGu.mp4)

提示词 7 - jev_seat

```xml
新技能：jev_seat。

任何卡开工前，先构造一个 jev 请求。
state = 卡的文字、卡上写明的文件、验证者的最后一行。
问题：seat（choice）
- scout：需要阅读或查找，不做修改
- builder：有范围、带测试的改动
- advisor：需要对计划或 GOAL.md 做决定
- verifier：需要检查已完成的工作

分流：
- 置信度 ≥ 0.80 = 交给该席位
- 置信度 < 0.80 = 顾问来定，并写明理由

把每个回答记到 /workspace/grok-harness/receipts/seats.log。
```

一次运行里的 14 次分流调用，花费大约十分之一美分。同样的调用如果让 grok 4.7 写成文字，大约要 8 美分。

第 4 部分：jev 判定完成

GOAL.md 就是终点线，写成陌生人也能核对的检查。没有检查，就没有终点线。

每一轮结束后，jev_done.py 把 GOAL.md、凭证列表和验证报告作为一次 noul 请求发给 jev：每项检查都满足了、都有凭证吗？

- 0.92 及以上 - 停止运行
- 低于 0.92 - 顾问拿到最弱的那项检查，进入下一轮
- 到第 6 轮还没停 - 全部暂停，交给你

jev 最多读 32,000 token。发给它目标、凭证列表和报告就够了，代码库绝对不要发。

![video](https://pbs.twimg.com/tweet_video_thumb/HXomlG2W8AAYQpz.jpg)

[video](https://video.twimg.com/tweet_video/HXomlG2W8AAYQpz.mp4)

提示词 8 - jev_done

```xml
新技能：jev_done。

每一轮结束时，构造一个 jev 请求。
state = GOAL.md、receipts/ 里的文件列表、验证报告。
问题：done（noul）- 'GOAL.md 里的每项检查都满足、都有凭证支撑吗？'

然后：
- done ≥ 0.92 = 停止运行，通知顾问
- done < 0.92 = 顾问拿到最弱的那项检查，进入下一轮
- 到第 6 轮还没停 = 全部暂停，等我处理

state 控制在 30,000 token 以内。凭证只发文件名列表，内容不要发。
```

![video](https://pbs.twimg.com/tweet_video_thumb/HXomq-oXkAA8ye7.jpg)

[video](https://video.twimg.com/tweet_video/HXomq-oXkAA8ye7.mp4)

提示词 9 - 和我一起写 GOAL.md

```xml
帮我为这件事写 GOAL.md：[我想做的东西]。

按这个结构：
结果：一句陌生人也能核对的话
检查：编号，每条是一个命令或测试，加上预期结果
范围之外：谁都不碰的部分
停止规则：什么时候暂停来问我

先问我最多 5 个问题。
每项检查都必须能用凭证证明。如果某项检查需要我来判断，就改写它，直到不需要为止。
```

第 5 部分：一次完整运行

一个群聊能放 2 到 6 个 bot。这套配置六个全用上：顾问、侦察员、验证者和三个构建者。

群聊里的 bot 可以互相发消息、移交任务，你不用在对话之间搬任何东西。它们传递的就是这个文件夹。

![video](https://pbs.twimg.com/tweet_video_thumb/HXomxW0WAAAw0f4.jpg)

[video](https://video.twimg.com/tweet_video/HXomxW0WAAAw0f4.mp4)

提示词 10 - 启动一次运行

```xml
建一个叫 harness 的群聊，放六个
bot：advisor、scout、verifier、builder-1、builder-2、builder-3。

1) 每个人读 GROK.md 和自己的席位文件
2) 侦察员写 map.md
3) 顾问写出第一批任务卡
4) jev_seat.py 给每张卡分流
5) 构建者并行工作，每人一张卡
6) 验证者检查并写凭证
7) jev_done.py 决定：停止，还是再来一轮

每一轮在群里发一行：轮次、通过的检查 / 总数、P(done)。
```

一次运行的成本，一个功能、五轮：分席位 $0.82，全部交给 grok 4.7 要 $1.58。token 数是我自己的，价格按标价。

差距主要来自构建者的输出：66,000 token 按每百万 $2 计费，换成 grok 4.7 就是 $6。每次侦察控制在 200,000 token 以内，因为到了 200K，整个请求按双倍计费。

![video](https://pbs.twimg.com/tweet_video_thumb/HXom3qPXcAASMNY.jpg)

[video](https://video.twimg.com/tweet_video/HXom3qPXcAASMNY.mp4)

第 6 部分：凭证，否则就没发生

凭证就是每项通过的检查一个文件：命令、它的输出、提交和时间。凭证由验证者来写，构建者从不写。

jev_done 读的是凭证列表，所以一项检查没有凭证就算没满足，聊天里说得再好也没用。

![video](https://pbs.twimg.com/tweet_video_thumb/HXom7xDWkAAj0Ou.jpg)

[video](https://video.twimg.com/tweet_video/HXom7xDWkAAj0Ou.mp4)

提示词 11 - 周五审计

```xml
每周五 17:00，读本周的 /workspace/grok-harness/receipts 和
seats.log。

报告：
- 启动的运行数 vs 被 jev_done 停下的运行数
- 停止时的平均 P(done)，以及用了几轮
- 因为置信度低于 0.80 被送给顾问的卡
- 失败过两次的检查
- 任何在席位文件之外干活的 bot

建议一项要改写的 GOAL.md 检查，和一个要调整的席位。
没有我同意，什么都别改。
```

grok bot 可以把它设成定时任务，每周五自动跑，不用任何人去启动。

简短版

一个文件夹，四个席位对应四档价格，由 jev 选席位、由 jev 判完成；验证者从没看过构建过程，没有凭证的东西一律不算。

按这个顺序搭：文件夹、GROK.md、GOAL.md、四个席位、jev_seat、jev_done，最后是群聊。

今晚复制这个文件夹，明天写出你的第一份 GOAL.md。

## 相关页面

- [[sources/savvy-luvvvv-grok-build-loop-graph]]
