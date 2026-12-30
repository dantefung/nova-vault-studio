---
title: "土豆姐 3 个项目级 Skill 深度拆解：先定原则与标尺，再谈放权与盲测"
author: "鸭鸭 (@SilasThorne25)"
date: "2026-12-29"
source: "X (Twitter)"
url: "https://x.com/SilasThorne25/status/2137807153922441574"
tags: ["ai", "agent", "skill", "poteto", "工程实践"]
---

# 土豆姐 3 个项目级 Skill 深度拆解：先定原则与标尺，再谈放权与盲测

> **作者**：鸭鸭 (@SilasThorne25)  
> **原文链接**：https://x.com/SilasThorne25/status/2137807153922441574  
> **发布日期**：2026-12-29  
> **摘要**：土豆姐说，她新项目里天天用的就 3 个 Skill。看完我把自己囤的那一堆操作型 Skill 默默关掉了 😅 以前写 Skill，都是教 AI「遇到 X 按 123 步操作」，模型一升级，全过时。她点破的是：真正该写进去的，是你面对分叉时为什么选 A、为什么毙掉 B。 1️⃣ /design-principles，教 AI 替你做二选一 1 条原则顶 100 条死规则，长期有效，而且 GitHub 上抄不到。写「别动菜单栏」只解决...

---

> **引用推文**（lauren (@poteto) · https://x.com/poteto/status/2137630422595231887）：
>
> i've been enjoying using these 3 skills in my new project
>
> - /design-principles: durable principles that you use to make decisions
> - /project-goals: how do you measure success of the overall project and its subsystems?
> - /empirical-research: research new asks and ideas against your principles and skills, empirically checked
>
> i think in 2027 you will probably only need these 3 elemental ones so your agents can work more autonomously. you will need to stay in the loop in the beginning as you flesh these principles and goals out, but when you have enough, and you eval them, you will find that models become very capable at making decisions on your behalf

土豆姐说，她新项目里天天用的就 3 个 Skill。看完我把自己囤的那一堆操作型 Skill 默默关掉了 😅

以前写 Skill，都是教 AI「遇到 X 按 123 步操作」，模型一升级，全过时。她点破的是：真正该写进去的，是你面对分叉时为什么选 A、为什么毙掉 B。

1️⃣ /design-principles，教 AI 替你做二选一
1 条原则顶 100 条死规则，长期有效，而且 GitHub 上抄不到。写「别动菜单栏」只解决眼前 1 个问题；写成「每件事只留一个最顺手的入口」，以后要不要加高级标签页，AI 自己就能果断拒掉。
怎么抽？别对着空白文档编大词，从你过去真实拍板里反推，你砍过什么、毙过什么，里面藏着你的品味和底线。
直接甩给你的 Agent：「读一遍我最近 100 次提交记录或历史修改，找出我反复点头和反复否决的事。提炼成 5 条长期决策原则写进 /design-principles，每条必须附上对应的真实修改记录作证。」

2️⃣ /project-goals，给 AI 一把硬验收尺
对 AI 喊「把注册流程改顺一点」，它只能靠猜，然后扔给你来回返工审。把目标写死成「配置耗时从 3 分钟压到 1 分钟」，它就能自己改、自己测、自己跑到过关。
先定 1 个总数，比如新用户首日跑通核心功能的比例，今天 48%，目标 70%。再拆到每个子模块，注册上手 3 分钟压到 1 分钟、核心引擎每周报错 6 次降到 0 次、交付送达 94% 拉到 99.9%，每条线有清晰红线。最后先测出今天基线，别凭感觉说变好了。
直接甩给你的 Agent：「给这个项目定 1 个证明它跑通的总数，再给每个子模块各定 1 个衡量指标写进 /project-goals。先告诉我怎么自动测量，再把今天这组基线数字立刻测出来。」

3️⃣ /empirical-research，先拿证据再决定干不干
普通 AI 听到你脑子一热想加功能，只会顺着喊好主意这就写。装上这个，它先拿原则和目标审一遍、跑个最小实测拿证据，再劝你该干还是该停。
新点子先过三关：合原则、动指标、最小实测。前期人必须在环里，它遇分叉问你，你每次纠偏都顺手补进前两个文件，规则才长出血肉。
终极放权考题是盲测：新开一个干净 Agent，只给它看前两份文件，考它过去 5 次你亲手拍过的板。答得跟你一样，以后这类事真能放心交给它。
直接甩给你的 Agent：「新开一个干净的 Agent，把过去 5 次真实拍板藏起来，让它只看前两个 Skill 文件替我做决定。把猜错的地方标出来，修进原则和目标里，再沉淀成 /empirical-research。」

我自己的看法：这 3 个的顺序不能乱。先有原则，再有标尺，最后才谈放权。跳过前面直接让 AI 自主，等于把方向盘交给一个没考过驾照的

仓库地址我放评论区了 👇

#AI工具 #AIAgent #Skill

![image](https://pbs.twimg.com/media/HasDLaZaQAARy_j.jpg?name=orig)

![image](https://pbs.twimg.com/media/HasDNazbgAAjSCW.jpg?name=orig)

![image](https://pbs.twimg.com/media/HasDQeyaIAA4xJY.jpg?name=orig)
