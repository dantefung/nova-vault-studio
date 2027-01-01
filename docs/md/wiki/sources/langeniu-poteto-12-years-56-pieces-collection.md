---
title: "土豆姐 12 年全网 56 篇封神干货合集（分平台 × 场景 × 带解读）"
date: "2026-12-31"
source: "X/Twitter"
author: "LanGe (Rebuild) (@LanGeNiu)"
url: "https://x.com/LanGeNiu/status/2138619869272973429"
coverImage: "../images/langeniu-poteto-12-years-56-pieces-collection/001.jpg"
---

# 土豆姐 12 年全网 56 篇封神干货合集（分平台 × 场景 × 带解读）

> LanGe 把土豆姐（Lauren Tan，@poteto）跨度 12 年、散落在 5 大平台上百份一手资料翻了个底朝天，剔除重复切片、补齐 12 月中下旬到 12 月 30 日的最新神帖，精选出最值得反复翻阅的 56 篇/场/项代表作，按「5 大平台 × 实战场景分类」排成可当案头字典查的总目录，并附「按痛点反查」速查表。

<!-- more -->

这两天接连拆完土豆姐（Lauren Tan，@poteto）那条 500 万浏览的“许愿式编程”和昨天刚爆火的“雇 AI 当工程经理”，后台和群里十几个朋友跑来问我同一件事：

“看她的东西太上头了，但她一会儿在 X 发短提示词、一会儿发万字长文、一会儿去 YC 和 AI Engineer 演讲，以前还有个人博客和五万多 Star 的开源库——到底有没有一份能按平台和痛点直接查的全网总目录？”

实话实说，绝大多数人刷到的土豆姐，只是冰山露在水面上的一角。

如果只看她某一条单帖，你很容易把她误会成那种“靠大厂无限 Token 暴力刷提交的提示词玩家”；但只要把她跨度整整十年的公开产出拉齐——从早年新加坡设计职校生自学编程、在 no.lol 博客写下为什么从 Netflix 工程经理辞职退回一线写代码，到在 GitHub 发起 5.5 万 Star 的去白板面试运动，再到 Meta React Compiler 核心团队、Cursor 性能攻坚、最后在 SpaceXSI 带出团队单月 11,000 个 PR（圣诞周 7 天 5,386 次提交仅 3 次回滚）的 Grok Bot——你会发现她所有的爆款根本不是零散技巧，而是一套严丝合缝的工程体系。

我花时间把她散落在 5 大平台 的上百份一手资料翻了个底朝天（也特别致敬社区整理站 poteto.fyi 的早期归档工作），剔除重复切片、补齐她 12 月中下旬到昨天（12 月 30 日）刚刚放出的最新硬核神帖，精选出最值得反复翻阅的 56 篇/场/项代表作，按 「5 大平台 × 实战场景分类」 排成了这份能直接当案头字典查的总目录（所有 X 原帖直接内嵌原卡片，所有 YouTube 视频均附原片封面与直达链接）。

五大平台各司其职：X 看实时进化与原版咒语，YouTube 看真实账本与架构细节，博客与 GitHub 看十年底座与可直接安装的源码

![](../images/langeniu-poteto-12-years-56-pieces-collection/002.jpg)

## 先按痛点翻牌子：遇到什么卡点，直接跳去哪一类？

为了不让大家掉进“收藏夹吃灰”，正式进入五大平台清单前，先给你一张按日常痛点反查的速查表：

- 卡点 1 · 怕 AI 听不懂人话、白跑一小时改错方向：直奔 平台二 · 分类 B（意图对齐） 的 #14 复述目标 + 平台一 的 #01 深度编码。
- 卡点 2 · 叫 AI 重构或优化，它只敷衍改两三行：直奔 平台二 · 分类 A（提示词放大与词库） 的 #09 妄想型提示词、#10 狂暴提示词 rageprompt、#11 词汇即能力。
- 卡点 3 · AI 越写代码库越烂，到处是临时补丁和过期 AGENTS.md：直奔 平台二 · 分类 C（代码库硬约束与除草） 的 #17–#23 全套 7 篇 + 平台三 的 #35 All Code Is Slop 演讲。
- 卡点 4 · 不敢让 Agent 自动合代码，天天当人肉测试员盯屏幕：直奔 平台一 的 #05 pstack 验证指南 + 平台二 · 分类 D（实证与形式化验证） 的 #24–#28。
- 卡点 5 · 想同时跑十几个 Agent / Bot，但一并发就互相踩踏失控：直奔 平台二 · 分类 E（多 Bot 组织管理） 的 #29 雇 AI 当工程经理 + 平台三 的 #38 YC 访谈 与 #39 Latent Space 对谈。
- 卡点 6 · 纠结 AI 时代程序员往哪走、要不要转管理、怎么建技术影响力：直奔 平台二 的 #30 语言即 Harness + 平台四 no.lol 个人博客（#45–#50）。

## 平台一：X 原创深度长文（X Articles · 全部 8 篇完整收录）

相比碎片推文，她在 2026 年 1 月到 11 月写下的这 8 篇 X 原创长文，完整记录了她从“单窗口重度用户”一路进化成“多 Bot 自动化架构师”的全过程。按主题分为三组：

分类 A · Agent 编码起手式与工作流转型（3 篇）

1. 《deepcoding：把上下文前置》（2026-01-22）——她最早提出“深度编码”概念的起点文：别急着让 AI 敲代码，先把调查、边界梳理和上下文喂透，并扔出了那句预言：“你是去帮这座工厂生长，还是死抱着手里的镐头不放？”

