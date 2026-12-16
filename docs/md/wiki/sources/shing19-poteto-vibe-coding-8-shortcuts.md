---
title: "shing：完全小白｜怎么靠蒸馏土豆姐走捷径成为 Vibe Coding 大师"
date: "2026-12-12"
source: "X/Twitter"
author: "shing (@shing19_eth)"
url: "https://x.com/shing19_eth/status/2131631652044677537"
coverImage: "../images/shing19-poteto-vibe-coding-8-shortcuts/001.jpg"
---

# shing：完全小白｜怎么靠蒸馏土豆姐走捷径成为 Vibe Coding 大师

> 拆完土豆姐 121 条原帖、5 场深度访谈、5 个核心开源项目与 227 条评论区翻车案例，浓缩成零代码也能照抄的 8 条捷径。

<!-- more -->

AI 写代码强到什么地步？没学过编程的人都能上线软件，就像人人突然觉醒了「系统外挂」。

但开了系统，没拿到上乘功法，打出来的招式照样平平无奇——新手做出来全是修一个崩三个的玩具，老手多开十个 Agent，也只是同时量产十坨平庸的代码。

同样的模型，有人一个月往生产环境合入 3,000 个 PR、团队单月 11,000 个、回滚率稳在 0.5%。差距就在手里那套功法。

![配图：shing：完全小白｜怎么靠蒸馏土豆姐走捷径成为 Vibe Coding 大师](../images/shing19-poteto-vibe-coding-8-shortcuts/002.jpg)

土豆姐（Lauren Tan / @poteto）背景与实盘战绩速览

我把这位一线大神土豆姐（Lauren Tan）的产出彻底学习了一遍：121 条近期原帖、5 场 4.5 小时深度访谈、85 个开源仓库里深拆的 5 个核心 AI 项目，外加 227 条高赞评论区翻车反例，全部拆成如下捷径，不讲虚的，直接上能抄的干货：

────────

## 1. 立刻换上语音输入法

