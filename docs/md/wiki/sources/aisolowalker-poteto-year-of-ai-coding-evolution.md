---
title: "土豆姐这一年的 AI 编程三步进化：从 deepcoding 到只留 3 个决策技能"
date: "2027-01-01"
source: "X/Twitter"
author: "特立独行 (@Ai_SoloWalker)"
url: "https://x.com/Ai_SoloWalker/status/2138679308743004548"
---

# 土豆姐这一年的 AI 编程三步进化：从 deepcoding 到只留 3 个决策技能

> 汇总土豆姐（@poteto）这一年的 AI 编程演进：第一阶段把随便聊聊变成工程（deepcoding、Coding is Dead，开源 brainmaxxing/noodle/how）；第二阶段验证为王（自动验证放第一、7 层确定性清单、Grok Bot 五条铁律）；第三阶段极端左移，只留 3 个决策技能，全队只有 Lander 能写主分支，7 天 5,386 次提交仅回滚 3 次。附全部原帖与 GitHub 链接。

<!-- more -->

全网都在抄土豆姐 @poteto 的提示词和技能包，结果她自己把规则几乎全删了，只留 3 个。

然后带着 AI，7 天干了 5,386 次代码提交，只翻车 3 次，检查耗时从 22 分钟压到 2 分半。

别再背零散咒语了。她这一年把 AI 编程和 Bot 玩透的三步进化，连带所有原帖和 GitHub 仓库，直接看这篇就够。

第一阶段：把随便聊聊变成工程

最早大家用 AI 写代码全靠碰运气，做原型很爽，上项目就崩。她写了 deepcoding 和 Coding is Dead，直接点醒整个圈子：AI 写不好不是模型笨，是你没把上下文和规格前置。

deepcoding 原帖：https://x.com/poteto/status/2014257661035094246

Coding is Dead 原帖：https://x.com/poteto/status/2014823103239749881

顺手开源了三个当年超火的工具，帮无数人完成了 AI 工程启蒙：

brainmaxxing（持久记忆库，解决跨窗口失忆）：https://github.com/poteto/brainmaxxing

noodle（用 skills 编排 Agent）：https://github.com/poteto/noodle

- how（进陌生项目先让 AI 讲透架构）：https://github.com/poteto/how

第二阶段：验证为王，让环境自己拦错

跑顺之后她抓住了真正的提效密码：瓶颈从来不是 AI 写得不够快，而是验证跟不上。

自动验证放第一：在 Loops You Can Trust 和 pstack 指南里说得很透，截图、视频、跑通测试才是交付标准，AI 嘴上说改好了不算数。

 Loops You Can Trust：https://x.com/poteto/status/2069824386283319343

 pstack 指南：https://x.com/poteto/status/2094457600259842065

 验证示例仓：https://github.com/poteto/verification-skill-example

7 层确定性清单：能靠代码结构、类型、自定义 lint、测试、形式化验证和 CI 卡死的，全放前面；提示词和人工审查留到最后一层，既省 token 又稳质量。

 All Code Is Slop 演讲：https://x.com/poteto/status/2121673563489140863

 7 层清单原帖：https://x.com/poteto/status/2130046873268334977

Grok Bot 五条铁律：先分清目标和过程；一个 Bot 只干一件事；写死绝对不做什么；砍掉无用工具省 token；用真实输入输出验收，没事别出声。

  Grok Bot 攻略：https://x.com/poteto/status/2123159537016533493

第三阶段：极端左移，只留 3 个决策技能

到了最新阶段，她把这套玩法打磨成了完全体：

技能砍到极致：新项目不再堆厚手册，只留 3 个管决策的技能（设计原则 / 项目目标 / 实证调研）。

每次纠偏都直接左移写进代码和 lint，让错误从根上写不出来。

3 个核心技能：https://x.com/poteto/status/2137630422595231887

左移思路：https://x.com/poteto/status/2134680206749352047

职责彻底拆开：研究、开发、压性能、合主分支完全独立，全队只有 Lander 能写主分支，这才跑出 7 天 5,386 次提交仅回滚 3 次的效率。

最新组织架构图：https://x.com/poteto/status/2138126085673914706

人只管最高价值的事：最新试的高置信度核实提示词，专门逼协调者上报前先自己查实；她自己只抓方向拍板和随机抽查代码。

核实提示词：https://x.com/poteto/status/2138460115108057535

从手把手教 AI 写代码，到搭出一套自己会验证、会拦截、会控速的系统——这套进化路线，基本就是普通人用好 AI 和 Bot 的最优解。

> new prompt i'm trying
>
> "do you have high conviction in your recommendations? would you be willing to risk your life for these decisions?"
>
> — lauren (@poteto)，[原帖](https://x.com/poteto/status/2138460115108057535)

[video](https://video.twimg.com/amplify_video/2138679254653284352/vid/avc1/720x960/oxziXuMtY_l6ld6W.mp4?tag=29)

@poteto 这套心法不限工具，不管你主用 Muse、Dot 还是 Grok Bot 全都能直接套。

说白了就一句话：别指望靠几千字提示词管住 AI，把重复踩的坑固化成硬规则，省一半额度还稳得多。

## 相关页面

- [[sources/poteto-3-elemental-agent-skills-2027]]
- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/tanghulu188-poteto-brainmaxxing-claude-code-memory]]