2. 《Coding is dead, long live engineering（编程已死，工程万岁）》（2026-01-23）——写下贯穿她全年方法论的第一判断：“用 Agent 的真正瓶颈从来不是生成代码，而是验证（Verification）。” 手敲语法在贬值，系统设计与验收架构在暴涨。

引用推文：lauren (@poteto)

https://x.com/i/article/2014236287847575552

https://x.com/poteto/status/2014257661035094246

3. 《How I Use Cursor (and why depth beats breadth)》（2026-05-25 · 2.5K 赞）——刚进 Cursor 时的实战复盘，解释为什么“先在一个会话里把闭环打深，远胜过盲目多开十几个半吊子窗口”，以及为什么截图和录屏产物永远胜过 AI 一段听起来很合理的文字辩解。

引用推文：lauren (@poteto)

https://x.com/i/article/2014803131457273859

https://x.com/poteto/status/2014823103239749881

分类 B · pstack 体系与可信任闭环（3 篇）

引用推文：lauren (@poteto)

https://x.com/i/article/2057201109002059776

https://x.com/poteto/status/2058975157503570132

4. 《Loops You Can Trust：把 Agent 队列当早餐工厂来管》（2026-06-24）——把《格鲁夫给经理人的第一课》里的“早餐鸡蛋工厂”模型引入 Agent 队列管理，首次系统论证 “代码库本身才是记忆的终极形态”。

5. 《pstack 完全指南（第一部）：验证就是一切》（2026-08-31 · 8.2K 赞）——开源 pstack 最重要的一篇官方说明书，手把手拆解如何给项目配齐可执行的自验证技能（Verification Skill）与功能地图（Feature Map），让你从“人肉测试员”彻底解放。

引用推文：lauren (@poteto)

https://x.com/i/article/2066965659259686912

https://x.com/poteto/status/2069824386283319343

6. 《pstack 完全指南（第二部）：研究、计划与架构》（2026-09-09 · 6.2K 赞）——专门痛批“先让 AI 写几千字抽象 Plan 文档”的假把式：“抽象的计划只会给你一种有进展的错觉”，真正有效的规划必须紧贴真实代码边界与原型实验。

引用推文：lauren (@poteto)

I'm writing a guide to pstack! Here's part one. https://x.com/i/article/2094151284949688320

https://x.com/poteto/status/2094457600259842065

分类 C · 全民自动化与角色重塑（2 篇）

引用推文：lauren (@poteto)

Part 2 is here! Let's learn the art of supervising someone smarter than you. https://x.com/i/article/2094940651607715840

https://x.com/poteto/status/2097732320606507506

7. 《Coding is dead, long live coding（编程已死，编程万岁）》（2026-09-25 · 2.8K 赞）——时隔 8 个月重写年初命题：当业务流程被高度计算机化后，写代码不再是少数人的行会特权，而变成了所有人指挥机器的通用表达。

8. 《Automate Anything with Grok Bot（用 Grok Bot 自动化任何事）》（2026-11-18 · 19.1K 赞）——她目前点赞最高的一篇长文，跳出程序员视角，把自动化的本质拆成谁都能学会的两步：先锁死“终局目标”，再设计“可重复触发的流程”，交给拥有独立电脑的常驻 Bot 去跑。

引用推文：lauren (@poteto)

https://x.com/i/article/2103566873501835264

https://x.com/poteto/status/2103571281014861957

平台二：X 高赞神帖、提示词与架构图（精选 26 条 · 分 5 大实战分类）

引用推文：lauren (@poteto)

I think a lot of people aren't using Grok Bot to its full potential, because knowing how to automate things is actually quite a difficult skill to learn. I wrote this post to break down how I approach automating anything with Grok Bot! https://x.com/i/article/2122921713864171520

https://x.com/poteto/status/2123159537016533493

这是土豆姐传播最广、也最容易让人“只见树木不见森林”的主阵地。下面这 26 条（含 12 月中下旬刚出的 6 条最新爆款） 直接内嵌原帖卡片，方便大家点开收藏或复制英文原版指令：

别只抄单句咒语：复述对齐防跑偏、夸张目标破局部最优、最后用硬护栏兜住底线，三步合起来才是完整闭环

![](../images/langeniu-poteto-12-years-56-pieces-collection/003.jpg)

分类 A · 提示词放大与专业词库（5 篇）

9. 《让提示词“稍微妄想一点”（Delusional Prompts）》（456 万浏览）——叫 AI“优化 10%”它只会糊微调补丁；直接要求“提速 100 倍 / 删掉一半代码且不丢功能 / 把历史上每个 Bug 变成属性测试”，才能逼模型跳出局部最优，转向架构级重构。

10. 《狂暴提示词（Rageprompt like a super overlord）》（12 月 12 日 · 90 万浏览）——“妄想提示词”的暴力升级版：派蜂群并行做出 5 个不同版本择优删掉其余 4 个、拉起 10,000 个无头 Bot 满地图穿墙找崩溃回放种子，外加一口气甩出 28 个游戏手感专业词（coyote time、input buffering、bullet magnetism 等）。

引用推文：lauren (@poteto)

your prompts should feel a little delusional • make this 100x faster • delete half the codebase without breaking anything • turn every bug we've ever fixed into a property test • find all implicit invariants, formally prove them or find counterexamples

https://x.com/poteto/status/2126754224843473374

11. 《Vocabulary is capability：你只能要求你能想象的东西》（122 万浏览）——为什么资深工程师用同一个模型强十倍？一句 optimistic UI、linearizability 或 vacuously true（空真测试陷阱），就能瞬间唤醒模型权重里整套教科书级的实现，抵得上外行写两千字白话描述。