把想法和场景一口气讲给 AI 听，别卡在打字上。这里用[微信输入法](https://z.weixin.qq.com/)、[豆包输入法](https://shurufa.doubao.com/)都行，全都免费，怎么快怎么来。

![配图：1. 立刻换上语音输入法](../images/shing19-poteto-vibe-coding-8-shortcuts/003.jpg)

左：微信输入法官网；右：豆包输入法官网

对零代码新手来说，写需求最怕图省事只敲两三个字。改用语音输入后，顺口就能交代清楚，给 AI 的指令密度一下高出一大截。

────────

## 2. 写代码前，先让 AI 复述并反问你

说完需求先别急着让 AI 动手，先让它用自己的话复述一遍，把模糊的地方全反问出来：

用你自己的话复述一遍我的需求，写第一行代码之前，把你觉得模糊、容易理解错的地方全部反问我。

- 效果：小白 80% 翻车是因为没对齐想法就让 AI 狂写。脑海的想法是很丰富的，但这些不可言说的东西，必须转换成一维的文本才能够让 AI 理解。不仅如此，你还要让 AI 复述，确保它的理解和你的想象是一致的。这样才可以省去后面返工的大麻烦

────────

## 3. 装这 3 个开源 Skill，补齐审美和习惯

Skill 不在于多而在于精，装上这 3 个现成的开源 Skill，就能让 AI 养成顶级工程师的审美和习惯：

- 治界面丑：装 [extract-taste](https://github.com/ibelick/skills/tree/main/skills/extract-taste)（作者 [@Ibelick](https://x.com/Ibelick)，土豆姐 [@poteto](https://x.com/poteto) [亲自引用推荐](https://x.com/poteto/status/2129499522242146793) + 1 万收藏），把你喜欢的任何网页/App 截图扔进去，让它把字体、配色、留白、动效抽成设计规范喂给 AI；

- 治看不懂 AI 写了啥：装 [poteto/how](https://github.com/poteto/how)（1,099★），让 AI 用人话把当前架构讲给你听，并自动拉第二个模型挑架构毛病；
- 把踩过的坑变永久能力：装 [poteto/brainmaxxing](https://github.com/poteto/brainmaxxing)（486★）或 [pstack](https://github.com/cursor/plugins/tree/main/pstack) 的 [automate-me](https://github.com/cursor/plugins/tree/main/pstack/skills/automate-me)，每次你打断 AI 纠偏完，让它扫描历史聊天记录，把你反复纠正的点自动打包成你的专属 Skill，下次开新项目自动生效。

────────

## 4. 别对 AI 太客气：大胆许愿式编程

> 引用推文：lauren (@poteto)
>
> your prompts should feel a little delusional • make this 100x faster • delete half the codebase without breaking anything • turn every bug we've ever fixed into a property test • find all implicit invariants, formally prove them or find counterexamples
>
> https://x.com/poteto/status/2126754224843473374

土豆姐全网浏览最高的一条[原帖](https://x.com/poteto/status/2126754224843473374)（513 万浏览、近 4 万赞、3.89 万收藏），核心就一句话：给 AI 的提示词要带点“妄想”（your prompts should feel a little delusional）。她直接甩出 4 句经典指令：

- 把这个提速 100 倍（make this 100x faster）
- 在不破坏任何功能的前提下，删掉一半代码（delete half the codebase without breaking anything）
- 把我们修过的每一个 Bug 都变成属性测试（turn every bug we've ever fixed into a property test）
- 找出所有隐藏的底线规矩，要么严格证明，要么找出反例（find all implicit invariants, formally prove them or find counterexamples）

但光喊狠话还不够——评论区不少开发者（[@slashslashdjk](https://x.com/slashslashdjk/status/2126899774620065928)、[@Kristennetten](https://x.com/Kristennetten/status/2126756959567446163)）提醒过同一个坑：不给边界、不逼着拿前后实测数据验收就裸喊“快 100 倍”，AI 要么空烧海量 Token 瞎忙活，要么靠偷删功能作弊。所以土豆姐隔天补了另一半[实证作弊码](https://x.com/poteto/status/2127183911050690606)：往提示词里撒上 讲实证（be empirical）或拿实测证明（prove empirically）——妄想负责拉高上限，实证负责按住它不许胡说。

如果你觉得“让 AI 提速 100 倍、删一半代码”听起来太魔幻，先看推特上已经实测交卷的一线开发者都跑出了什么数据：

> 引用推文：KC (@ScarletKc)
>
> 咱就是说，让 Neon 优化性能必须有点不切实际的幻想，@poteto 简直是提示词工程大师。 照着她这套思路拿手头两个项目试了一轮，实测数据直接看图。平时如果只让模型帮忙优化一下性能，它大多只在原来的写法上小修小补。但把目标给得夸张一点，它反而会去找真正的瓶颈，直接改底层实现。 https://twitter.com/ScarletKc/status/2129416401027027365/photo/1
>
> https://x.com/ScarletKc/status/2129416401027027365

- KC 用两个项目跑了 8 个 PR。本机读文件从 21.9 ms 降到 0.008 ms，约快 2,700 倍。同步 100 条记录，数据库往返也从 100 次变成 1 次。

> 引用推文：PokeBench (@PokeBenchTV)
>
> With Gemini 4 Neon, "make this 100x faster" isn't even delusional anymore. I asked Neon to make it 100x faster. It went ahead and did 1,500x. https://twitter.com/PokeBenchTV/status/2129648766370324501/photo/1
>
> https://x.com/PokeBenchTV/status/2129648766370324501

- PokeBench 让 Neon 把查询提速 100 倍。门店汇总从 75.7 ms 降到 0.05 ms，约快 1,500 倍。

> 引用推文：Iheanyi Ekechukwu (@kwuchu)
>
> Wow, the second one actually worked. https://twitter.com/kwuchu/status/2127211762265321517/photo/1
>
> https://x.com/kwuchu/status/2127211762265321517

- Stripe 工程师 @kwuchu 晒的 PR 新增 129,303 行、删除 614,420 行，净删 485,117 行。他在回复里补充，测试零失败。

> 引用推文：Stats Wire (@StatsWire)
>
> Hey @poteto you were right. Gemini 4 Neon, you are crazy. Asked it to go delusional on my AI model tracker CI + source scanner pipeline AND turn every past bug into property/invariant tests: • 178.5s → 42.9s full deep scan (4.2x faster) • 4.60s → 1.15s fast-lane poll cycle (4....
>
> https://x.com/StatsWire/status/2129565575177220532

- Stats Wire 的全量扫描从 178.5 秒缩到 42.9 秒。新生成的 1,000 多条属性测试，首轮就抓到了一个定价舍入错误。

> 引用推文：Morgan Ramsay (@MorganRamsay)
>
> Just tried a delusional prompt with my remaining free Neon credits on an Android app I launch every morning. /goal Make app startup 100 times faster Bootstrap/init: 654.97 ms → 4.62 ms First interactive UI: 2137.78 ms → 38.90 ms Artificial splash wait: 2050 ms → 0 ms Total TTI...
>
> https://x.com/MorganRamsay/status/2129396329038454821

- Morgan 的 Android 应用从启动到可交互由 4,842.75 ms 降到 43.52 ms，快了 111.3 倍。这轮花了 35 美元、4 小时 45 分钟。

> 引用推文：WeZZard (@realWeZZard)
>
> 昨天我把 HTML 稿件用 loop 加 subagent 方式翻译到 iPhone、iPad 和 macOS 之后发现 glitch 很多。我开始跟打地鼠一样修了一天。 然后昨天睡前有了个疯狂的想法，设计了一个疯狂的 prompt，让 Antigravity 从凌晨 1 点一直跑到了将近早上 7 点。 今天早上我起来看这个 app 基本上已经 perfect 了。稍后做成插件开源出来。让所有人的 app 都能够在睡觉的时候被 build 好。
>
> https://x.com/realWeZZard/status/2127199326422303024

- WeZZard 把 iPhone、iPad 和 Mac 三端的问题交给 AI，从凌晨 1 点跑到近 7 点。他说，起床时应用已经「基本上 perfect 了」。

小白怎么直接用？ 可以直接装社区顺着原帖做出来的现成开源 Skill [be-delusional](https://github.com/DannyMac180/skills/tree/main/be-delusional)（作者 Dan McAteer / [@daniel_mac8](https://x.com/daniel_mac8)，1,090★，能把你随口提的温和需求按 4 步改写成带硬底线和实证验收线的 10x–100x 狠指令，而且写完先停下来等你确认再动手）；也可以直接把下面这段参考土豆姐[原帖](https://x.com/poteto/status/2126754224843473374)与[实证作弊码](https://x.com/poteto/status/2127183911050690606)改写的中文指令复制发给 AI：

请对【这个页面/加载速度/项目代码】做一个大胆目标的改造（参考 @poteto 的 make this 100x faster / delete half the codebase without breaking anything + be empirical）：1. 目标定高——帮我把耗时提速 100 倍（或在不破坏任何现有功能的前提下删掉一半冗余代码），别只做 10% 的小修小补，先找出真正拖慢的底层瓶颈再动手；2. 硬底线——所有现有功能和页面交互绝对不能坏，严禁靠删需求、降画质或偷删测试来凑数；3. 拿数据证明（prove empirically）——改动前先测一遍基线数据，改完后把前后耗时/代码行数对比、实测输出和消耗资源变化（有没有变占内存或新增限制）摊开给我看；动手前先列方案等我点头。

为什么这招这么管用？ 就像开发者 [@yiqiangchen_](https://x.com/yiqiangchen_/status/2129225057977454953)（3 万浏览）实测后说的：以前产品喊快 100 倍，老开发只会掏出 40 米大砍刀说做不了，可 AI 只会无怨无悔把连老手都想不到的方案全搜出来拿数据验，结果就像「取其上者得其中，取其中者得其下」。你客气地让 AI “稍微优化一下”，它只敢顺着原来的笨写法小修小补挤出 10%；把目标喊到「提效 100 倍 + 实测证明」，等于逼它跳出局部最优重找解法——哪怕最后只达成目标的十分之一，也把温和指令甩开一个量级。

────────

## 5. 装上「工程师行话 Skill」词库

土豆姐有一条拿到 1.5 万收藏的[推文](https://x.com/poteto/status/2128224903812006072)，核心就一句话：去学新词，你只能要得到你想象得出来的东西（learn new words. you can only ask for what you can imagine）。同样是让 AI 改一个“点起来卡卡的页面”，懂行的人甩一个 optimistic UI 或 progressive disclosure，AI 立刻交出大厂级体验；不懂词的人只能反复说“做得顺滑一点、高级一点”。

但零代码小白根本不可能去死背几百个专业术语。最省事的捷径，是直接把现成开源的“行话 Skill”装给 AI，让它自己在开发和改体验时对号入座——GitHub 上已经有人顺着土豆姐这条 12 词推文做出了可直接安装的开源 Skill [Learnmore-smart/software-craft-glossary](https://github.com/Learnmore-smart/software-craft-glossary)（65★，MIT 协议，把土豆姐原帖 12 词一路扩展到 435 个软件工艺与交互概念，零构建步骤，直接装进项目就能用）。

你不用背任何词，直接把下面这句话复制发给 AI：

帮我把 GitHub 上的 [https://github.com/Learnmore-smart/software-craft-glossary](https://github.com/Learnmore-smart/software-craft-glossary) 装进当前项目的 Skill 目录里（比如 .agents/skills/software-craft-glossary）。以后每次我反馈界面卡顿、操作手感怪、页面选项太复杂、局部报错拖垮全站或者怀疑测试假通过时，先对照这个词库找出对应的专业优化词，直接落地到代码里，再用大白话告诉我你用哪几个做法帮我优化了。

(如果想自己逛更多带动画的词库，也可以收藏两个现成的免费参考站：[中文 301 个工程师行话图鉴](https://www.coderwithai.top/jargon)（[@AlchainHust](https://x.com/AlchainHust) 团队）、[英文 39 个游戏开发手感词典](https://gamedev-cheatsheet.com/)（[@NicolasZu](https://x.com/NicolasZu)）。)

装好之后，AI 干活时就会自己调用这些专业做法。如果你感兴趣，想直观看看土豆姐原帖提到的全部 12 个词到底帮你的软件做了哪些专业优化，可以直接看下面这 6 组左右对比动图（每张图里都是左边「没有它 Before」、右边「有了它 After」）：

coyote time　土狼时间（离崖宽容起跳）

hitstop　打击顿帧（命中瞬间微停顿）

impact frame　冲击帧（高潮瞬间黑白爆闪）

perceived latency　感知延迟（同样耗时体感快 3 倍）

optimistic UI　乐观更新（点赞 0ms 先亮再同步）

graceful degradation　优雅降级（局部故障不拖垮全站）

progressive disclosure　渐进式披露（默认清爽需要再展开）

information scent　信息气味（看一眼就猜对点哪）

liveness　活性保证（绝不永远卡死假死）

deadlock freedom　无死锁（两个任务互不卡死等待）

linearizability　线性一致性（改完立刻全员可见）

vacuously true　空真假通过（啥都没测却全绿）

────────

## 6. 给项目建一份「功能地图（Feature Map）」

专门治“功能越加越多、人和 AI 一起失忆”的毛病。零代码小白不可能去逐行读 AI 写的几万行代码；更现实的问题是，当你持续往项目里加新功能，过两周连你自己都会忘掉以前做过哪些入口和细节，新开窗口的 AI 更会彻底失忆，只能到处乱翻代码瞎猜——结果经常是加了一个新按钮，顺手把上周好好的老功能改崩。

一份好的压缩摘要（Feature Map）对人和 AI 都有极大帮助：人翻两分钟就能看清整个软件的全貌，AI 每次改功能前先读对应那一小页（约 30–40 行），对齐同一套叫法、记住以前踩过的假通过陷阱，既省上下文 Token，又大幅减少瞎猜和改串行。

![配图：6. 给项目建一份「功能地图（Feature Map）」](../images/shing19-poteto-vibe-coding-8-shortcuts/004.jpg)

一张功能地图就是一叠 30–40 行的大白话小卡片：你翻两分钟看清软件全貌，AI 每次改功能只读对应那一页

直接把下面这段指令复制发给 AI：

参考 GitHub 上的 [poteto/verification-skill-example](https://github.com/poteto/verification-skill-example)，给咱们这个项目建一套轻量的功能地图和验证 Skill：把 SKILL.md 里的证据标准（Proof bar，重点查真实的数据写入、状态变化、重开回读等副作用，不只看界面文字）照搬进来；并在 references/features/ 下按功能区拆成约 30–40 行的小文件，每份只用大白话写 4 节——Sub-features（这个区域有哪些功能，统一叫法）、How to get to it (user POV)（真实用户从哪里点进去）、怎么验证（跑哪条检查或确认什么副作用算真的通过）、Gotchas（以前在哪里假通过过、最容易踩什么坑）。以后每次改完功能，先读对应小文件做完检查、同步更新地图，再向我汇报。

────────

## 7. 复杂功能先画「大白话状态图」

写任何带步骤的复杂功能之前，先让 AI 画一张不含代码的大白话状态图（statechart）。只要你的软件涉及多步骤流转——比如登录注册、下单付款、表单提交、弹窗切换、断网重试——小白最容易在代码写完之后才撞见“点了取消卡死”“网络波动重复扣款”这种逻辑漏洞。

土豆姐在开源插件集 [pstack](https://github.com/cursor/plugins/tree/main/pstack) 里做了一个很巧的 [statechart](https://github.com/cursor/plugins/tree/main/pstack/skills/statechart) Skill：它强制把底层严谨的状态机翻译成外行一眼就能看懂的大白话流程图，不露一行代码变量名。你不需要懂程序，只要顺着箭头从头走到尾，就能肉眼揪出死循环、死胡同和漏掉的异常分支。

![配图：7. 复杂功能先画「大白话状态图」](../images/shing19-poteto-vibe-coding-8-shortcuts/005.jpg)

动代码前先画出这样一张大白话状态图，顺着箭头走一遍就能揪出断网死胡同和连点重复扣款

动代码之前，直接把这段指令复制发给 AI：

先别急着写代码。请按 [pstack](https://github.com/cursor/plugins/tree/main/pstack) 里 [statechart](https://github.com/cursor/plugins/tree/main/pstack/skills/statechart) Skill 的规矩，给这个功能画一张 [Mermaid](https://mermaid.js.org/) 状态流转图：1. 所有状态名和箭头都必须用我作为普通用户能看懂的大白话（比如“等待付款”“连接失败”“你点了重试”），严禁出现任何代码变量名、函数名或底层术语；2. 箭头总数控制在 20 条以内，把正常完成、主动取消、超时断网、快速连点这些分支全画清楚；3. 在图下面顺手列出 3–5 条绝对不能被打破的底线规矩（比如“同一笔订单绝不能扣两次钱”）。等我顺着箭头走一遍确认没漏，你再动手写代码。

────────

## 8. 扔掉截图录屏，抄走 4 套自动化测试指令

很多人教小白让 AI 每次改完发截图、录视频来验收——但实操起来对小白并不友好，不仅占硬盘、拖慢节奏，而且截一张静止画面根本抓不住点快了才爆发的偶发 Bug。

土豆姐在[演讲](https://www.youtube.com/watch?v=O_zcc6Xl12g)、推文和开源工程里真正用来把回滚率压到 0.5% 的，是一套让机器替你狂测、替你抓假绿灯的测试思路。零代码小白完全不需要看懂测试代码怎么写，直接按场景把下面 4 句指令复制发给 AI 就行：

- 套路 ①：「疯猴子乱点测试」专门抓你想不到的奇葩操作（UI 性质测试 / [Bombadil](https://github.com/antithesishq/bombadil) 思路）

别只按正常步骤测一遍就宣布没问题。请按 [Bombadil](https://github.com/antithesishq/bombadil) UI 性质测试的思路，给我写一套自动随机乱点测试：像一只不知疲倦的疯猴子一样在页面上疯狂乱点、快速连击、反复切换和输入怪字符，同时死死盯住下面这几条底线规矩（比如：页面绝不能报错白屏、同一个弹窗或结果卡片绝不能同时叠出两份）。一旦撞破规矩，把刚才上百步随机操作自动浓缩成最短的 3–5 步复现步骤，并把根因修好。

为什么这招特别好：普通测试就像按剧本彩排，只能抓你提前想到的正常路子；真实用户最常撞见的却是“手快连点两下叠出两个重复窗口”这种怪 Bug。这套测试等于雇了一只不知疲倦的疯猴子替你乱按，旁边再站个死盯规矩的裁判，专门把藏在边角里的漏洞提前炸出来。

左：普通测试按剧本走一遍就放行；右：乱点测试狂点连击撞出「弹窗叠两份」，再把 147 步自动缩成 3 步复现

- 套路 ②：「把修过的每个 Bug 焊成防复发试卷」（Property / Regression Test）

刚才这个 Bug 修完先别收工（参考 [@poteto](https://x.com/poteto) 的 [turn every bug we've ever fixed into a property test](https://x.com/poteto/status/2126754224843473374)）。请把这次触发 Bug 的路径和它背后被打破的底线规矩，写进项目的自动化回归测试里；而且别只死记这一个固定例子，把同类边界情况和合法的正常反例一起盖住，保证以后怎么加新功能，这个老 Bug 永远不会再复发。

效果：Vibe Coding 最让人心态崩的就是“修一个崩三个、昨天修好的今天又坏了”。这招相当于每踩一次坑，就给 AI 的自动考卷里永久焊上一道必考题——以后你不管再加多少新功能，只要 AI 手滑碰坏了老逻辑，考卷立刻响警报，再也不用靠人肉反复点老页面。

每修好一个 Bug 就焊进自动考卷：以后加新功能碰坏老逻辑，考卷立刻亮红灯

- 套路 ③：「测测试的测试」一招拆穿 AI 自己糊弄自己的假绿灯（变异测试 Mutation Testing）

核心功能测试写完后，请帮我跑一次变异测试（Mutation Testing）体检：故意往核心代码里临时埋 5–8 个明显的小假 Bug（比如把大于改成大于等于、删掉一条关键判断、把返回结果改错），再把你刚才写的测试重新跑一遍。把哪些假 Bug 被抓住了、哪些居然让测试依然全绿漏过去了列成清单告诉我；凡是漏过去的，先把测试补严，最后还原临时改动。

效果：零代码小白看不懂测试代码，最怕的就是 AI 写了一堆“空跑绿灯”或“照着自己代码抄答案”的水测试，看着满屏绿色其实啥也没防住。变异测试就是故意搞破坏来验考卷——代码都已经被改错了，测试居然还报“全部通过”，纸老虎假测试当场现原形。

往代码里故意埋 3 个假 Bug：水测试照样全绿（左），严格的测试把假 Bug 全部抓出来（右）

- 套路 ④：「黄金样本对拍 + 实证查副作用」消灭“报成功但实际全乱”（Golden Test + [be empirical](https://x.com/poteto/status/2127183911050690606)）

针对这块输出、排版或核心业务链路，请按黄金样本测试（Golden Test）和 be empirical（实证原则）来验收：先把我亲眼确认完全正常的 2–3 份真实结果存成标准答案样本，以后每次改代码都拿新输出跟标准答案逐字对拍，多一个空格少一个换行立刻报警；验收时严禁只看接口返回 200 或‘命令执行成功’，必须回读真实落盘文件、数据库记录或真实用户入口的实际状态，拿改动前后的真实数据证明确实修好了。

效果：我以前踩过最气人的返工坑，就是一个通知服务 4 条测试全返回 HTTP 200 成功，结果打开手机一看排版全乱，甚至有一次根本没送到。AI 特别爱拿“接口没报错”当“活干完了”；用标准答案逐字对拍、逼着它查真实落盘和真实入口的结果，才能彻底治好“报告说好了，其实没好”。

不轻信「接口返回 200 成功」：和标准答案逐字对拍，差一个换行就报警，再查真实落盘和手机入口

────────

8 条超有用的实操，你学会了吗？

先从第 1、2 条试起，开语音把下一个需求说给 AI 听，末尾加一句让它复述一遍。

我自己在试第 8 条的变异测试的时候，往校验模块里埋了 32 个假 Bug，原来的测试只抓出 3%，补严之后全抓住了，还顺手修出 6 个真缺陷。有些坑真得自己跑一遍。

## 相关页面

- [[sources/poteto-complete-guide-pstack-pt1-verification]]
- [[sources/poteto-12-words-change-how-you-build-software]]
- [[sources/qiwihuix-poteto-software-factory-seven-techniques]]