引用推文：lauren (@poteto)

rageprompt like a super overlord • spawn a fuckton of agents to megacook 5 different versions of the game in parallel. keep the best and delete the others • mass swarm 10,000 headless bots to grief the map until they clip through walls, dupe loot, or crash the server. save eve...

https://x.com/poteto/status/2131783153215766591

12. 《/reframe：心里知道要什么，但嘴上说不清时怎么破》（38 万浏览）——当你觉得哪里不对劲却叫不出专业术语时，先让 /reframe 和 /sharpen 帮你把模糊直觉翻译成精确的行业概念与规格，再动手改代码。

引用推文：lauren (@poteto)

learn new words. you can only ask for what you can imagine • coyote time • hitstop • impact frame • perceived latency • optimistic UI • graceful degradation • progressive disclosure • information scent • liveness • deadlock freedom • linearizability • vacuously true

https://x.com/poteto/status/2128224903812006072

13. 《把复杂实现反向“蒸馏成一段 Prompt”》——以 tibo.dog 的 AudioWorklet 实时芯片音乐与双碟 DJ 混音器为例，示范什么叫“把整套系统浓缩成一段高密度可执行规格”。

引用推文：lauren (@poteto)

you can only prompt what you can imagine try the new /reframe skill in pstack - for when you know what you want but are struggling to communicate it. works great with /sharpen! https://x.ai/bot/plugin/9717366

https://x.com/poteto/status/2125029185379008573

分类 B · 意图对齐与高并发人机协作（3 篇）

引用推文：lauren (@poteto)

distilled into a prompt: https://tibo.dog/'s music is synthesized live in an AudioWorklet. The chip is a Game Boy-style synth with two pulse voices, a 4-bit wave voice, a noise voice and two sound-effect voices, over a stereo synthwave bed: bass, pad, drums, sidechain du...

https://x.com/poteto/status/2119313623155888626

14. 《动工前先花 10 秒：让 Agent 用自己的话复述你的目标》（87 万浏览）——她在 12 月播客里坦言这是自己至今最爱的一句话技能 /in-your-own-words，专治语音口述 10 分钟后 AI 理解跑偏。

15. 《同时并行 16 个 Project 后的追赶提示词》（23 万浏览）——并行度拉满后，瓶颈从“写”变成“读”，一句 /bro catch me up on everything since my last message 强制 Agent 压缩进展，只把需要人类拍板的分歧点呈上来。

引用推文：lauren (@poteto)

this has become one of my most used prompts recently: &gt; restate in your own words what you think my goals are and what the problem i'm trying to solve is

https://x.com/poteto/status/2104744961904394699

16. 《别开会争论“该不该做”，先拿 Agent 做出 Demo 再聊》（40 万浏览）——造原型的边际成本已经跌穿地板，一个能上手点的真 Demo 可以直接消灭会议室里 90% 的口水空谈。

引用推文：lauren (@poteto)

i have so many cursor Projects running in parallel (16 right now) that my most used prompt has become "/bro catch me up on everything since my last message, and if there are any action items for me give me enough context (exec summary) to make a call"

https://x.com/poteto/status/2109024196760305861

分类 C · 代码库硬约束、除草与推倒重写（7 篇）

引用推文：lauren (@poteto)

i learnt this lesson this year. it's helped me follow through on my ideas and not get stuck overthinking it don't ask if you should do the thing. do it, then come back with a demo or something tangible you can just do things

https://x.com/poteto/status/2121417335055831368

17. 《痛批“软件工厂”黑话：7 层确定性工程清单》（12 月 7 日 · 310 万浏览 / 2.7 万收藏）——前 6 层全是机器说了算的硬约束（架构与类型、静态分析与导入边界、测试、TLA+/Lean 形式化、确定性模拟、极速 CI），平时被吹上天的 Rules/Skills/Prompts 仅排在第 7 层兜底（姊妹架构图见 [Software Factories as Code](https://x.com/poteto/status/2131281895103385616)）。

18. 《信任 Agent 的四层反金字塔》（78 万浏览）——投入产出比最高的是改代码库架构与静态检查，最差的是堆散文规则和靠人眼逐行盯 PR。原帖底部附带可直接喂给 Agent 改造仓库的完整提示词。

引用推文：lauren (@poteto)

here's the last thing i'll say about "software factory" - a term that has been so semantically diffused to become a meaningless weasel word. i really hope that this term dies off soon. it was perhaps useful a couple of months ago, but these days i think it's worth being more c...

https://x.com/poteto/status/2130046873268334977

19. 《Shift Left（检查左移）：每次纠正 Agent 都要变成一道新铁闸》（12 月 20 日 · 150 万浏览）——与早期的 [/correct 别微观管理去改环境](https://x.com/poteto/status/2106542593656111276) 一脉相承：每抓一次错就要求它 "shift left" 左移成编译期或 Lint 报错，绝不人工纠正第二次。

引用推文：lauren (@poteto)

how do you trust your agents' work more? copy this post/link and give it to your @bot or agent! 1. codebase improvements: this is just good software engineering - better architecture, stronger types and invariants, clear boundaries. agents love to copy what exists and take the...

https://x.com/poteto/status/2111133080526495985

20. 《Your codebase is memory（你的代码库就是长期记忆）》（34 万浏览）——Agent 最擅长模仿仓库里已经存在的代码；你纵容留下的每一处坏模式，都会被下一个进场的 Agent 当成标准答案成倍复制。

引用推文：lauren (@poteto)

whenever you find yourself correcting your agent, tell it to "shift left"

https://x.com/poteto/status/2134680206749352047

21. 《禁掉 99% 的代码注释，用 /no-comments 除草》（51 万浏览）——注释是 Agent 写脏补丁时的“免责借口”，而且编译器没法校验注释有没有过期；代码看不懂就去改函数命名或补测试。

引用推文：lauren (@poteto)

something that keeps bothering me is how some people see slop as something that is happening to them, like they're some kind of helpless bystander powerless to do anything about it excuse me but you are a software engineer, you literally learned how to make sand think and make...

https://x.com/poteto/status/2109699980248408574

22. 《非结构化文本是负债（AGENTS.md 越厚，模型越蠢）》（12 月 3 日 · 96 万浏览）——塞满仓库的 Markdown 规则和文档是未经证伪的上下文噪音；能写成类型和 Lint 的，一行散文都别留。

引用推文：lauren (@poteto)

ban and delete most if not all code comments! agents love copying what already exists. a seemingly harmless comment explaining some temporary workaround is one of the worst viruses you can have in your codebase. like a weed it'll spread quickly as a tool for agents to quickly ...

https://x.com/poteto/status/2110149626133438732

23. 《tibo.dog 实战：把约束写进 .hot.ts 文件路径 & 拒绝“小修补”》（56 万浏览）——规定每帧热路径文件必须叫 .hot.ts，并用 Lint 严禁在里面 new 对象或建闭包，直接从源头干掉 GC 掉帧（搭配姊妹篇 [小修补 Quick Fixes 有害](https://x.com/poteto/status/2121646643124809848) 食用更佳）。

引用推文：lauren (@poteto)

increasingly feel like most if not all of the unstructured text you have in your codebase is a liability if you're being disciplined about it you should run evals. you may be surprised to see that it can hurt model performance much better to make it obvious in code so no text ...

https://x.com/poteto/status/2128593148456898836

分类 D · 实证跑分与形式化验证（5 篇）

引用推文：lauren (@poteto)

trivia: • started working on the game as a side project 4 days ago, landing ~1,150 PRs • every time i found an issue in the code i asked bot to make a lint rule against it • used TLA+ heavily to find bugs in the game's various state machines: the story, cutscenes, the game's s...

https://x.com/poteto/status/2117043478140276847

24. 《四步审计提示词：给仓库里的 AGENTS.md 和 Skills 做盲测消融》（12 月 3 日 · 201 万浏览）——盘点全仓面向 Agent 的散文字节数 → 把能机械执行的转进 CI → 对剩余文本分 A/B/C 三组跑盲测消融实验 → 没显著提分的文档当场删光。

25. 《在提示词里撒入 empirically（实证地）几乎是作弊码》（46 万浏览）——只加 be empirical 或 prove empirically 两个词，就能把 Agent 从“嘴硬声称修好了”逼到“真跑基准测试拿数据交账”。

引用推文：lauren (@poteto)

here's a prompt you can try Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually e...

https://x.com/poteto/status/2128595523787431957

26. 《对抗式代码审查往往浪费 Token，不如做实证 + 形式化验证》（146 万浏览）——让两个 Agent 对着 Diff 互相挑刺，90% 产出的都是吹毛求疵的废话；把省下来的 Token 拿去跑真机交互和状态机模型检查，抓出的全是真 Bug。

引用推文：lauren (@poteto)

it’s kind of a cheat code to sprinkle in “empirical(ly)” into your prompts • be empirical • prove empirically

https://x.com/poteto/status/2127183911050690606

27. 《/statechart 稳定版 + 子系统状态机形式化建模》（44 万浏览）——内置迷你 TLC 编译器，把代码里隐藏的复杂异步流抽成 TLA+ 模型和可视化状态图（配套提示词见 [状态机建模](https://x.com/poteto/status/2119521036660314339) 与 [形式方法的能力边界](https://x.com/poteto/status/2118416074601545968)）。

引用推文：lauren (@poteto)

maybe a hot take but i now consider adversarial reviews mostly a waste of tokens. far better to use those tokens on empirical combined with formal verification. i have updated pstack to use the interrogate skill less, and eventually i think i may remove it altogether i have fo...

https://x.com/poteto/status/2117437607940681849

28. 《验证闭环与 Feature Map：教 Agent 像真用户一样点界面》（40 万浏览）——给应用配一张记录入口、快捷键与 DOM 选择器的功能地图（另见 [验证入口论](https://x.com/poteto/status/2109436202554372476) 与 [强制报出所用工程原则](https://x.com/poteto/status/2110496830429839869)）。

引用推文：lauren (@poteto)

the /statechart skill in pstack v0.15.36 is now stable and ready for use! it's best combined with /create-formal-verification-skill to abstractly model state machines and distributed systems to find bugs. the skill contains a mini tlc compiler that parses, lowers to a small IR...

https://x.com/poteto/status/2115880102601101414

分类 E · 多 Bot 团队编排与工程师未来（6 篇）

引用推文：lauren (@poteto)

pstack now includes 2 skills i recommend everyone use or copy: /create-verification-skill https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md /maintain-verification-skill https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md if you don't already have one, /create-verification-skill creates a skill that teaches your agent how to run, ...

https://x.com/poteto/status/2082874054483255805

29. 《we hired an engineering manager!（雇 AI 当工程经理，7 天 5,386 次提交仅 3 次回滚）》（12 月 30 日最新爆款）——公开 Researcher + Engineering Manager (Grok @Build) 平级双核架构图：人类写代码得先去 Backlog 排号领 Issue，Perf Demon 把 22 分钟门禁砍到 2 分 38 秒，全场仅唯一写者 Lander 能合入 main。

30. 《编程语言本身就是一种 Agent Harness（5 层工程师演进图）》（12 月 9 日 · 74 万浏览）——底部“产品工程师”与“有品味的消费者”正在合并，软件工程师要往框架、库与语言设计层上移；首次透露她正在造一门专为 Agent 写、人类无需读源码的新编程语言。

引用推文：lauren (@poteto)

we hired an engineering manager! https://twitter.com/poteto/status/2138126085673914706/photo/1

https://x.com/poteto/status/2138126085673914706

31. 《Grok Bot 高质量团队管理指南 & 把定时轮询改成事件驱动》（140 万浏览）——专门设一个“造 Bot 的设计师”Dr. Eggbot 巡检全组；常驻 Bot 贵精不贵多，且尽量把每 10 分钟空跑烧钱的定时轮询改成 [Webhook 事件触发](https://x.com/poteto/status/2127826975704088770)。

引用推文：lauren (@poteto)

i'm working on a new way to frame how the job of the software engineer is changing/evolving. does this resonate? it's also why i'm creating a new programming language: the language you choose is a form of agent harness https://twitter.com/poteto/status/2130810986537885779/photo/1

https://x.com/poteto/status/2130810986537885779

32. 《实战特种 Bot 样板间：samwise 除草园丁、tibot 只读监控与 sandcastle 发版 QA》——权限边界极度清晰：管仓库卫生的 samwise 周期性拔除坏味道；管社交提及的 [tibot 严格只读绝不代发一字](https://x.com/poteto/status/2115205951649423585)；管发版的 [sandcastle 自动拉起 10+ 云端蜂群暴力点界面找回归](https://x.com/poteto/status/2107527180263829827)。

引用推文：lauren (@poteto)

here’s a short grok bot guide on how i create high quality bots and manage my team. ask @bot to read this post and help you improve your team! • add dr eggbot to your team! he’s my bot designer that i use to create bots • you don’t need a lot of bots. a few good bots can be mo...

https://x.com/poteto/status/2116576229319233596

33. 《管理 Agent 必读书：格鲁夫〈High Output Management〉》（36 万浏览）——在最低价值阶段尽早拦截缺陷、采样抽检而非逐件审批；同时在 [反计划经济流水线帖](https://x.com/poteto/status/2129382835240710394) 中反对大公司用一刀切流程抹杀高品味个体。

引用推文：lauren (@poteto)

it's a good day to do some gardening of your code! introducing my new @bot samwise he'll set you up with a regular routine to make your codebase more deterministic, verifiable, and token efficient for agents, and uses pstack under the hood https://x.ai/bot/XVhPCRTLUKviN4Lr4-AlP

https://x.com/poteto/status/2129302748898484386

34. 《Writing is thinking：写作即思考，永远别让 Agent 替你代笔》（43.5 万浏览）——一个每天指挥上百个 Agent 写代码的人，所有推文、长文和文档坚持 100% 纯手敲：“放弃自己组织语言，就等于放弃了思考精度，最终也会丧失指挥 Agent 的能力。”

引用推文：lauren (@poteto)

you can learn a lot about managing agents by reading High Output Management

https://x.com/poteto/status/2127525487660683349

平台三：YouTube 大会演讲 & 深度播客对谈（精选 10 场 · 附原片封面与链接）

引用推文：lauren (@poteto)

i love writing. i never let agents write for me. whether it's docs, or tweets, or shitposts, or even prompts (okay maybe that one's harder as agents manage other agents) there's a simple reason for that: i still strongly believe that writing is thinking. it's a skill i hope to...

https://x.com/poteto/status/2109885001584292091

如果你想看真实后台演示、具体失败踩坑和完整数据账本，视频演讲与长播客的信息密度远超推文。这 10 场 按顺序刷完，基本等于上完了一整门硅谷最前沿的 Agent 工程实战课：

10 场公开视频串起了她今年最震撼的产能跃迁线：每一步提速的前提，都是先把人类从验证瓶颈里摘出来

![](../images/langeniu-poteto-12-years-56-pieces-collection/004.jpg)

分类 A · Agent 工程封神演讲（3 场）

35. AI Engineer 大会演讲：《All Code Is Slop (Except Mine)》（2026-11-14 · 17 分 31 秒）

• 观看链接：[youtube.com/watch?v=O_zcc6Xl12g](https://www.youtube.com/watch?v=O_zcc6Xl12g)

• 必看亮点：今年最值得全员精读的 17 分钟浓缩演讲！首次完整摊开团队单月 11,000 个 PR、0.5% 回滚率、70% Token 烧在验证、Dune 框架封杀 useEffect 与 99% 注释、以及 setTimeout 繁殖事故的全部硬数据。

YouTube 原片封面：AI Engineer Code Summit《All Code Is Slop (Except Mine)》

![](../images/langeniu-poteto-12-years-56-pieces-collection/005.jpg)

36. X 原生出圈演讲：《我是如何单月向生产环境交付 2,500 个 PR 的》（2026-09-21 · 38 分 02 秒 · 477 万播放）——原定去伦敦大会没赶上、干脆自己录屏发在 X 上引爆全网的成名作，系统讲透本地自验证向云端 Agent 放大的“信任阶梯”（点击下方原帖卡片可直接播放完整 38 分钟视频）：

37. Perfology 完整实战演讲：《How a SpaceX AI Engineer Builds a Team of Agents》（2026-09-26 · 55 分 04 秒）

引用推文：lauren (@poteto)

here's how i shipped 2,500 PRs last month to production this was originally supposed to be for Cursor Compile in London. i couldn't make it since i was livestreaming for Grok @Bot Galaxy so i'm making it available for free here on X! watch it on 2x speed, i talk slowly https:/...

https://x.com/poteto/status/2102050467505430555

• 观看链接：[youtube.com/watch?v=7jeWwLvx0F0](https://www.youtube.com/watch?v=7jeWwLvx0F0)（未剪辑 59 分钟原版：[Cmoh-yR-usA](https://www.youtube.com/watch?v=Cmoh-yR-usA)）

• 必看亮点：带完整 Slides 与现场操作细节的长版演讲，细讲她如何用 600+ 个 PR 把早期 8 个上万行 God File 重构成高内聚架构，以及如何给 Skill 写盲测 Eval（故意伪装目录名防止模型察觉自己在被考试）。

YouTube 原片封面：Perfology《How a SpaceX AI Engineer Builds a Team of Agents》

![](../images/langeniu-poteto-12-years-56-pieces-collection/006.jpg)

分类 B · 顶级技术播客深度长谈（4 场）

38. Y Combinator《The Lightcone：The Rise Of AI Coworkers》（2026-11-14 · 60 分钟）

• 观看链接：[youtube.com/watch?v=y1-9yeYLJUo](https://www.youtube.com/watch?v=y1-9yeYLJUo)

• 必看亮点：披露 Grok Bot 从第一行代码到上线仅用 7 周；演示她在一个 200 条消息的 Slack 讨论串里丢一条参考视频，全程不打开 IDE、不读源码 Diff、只审验证录屏就上线完整功能的真实外循环。

YouTube 原片封面：Y Combinator《The Rise Of AI Coworkers》

![](../images/langeniu-poteto-12-years-56-pieces-collection/007.jpg)

39. Latent Space 播客：《Why AI Agents Are Turning Into Bots》（2026-12-04 · 62 分钟）

• 观看链接：[youtube.com/watch?v=wyM8cSv85hk](https://www.youtube.com/watch?v=wyM8cSv85hk)

• 必看亮点：含金量极高的冷静复盘——挑明 “11,000 个 PR 里只有不到 20% 是新功能，80%+ 是打磨、修 Bug 与性能”；断言 “所有 System Prompt 和 Skill 本质上都是模型能力补丁，未来 pstack 只会越删越薄”；并灵魂发问“你这周烧了一千亿 Token，到底交付了什么？”

YouTube 原片封面：Latent Space《Why AI Agents Are Turning Into Bots》

![](../images/langeniu-poteto-12-years-56-pieces-collection/008.jpg)

40. Matt Pocock 直播对谈：《Shipping 1,000's of PRs a Month at SpaceX》（2026-10-03 · 65 分钟）

• 观看链接：[youtube.com/watch?v=MN9dGgmLyso](https://www.youtube.com/watch?v=MN9dGgmLyso)

• 必看亮点：TypeScript 顶流博主贴脸追问“人肉代理（Meat Proxy）”痛点，她详细拆解为什么必须把机械动作（跑 CDP、AST 改码）抽成确定性 CLI 脚本，只把纯判断留给大模型。

YouTube 原片封面：Matt Pocock《LIVE: Poteto on shipping 1,000's of PR's a month》

![](../images/langeniu-poteto-12-years-56-pieces-collection/009.jpg)

41. Peter Yang 实机拆解《14 个自用主力 Bot》& Matt Palmer《Grok Bot 1.0 直播问答》（45 分钟 & 86 分钟）

• 观看链接：[Peter Yang 专访](https://www.youtube.com/watch?v=xZ5TEaleUdg) ｜ [Grok Bot 1.0 Live Q&A](https://www.youtube.com/watch?v=doLKqG8TefU)

• 必看亮点：现场展示“只做最开始 5% 关键帧”、“拉三个不同角色 Bot 进群互相辩论”、“eng lead Bot 严禁自己动手只管拆单分派”，以及如何把稳定规则移出上下文窗口存进 Git 版本库防漂移。

YouTube 原片封面 1：Peter Yang《We Built Grok Bot. Here Are Our 14 Best Bots》

![](../images/langeniu-poteto-12-years-56-pieces-collection/010.jpg)

YouTube 原片封面 2：《Grok Bot Live Q&A with Lauren Tan & Matt Palmer》

![](../images/langeniu-poteto-12-years-56-pieces-collection/011.jpg)

分类 C · 编译器、类型系统与逆袭前传（3 场）

42. React Conf 演讲：《Forget About Memo》（React Compiler 核心代表作）（2024）

• 观看链接：[youtube.com/watch?v=lvhPq5chokM](https://www.youtube.com/watch?v=lvhPq5chokM)

• 必看亮点：理解她“讨厌靠人类自觉遵守微妙规则（如手写 useMemo），偏爱用编译器静态兜底”这一工程审美的源头之作。

YouTube 原片封面：React Conf 2024《Forget About Memo / React Compiler Case Studies》

![](../images/langeniu-poteto-12-years-56-pieces-collection/012.jpg)

43. TSConf 经典演讲：《Just Use Any: How to Win Colleagues & Influence Your Boss》（2019-10 · 西雅图）

• 观看链接：[youtube.com/watch?v=p5Hwb1YbNMY](https://www.youtube.com/watch?v=p5Hwb1YbNMY)（历年讲稿合集：[speakerdeck.com/poteto](https://speakerdeck.com/poteto)）

• 必看亮点：结合在 Netflix 用 TypeScript 改造好莱坞制片系统的真实经历，讲透工程师如何用数学确定性和业务收益说服持怀疑态度的老板与同事。

YouTube 原片封面：TSConf《Just Use Any - How to Win Colleagues and Influence Your Boss》

![](../images/langeniu-poteto-12-years-56-pieces-collection/013.jpg)

44. 个人成长深度访谈：《From a Singapore Bedroom to SpaceX: How Lauren Tan Taught Herself to Code》

• 观看链接：[youtube.com/watch?v=bYxPCkPYFZA](https://www.youtube.com/watch?v=bYxPCkPYFZA)

• 必看亮点：非科班必看强心针——她原本读了 3 年设计职校、大学念金融，创业受挫后在卧室里靠开源社区一点点自学杀进硅谷核心圈的完整来路。

YouTube 原片封面：《From a Singapore Bedroom to SpaceX: How Lauren Tan Taught Herself to Code》

![](../images/langeniu-poteto-12-years-56-pieces-collection/014.jpg)

## 平台四：个人独立博客 no.lol（精选 6 篇 · 分 2 类）

很多人奇怪，为什么偏偏是土豆姐最先把“AI 工程经理”和“单写者流水线”跑通？翻开她 2014–2020 年间亲手维护的个人博客 no.lol，你会发现今天她在 AI 时代立下的每一条规矩，早在七八年前管真人、写编译器笔记时就已经埋下了伏笔：

真正在大厂管过人、痛恨过微观管理的人，才最懂得怎么用“给上下文与护栏，而非盯梢控制”去管几百个 Agent

![](../images/langeniu-poteto-12-years-56-pieces-collection/015.jpg)

分类 A · 工程师 ↔ 工程经理的职业摆锤（3 篇）

45. 《Does It Spark Joy?（这件事还让你心动吗？）》（2020-01-17）

• 原文：[no.lol/2020-01-17-does-it-spark-joy](https://www.no.lol/2020-01-17-does-it-spark-joy/)

• 必读理由：她宣布辞去 Netflix 工程经理职务、主动退回一线当程序员（转投 Meta）的公开信。极其坦诚地剖析了大厂管理岗的隐形消耗，以及为什么“职业成长不是爬单向梯子，而是在管理与手艺之间摆动”。

46. 《#1 Should I Become a Tech Lead?》（2019-03-09）

• 原文：[no.lol/2019-03-09-should-i-become-a-tech-lead](https://www.no.lol/2019-03-09-should-i-become-a-tech-lead/)

• 必读理由：来自她面向 26 位陌生开发者开放的公开 1:1 辅导实录（同系列还有 [#2 Maximizing Success in Engineering Interviews](https://www.no.lol/2019-03-25-maximizing-success-in-engineering-interviews/)），帮你分清自己到底想要“更大的控制权”还是“更高的技术杠杆”。

47. 《I Am Still Learning》&《How I Beat Impostor Syndrome》（2017-05-30 & 2014-12-28）

• 原文：[I Am Still Learning](https://www.no.lol/2017-05-30-i-am-still-learning/) ｜ [How I Beat Impostor Syndrome](https://www.no.lol/2014-12-28-my-2014-in-review-or-how-i-beat-impostor-syndrome/)

• 必读理由：记录她离开家乡四千英里、顶着职校设计生背景闯入硬核后端与前端圈时的真实恐惧，以及如何靠“每周公开写一篇技术总结”彻底击碎冒名顶替综合征。

分类 B · 类型系统伏笔、架构克制与工程沟通（3 篇）

48. 《This Time Is Different（这次一定不一样？）》（2020-05-11）

• 原文：[no.lol/2020-05-11-this-time-is-different](https://www.no.lol/2020-05-11-this-time-is-different/)

• 必读理由：她在 no.lol 停更前的收官之作，反思工程师对“从零搭一套完美最佳实践”的执念——6 年后她果断用 600 个 PR 重写 Dune 框架却拒绝过度抽象，正是这篇反思的回响。

49. 《Type Narrowing in TypeScript》（2019-12-27）

• 原文：[no.lol/2019-12-27-type-narrowing](https://www.no.lol/2019-12-27-type-narrowing/)

• 必读理由：开头第一句就藏着彩蛋——“我 2020 年的新年愿望之一，是学会自己造一门编程语言、解释器和编译器。” 七年后她在 X 宣布为 Agent 造新语言，草蛇灰线全在这里（同主题早期名篇还有 [Exploring the Strongly Typed Graph](https://www.no.lol/2018-10-28-exploring-the-strongly-typed-graph/)）。

50. 《An Engineer's Guide to Communication》（2018-02-26）

• 原文：[no.lol/2018-02-26-an-engineers-guide-to-communication](https://www.no.lol/2018-02-26-an-engineers-guide-to-communication/)

• 必读理由：把工程师怎么把话讲清楚、怎么对齐上下文拆得明明白白——看完你就明白为什么她今天反复强调“写好 Prompt 的本质就是人类沟通与写作基本功”。

## 平台五：GitHub 开源仓库与线上实机作品（精选 6 项 · 分 2 类）

光看文章不够过瘾，直接去翻她的代码仓库和线上跑着的产品，最能看清她怎么把理念落成可执行的指令：

分类 A · Agent 技能库、记忆与自验证样板（4 项）

51. cursor/plugins/pstack（官方开源 Agent 技能与工程原则库 · 60 技能 + 24 原则）

• 仓库：[github.com/cursor/plugins/tree/main/pstack](https://github.com/cursor/plugins/tree/main/pstack)（十秒上手帖：[2110757066709356851](https://x.com/poteto/status/2110757066709356851)）

• 核心看点：她把日常指挥 Agent 的全套兵器谱都开源在了这里——包括 /in-your-own-words、/reframe、/no-comments、/statechart、/correct 等 60 个按需加载技能（59 个默认带 disable-model-invocation 防止撑爆上下文）和 24 条 10–20 行的极短工程原则。

52. poteto/noodle（用 Skill 编排多 Agent 的 Go 语言早期底座 · 3,293 Star）

• 仓库：[github.com/poteto/noodle](https://github.com/poteto/noodle)

• 核心看点：她离开 Meta 休息期间为解决“不想再手把手盯单个 Agent”写出的开源编排器，里面的 skills 与 brain 目录就是后来 pstack 的直接前身。

53. poteto/how（1,517 Star）& poteto/brainmaxxing（1,368 Star）

• 仓库：[github.com/poteto/how](https://github.com/poteto/how) ｜ [github.com/poteto/brainmaxxing](https://github.com/poteto/brainmaxxing)

• 核心看点：一个专门教 Agent 把复杂系统架构讲清楚的极简 Skill；一套“蠢简单（stupid simple）”的 Python 持久记忆与技能自进化实现，非常适合拿来读源码改造自己的本地工作流。

54. poteto/verification-skill-example（大型应用自验证与 Feature Map 官方样板间 · 447 Star）

• 仓库：[github.com/poteto/verification-skill-example](https://github.com/poteto/verification-skill-example)

• 核心看点：不知道怎么给自己项目写 Feature Map 和自验证 Skill？这个仓库直接给了一套虚构大型应用（Atlas / Harbor Labs）的完整目录模板，照葫芦画瓢半小时就能迁进自己仓库。

分类 B · 现象级开源名作与实机游乐场（2 项）

55. poteto/hiring-without-whiteboards（反手撕白板面试公司名录 · 54,977 Star）

• 仓库：[github.com/poteto/hiring-without-whiteboards](https://github.com/poteto/hiring-without-whiteboards)

• 核心看点：GitHub 历史上最具影响力的工程师招聘开源项目之一。十年前她就极度反感“背八股算法题脱离真实工程场景”的虚假考核——这和她今天反对“口水式代码审查”、坚持“跑真实环境实证交账”的价值观如出一辙。

56. tibo.dog（4 天合入 1,150 个 PR 造出的 200 万浏览在线像素幸存者游戏）

• 实机试玩：[tibo.dog](https://tibo.dog/)

• 核心看点：她口中“80% 时间在试玩定品味、20% 时间靠 .hot.ts 零内存分配 Lint + TLA+ 状态机检验 + 万机无头压测”跑出来的活体样本，点开浏览器就能直接体验手感和实时合成的芯片音乐。

## 别一次啃 56 篇：按你今天的阶段，抄这 3 条最短通关路线

56 篇全塞进浏览器书签，大概率明天就忘了。最划算的吃法，是对号入座选下面 3 条最短路线 里的其中一条，花一个下午跑通闭环：

选对当下最卡你的那一条路线先跑通，比一口气囤 50 个链接管用十倍

![](../images/langeniu-poteto-12-years-56-pieces-collection/016.jpg)

路线 A · 单兵极速破冰路线（耗时 1 小时 · 零代码改造，今天下午立刻见效）

适合日常用 Claude Code / Cursor / Codex 写业务、想立刻拔高单次对话产出质量的开发者，只看这 4 篇：

1. 先看 #14《让 Agent 用自己的话复述目标》（养成开工前 10 秒对齐意图的习惯）；

2. 再看 #09《妄想型提示词》 + #11《词汇即能力》（把小修小补改成 10 倍结构性目标与专业术语唤醒）；

3. 最后加上 #25《在提示词里撒 empirically》（逼 AI 跑出实测秒数再交差）。

路线 B · Tech Lead 代码库防腐路线（耗时 1 个周末 · 彻底告别 AI 越写越烂）

适合团队仓库已经开始出现 AI 脏补丁、Review 根本看不过来的技术负责人，只啃这 5 篇：

1. 先花 17 分钟看完 #35《All Code Is Slop》演讲视频 建立全局体感；

2. 对照 #17《7 层确定性工程清单》 与 #21《禁掉 99% 注释 /no-comments》 清理历史包袱；

3. 直接复制 #24《四步审计非结构化文本 Prompt》 给肥胖的 AGENTS.md 瘦身，并按 #19《Shift Left》 把高频纠错左移成自定义 Lint。

路线 C · 多 Agent / Bot 重度玩家路线（进阶无人值守流水线）

适合准备搭云端并行蜂群、冲击睡醒自动收 PR 的重度 Builder，按这个顺序拆解 5 项：

1. 先装上 #51 pstack 官方技能库，并克隆 #54 verification-skill-example 给项目补齐 Feature Map；

2. 听完 #38 YC 播客 与 #39 Latent Space 播客，搞懂内外双循环与上下文移进 Git 的防漂移机制；

3. 最后对照 #29《雇 AI 当工程经理》，锁死全场唯一写者 Lander 与 3 分钟以内的极速门禁。

如果你觉得某几篇实操起来最对胃口，或者想让我把其中哪一套（比如 Feature Map 落地实操 或 no.lol 早期管理文章精读）单独拆成手把手教程，直接在评论区点名就行。

## 相关页面

- [[sources/poteto-3-elemental-agent-skills-2027]]
- [[sources/aisolowalker-poteto-year-of-ai-coding-evolution]]
- [[sources/yeeooc3-poteto-41-ai-coding-prompts]]
