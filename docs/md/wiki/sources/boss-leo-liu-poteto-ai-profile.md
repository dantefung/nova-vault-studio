---
title: "AI 人物志：土豆姐 Lauren Tan（@poteto）"
date: "2026-12-08"
source: "X/Twitter"
author: "Leo Liu (@boss_leo_liu)"
url: "https://x.com/boss_leo_liu/status/2130271276753457356"
coverImage: "../images/boss-leo-liu-poteto-ai-profile/001.png"
---

# AI 人物志：土豆姐 Lauren Tan（@poteto）

> Leo Liu 汇总 Lauren Tan（poteto/土豆姐）人物与实战体系：从 Netflix/Meta React/Cursor 到 Grok Bot，信任金字塔/确定性花园、pstack、许愿式编程、slash command/API/Agent 思维等，含原帖与仓库线索。

<!-- more -->

如果你最近在用 Claude Code 和 Codex，或者在折腾 Antigravity、Grok Bot 写代码，这周大概率在 X（Twitter）上被同一个名字刷屏了：Lauren Tan（@poteto），中文技术圈亲切地叫她 「土豆姐」。

她金融专业出身，零基础自学转行，一路做到 Netflix、Meta React / React Compiler 核心团队与 Cursor 工程师，也是 GitHub 5.4 万星项目 hiring-without-whiteboards 的发起人。如今她担任 Grok Bot（SpaceXSI / 原 xAI）核心工程负责人，带队在保持约 0.5% 极低回滚率的前提下，单月向生产环境合并了约 1.1 万个 PR。

她还把一套很反直觉的实战体系全盘公开了。她一边强调“删掉代码库里冗长的 AGENTS.md，用类型、Lint 和自动验证把代码库建成确定性花园”，一边用“把性能提升 100 倍、删掉一半代码不报错”的「许愿式编程」让无数开发者实测省下 40% Token、把代码提速数十甚至上百倍。截至 2026 年 12 月初，她主页短短两周内接连跑出 6 条破百万浏览的超级爆款原帖，单条收藏最高飙到 5.86 万。

关于她的干货分散在英文原帖和大会演讲里，开源插件库、访谈切片和上百条中文区实测帖也各自散落，同题译文和二次拆解又反复撞车。这份汇总做了严格去重与一手核验：同一主题只保留数据最好且质量分最高的较新中文版本，同时把 @poteto 主页最新的百万级原帖与官方仓库全部补齐。 这份汇总按「底层工程观 → 对话与许愿式编程 → 词汇边界 → 自动化与开源武器库 → 管理与零基础访谈」五个维度编排，方便你一键收藏，直接抄进自己的开发工作流。

## 一、底层工程观：先造靠谱的“代码花园”，再放 Agent 进场

![](../images/boss-leo-liu-poteto-ai-profile/002.jpg)

在土豆姐看来，AI 写出一堆垃圾代码（Slop），毛病出在代码环境太差，怪不到 AI 不够聪明。这四组资料是她整个工程哲学的地基。

### 1. 所有代码都是垃圾代码（除了我的）

- 整理 / 译文作者：刘老板（@leo_xiaolei）｜2026-11-12
- 数据参考：7.9 万浏览 · 468 收藏 · 237 赞｜质量分 81.63
- 中文长文：[https://x.com/leo_xiaolei/status/2120808164962525310](https://x.com/leo_xiaolei/status/2120808164962525310)
- 英文原版演讲：[All Code Is Slop (Except Mine) — AI Engineer CODE 峰会完整视频](https://www.youtube.com/watch?v=O_zcc6Xl12g)

核心总结 这是土豆姐在 AI Engineer CODE 峰会一战封神的代表演讲。她把 AI 批量产出的低质代码统称为“Slop（垃圾代码）”，指出核心病根在于 AI 会以机器速度学习并放大仓库里现有的坏模式。如果仓库本身充斥着妥协和烂代码，加再多 Agent 也只是把屎山堆高十倍。为此，她提出一套颠覆常规的 「倒金字塔纠偏法则（The Poteto Pyramid）」：最优先改架构与 API 设计（让错误状态根本写不出来），其次把每一次 Code Review 踩过的坑立刻固化成强类型、自定义 Lint 规则和 CI 硬门禁（例如在业务代码里彻底禁掉裸 useEffect），再给 Agent 配齐浏览器与测试等“眼睛和手”做运行时自验，最后实在没辙才写自然语言规则。

推荐序 这是理解土豆姐所有后续观点、提示词和开源工具的“总纲”。如果你总觉得 Coding Agent 越改越乱、修一个 Bug 带出三个新 Bug，这篇演讲能帮你把注意力从“换模型、改提示词”彻底扭转到“建设确定性工程环境”。

### 2. 痛批“Software Factory”营销黑话：7 层确定性工程清单与“押注个体卓越”

- 主页最新超级爆款原帖：[痛批“Software Factory” + 7 层确定性工程清单](https://x.com/poteto/status/2130046873268334977)（2026-12-07｜105 万浏览 · 8,924 赞 · 1.38 万收藏）
[“中心化软件工厂是计划经济，押注个体卓越”](https://x.com/poteto/status/2129382835240710394)（2026-12-06｜52.6 万浏览 · 4,589 赞 · 2,102 收藏）

- 中文精选解读：梭哈.AI（@SUOHA_AI）｜2026-12-07｜2.1 万浏览 · 160 收藏 — [https://x.com/SUOHA_AI/status/2130061931604267506](https://x.com/SUOHA_AI/status/2130061931604267506)

核心总结 针对近期硅谷满天飞的“Software Factory（软件工厂）”概念，土豆姐在 12 月 6–7 日连发两条爆帖直接开火。一条点出“中心化软件工厂本质上是计划经济，不如押注个体卓越”，另一条直接把“Software Factory”骂成语义泛滥的营销黑话，并甩出一张从她 AIE 演讲提炼出的 7 层确定性工程清单。前 6 层全部是机器可判定的硬核工程约束，覆盖架构边界和类型系统，也包括静态检查、自动化测试与运行时观测回路。大家平时供在神坛上的 Rules、Skills 和 Prompts，被她直接踹到了第 7 层边角料位置，只有前 6 层确定性工具实在判不了的那一小撮灰度问题，才轮到写自然语言规则。

推荐序 这是土豆姐主页刚刚冲破百万浏览的最新重磅表态。很多团队花几周打磨一份几千字的 Prompt 规范，却连最基本的类型检查和端到端回归测试都没配齐。把这张 7 层清单贴在项目根目录自检一遍，能立刻省掉大量无效折腾。

### 3. 5.86 万收藏的“文本清债”审计提示词：删掉仓库里冗余的 AGENTS.md、注释与过时文档

- 主页超级爆款原帖：[文本清债审计原版 Prompt](https://x.com/poteto/status/2128595523787431957)（2026-12-03｜293 万浏览 · 2.31 万赞 · 5.86 万收藏）
[“代码库里绝大多数非结构化文本都是负债”](https://x.com/poteto/status/2128593148456898836)（2026-12-03｜106 万浏览 · 8,913 赞 · 8,433 收藏）

- 中文优选实测：FeiZ（@Fei2411）｜2026-12-05（667 收藏 · 3.8 万浏览）— [https://x.com/Fei2411/status/2129213462786023559](https://x.com/Fei2411/status/2129213462786023559)
- 延伸实操：[歸藏（@op7418）清理复盘（274 收藏）](https://x.com/op7418/status/2128661464835854829) · [Viking（@vikingmute）审计实战（149 收藏）](https://x.com/vikingmute/status/2128750533855043964)
- 官方技能出处：[cursor/plugins/pstack（no-prose / no-comments 技能）](https://github.com/cursor/plugins/tree/main/pstack)

核心总结 这条观点拿下土豆姐主页单帖最高收藏（5.86 万），结论相当反直觉。模型突然“降智”，多半是因为仓库里堆了太多过时的架构文档、废话注释和不断膨胀的 AGENTS.md / CLAUDE.md，把上下文窗口污染了。 代码有编译器和测试兜底，过时的自然语言文档却没人校验，AI 读到相互冲突的旧说明就会开始胡言乱语。土豆姐直接给出一条可复制的审计 Prompt：让 Agent 盘点仓库里所有面向 AI 的文档、Rules 和 Skill（标出字节数），把重复代码和类型的内容直接删除，把能机器强制执行的全改成 Lint、类型和测试，最后用实测证明剩下哪几行文字真正配得上它的上下文窗口。

推荐序 特别适合已经迭代过一两个月、规则文件越塞越胖的老项目。无数开发者照着她这条原版 Prompt 清完一轮过时文档后，模型瞬间“变聪明了”，单次任务的上下文开销也跟着降了一大截。

## 二、对话与提示词心法：“许愿式编程”、实证作弊码与意图对齐

![](../images/boss-leo-liu-poteto-ai-profile/003.png)

真正让土豆姐在全网彻底破圈的，是她跟 AI 对话的方式，不写花里胡哨的角色扮演模板，全靠精准追问、实证要求与拉满“野心”。

### 4. 497 万浏览的「许愿式编程 / 野心驱动 Prompt」与中文区真实性能实测

- 主页第一超级爆款原帖：[“your prompts should feel a little delusional”](https://x.com/poteto/status/2126754224843473374)（2026-11-28｜497 万浏览 · 3.95 万赞 · 3.84 万收藏）
- 中文核心总结版：星川（@star_flow_ai）｜2026-12-02（22.4 万浏览 · 1,702 收藏 + [Mac 截图工具提速 552 倍实测，连土豆姐本人都跑去回复“好耶！”](https://x.com/star_flow_ai/status/2128304306256572430)）— [https://x.com/star_flow_ai/status/2128096340034867662](https://x.com/star_flow_ai/status/2128096340034867662)
- 高赞 Token 实测：[劳伦斯（@LawrenceW_Zen）Antigravity 省 41% Token、快 1.63 倍（27.9 万浏览 · 2,328 收藏）](https://x.com/LawrenceW_Zen/status/2128916926936256717) · [Kin（@KinGao476942）省 43% Token、提速 30%（30.7 万浏览 · 1,472 收藏）](https://x.com/KinGao476942/status/2129583426621898869)

核心总结 这周引爆整个中文 AI 编程圈的“全民大优化潮”，源头就是土豆姐 11 月 28 日这条 497 万浏览的原帖，核心就一句：写提示词要带点“妄想症”式的野心。她原文只列了四句极其狂野的指令：

1. make this 100x faster（把这段代码提速 100 倍）
2. delete half the codebase without breaking anything（在不破坏任何功能的前提下删掉一半代码）
3. turn every bug we've ever fixed into a property test（把我们修过的每个 Bug 都变成属性测试）
4. find all implicit invariants, formally prove them or find counterexamples（找出所有隐含不变量，形式化证明或找出反例）

客客气气让模型“帮忙优化一下性能”，它只会在原有写法上小修小补。给出极端目标，模型才会被逼着跳出局部最优解，去重构底层数据结构、算法和系统瓶颈。过去一周，大量开发者在 Gemini 4 Neon 和 Codex、Antigravity 上亲测：局部性能暴涨 81 倍至 552 倍，服务器成本砍到四分之一。

推荐序 普通开发者最容易犯的错，是用“老程序员的保守经验”给新一代顶级模型设了天花板。下一次遇到性能瓶颈或代码臃肿，别客气，直接把这几句许愿句式扔给模型跑一遍，效果会让你重新认识今天大模型的上限。

### 5. 两大高频神级短 Prompt：be empirical 实证作弊码 + “用你自己的话复述我的目标”

- 主页超级爆款原帖 1：[“it’s kind of a cheat code to sprinkle in ‘empirical(ly)’ into your prompts”](https://x.com/poteto/status/2127183911050690606)（2026-11-29｜47.2 万浏览 · 9,314 赞 · 6,087 收藏）
- 主页超级爆款原帖 2：[“restate in your own words what you think my goals are and what the problem i'm trying to solve is”](https://x.com/poteto/status/2104744961904394699)（2026-09-29｜87.2 万浏览 · 1.36 万赞 · 1.20 万收藏）

核心总结 这两条加起来破 130 万浏览的原帖，堪称土豆姐日常干活最省事的两把“防幻觉开关”：

- 动工前先对齐：把 restate in your own words what you think my goals are and what the problem i'm trying to solve is（用你自己的话复述你认为我的目标和我要解决的问题）丢给 Agent，立刻就能看出它有没有曲解你的隐含前提，避免它白干一小时写出完全跑偏的代码。
- 验收时撒入作弊码：在提示词里顺手加上 be empirical（讲实证）和 prove empirically（用实证证明），强迫模型停止凭空猜测性能瓶颈或口头宣称“已修复”，必须跑 benchmark 和复现脚本，抓日志拿真实数据说话。

推荐序 短到三秒钟就能背下来，却是治好 AI“一本正经胡说八道”和“听歪需求闷头猛干”最直接的两句咒语，哪怕是非研发人员写文档、做分析也能直接套用。

### 6. 提示词终极指南：土豆姐 Lauren 是怎么跟 AI 对话的？（附 12 套大白话提示词写法）

- 整理作者：梭哈.AI（@SUOHA_AI）｜2026-12-07
- 数据参考：16.5 万浏览 · 4,100 收藏 · 2,100 赞｜质量分 96.61（全站土豆姐主题中文收藏第一）
- 中文长文：[https://x.com/SUOHA_AI/status/2129810628533440681](https://x.com/SUOHA_AI/status/2129810628533440681)
- 配套工具箱：Leo（@double_burger_2）｜2026-11-30《扒完土豆姐一年 210 条帖和 8 篇长文，整理出 22 条拿来就能用的 AI 提示词》（质量分 95.90 · 475 收藏）— [https://x.com/double_burger_2/status/2127323678656618631](https://x.com/double_burger_2/status/2127323678656618631)

核心总结 @SUOHA_AI 这篇系统梳理了土豆姐的全部公开对话方法，提炼出她与 AI 协作的三板斧：苏格拉底式来回追问、复述对齐与实证验收，并翻译成 12 套拿来就能用的大白话提示词模板。@double_burger_2 那篇则从她一年 210 条帖和 8 篇长文里提炼出 22 条场景化高频短指令，覆盖需求拆解和代码重构，以及架构审查、验证排错与自动化委派。

推荐序 这两篇是中文区质量分最高（96.61 与 95.90）的土豆姐提示词双璧。建议组合收藏：先看 12 套指南摸透“为什么这么问”，干活时把 22 条清单当随查随用的口袋字典。

## 三、认知边界：学点新词，你只能向 AI 提出自己想象得到的需求

![](../images/boss-leo-liu-poteto-ai-profile/004.png)

AI 已经能听懂大白话，为什么土豆姐还要强调“学专业术语”？这两组内容把“词汇量 = AI 杠杆天花板”讲透了。

### 7. 149 万浏览的 12 个神级工程与交互术语 + /reframe 词汇扩容技能

- 主页超级爆款原帖：[“learn new words. you can only ask for what you can imagine”](https://x.com/poteto/status/2128224903812006072)（2026-12-02｜149 万浏览 · 1.46 万赞 · 1.54 万收藏）
[/reframe + /sharpen 词汇扩容技能原帖](https://x.com/poteto/status/2125029185379008573)（2026-11-24｜38.7 万浏览 · 5,159 赞 · 4,591 收藏）与 [reframe/SKILL.md 源码

](https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md)

- 中文精选拆解：[宝玉（@dotey）逐词视频精讲（6.2 万浏览 · 822 收藏）](https://x.com/dotey/status/2128597439124746602) · [Chasen（@chasen_liao）12 词图文速查（740 收藏）](https://x.com/chasen_liao/status/2128784547047465082)

核心总结 土豆姐在 149 万浏览的原帖里一口气列了 12 个跨游戏、前端与分布式系统的精妙术语：

- 游戏级手感：Coyote Time（土狼时间，给用户宽容窗口，如邮件发出几秒内可撤回）、Hitstop（顿帧）、Impact Frame（冲击帧）。
- 丝滑界面体验：感知延迟、乐观更新（Optimistic UI）、优雅降级、渐进披露（Progressive Disclosure）、信息气味（Information Scent）。
- 系统可靠性：活性（Liveness）、无死锁、线性一致性、空真（Vacuous Truth）。

她还专门写了一个 /reframe Skill，当你心里大概知道想要什么体验却叫不出专业术语时，先让 AI 帮你“换词”找出对应的专业术语，再配合 /sharpen 下达指令。正如宝玉总结的那句：所有让你惊艳的好体验，早就在行业里有了精确名字；叫得出名字，你才要得到。

推荐序 写 Prompt 时，一句“帮我做得更丝滑高级”几乎没用，而精准抛出 Optimistic UI、Progressive Disclosure 或 Coyote Time，模型一秒就能调出世界知识库里的顶级最佳实践。

### 8. 顺着土豆姐思路延伸：85 个 Vibe Coding 视觉与交互实用词汇库

- 整理作者：Kxians（@xulijian1994）｜2026-12-07
- 数据参考：3.9 万浏览 · 1,009 收藏
- 中文精选：[https://x.com/xulijian1994/status/2129744718510924188](https://x.com/xulijian1994/status/2129744718510924188)

核心总结 紧接土豆姐“词汇决定需求上限”的观点，作者把平时天天见、但做产品时叫不出名字的 85 个设计与交互术语（如 Bento Grid 便当盒布局和微交互，以及动效缓动、排版层级与视觉风格词）分门别类整理成一份大白话词典，专门解决 Vibe Coding 做前端界面时“心里想要苹果质感、嘴里只能说出好看一点”的尴尬。

推荐序 如果你经常用 AI 做网页、App 或个人工具，把这份 85 词表存进书签，做 UI 改版前挑三五个精准词塞进需求里，前端代码和页面质感立刻脱胎换骨。

## 四、自动化工作流与开源武器库：Grok Bot、pstack 与 Samwise

![](../images/boss-leo-liu-poteto-ai-profile/005.jpg)

土豆姐最让人服气的地方，是她不只讲理念，还直接把自己每天跑在生产环境里的自动化框架、开源技能包和 Bot 模板全盘交了出来。

### 9. 339 万浏览原版长文：【译文】用 Grok Bot 自动化任何事（附事件驱动省算力技巧）

- 主页超级爆款原文：[Automate Anything with Grok Bot（X 原版长文，获 Elon Musk 转发）](https://x.com/poteto/status/2123159537016533493)（2026-11-18｜339 万浏览 · 1.93 万赞 · 3.57 万收藏）
- 最新进阶补充：[把 Bot 例行任务改成事件驱动（Event-Based Routines）省算力](https://x.com/poteto/status/2127826975704088770)（2026-12-01｜24.7 万浏览 · 3,654 赞）
- 中文最优译文：蓝哥 AI（@0xlangeai）｜2026-11-19（同题两版中数据与质量分最高版本，已去重）｜7.3 万浏览 · 749 收藏 · 质量分 93.06 — [https://x.com/0xlangeai/status/2123237260812501212](https://x.com/0xlangeai/status/2123237260812501212)

核心总结 大多数人做 AI 自动化失败，是因为急着把旧的繁琐步骤搬给机器人（比如“帮我清空收件箱”），结果造出更快的无效忙碌。土豆姐提出适用于任何 Agent 平台的 「自主自动化四要素」：带量化指标的清晰目标 + 承载你判断标准的流程 + 自动触发器 + 可自我校验的反馈信号。她公开了极简的“语音脑暴训练法”：先用语音把活怎么干倒给 Bot，让它用简单的话复述对齐，再让它每次只问你一个边界判断问题，逐步把隐性经验变成无人值守的稳定流程，全文附带 5 段可直接复制的原文提示词。12 月 1 日她又补充了一条实用技巧，把定时轮询的 Routine 改成事件驱动（Event-Based），只在真正需要时唤醒，大幅节省额度。

推荐序 就算你平时不用 Grok Bot，改用 Claude Code、Antigravity 或自建 Agent 工作流，这篇里的四要素和“一次追问一个边界问题”的训练法也完全通用。手上有任何每周都要重复干的脏活累活，边读这篇边搭，半小时就能跑通第一版。

### 10. 开源插件包 pstack 与三大并行 Skill：一人抵一个团队的实战底座

![](../images/boss-leo-liu-poteto-ai-profile/006.jpg)

- 官方指南原帖：[The Complete Guide to pstack Pt. 2（X 原版长文）](https://x.com/poteto/status/2097732320606507506)（2026-09-09｜77.9 万浏览 · 6,157 赞 · 1.16 万收藏）
- 官方开源仓库：[cursor/plugins/pstack（官方完整插件包）](https://github.com/cursor/plugins/tree/main/pstack)
- 土豆姐 GitHub 开源矩阵：[poteto/how（架构讲解 Skill，1k+⭐）](https://github.com/poteto/how) · [poteto/noodle（Skill 编排器，860+⭐）](https://github.com/poteto/noodle) · [poteto/brainmaxxing（持久化记忆，450+⭐）](https://github.com/poteto/brainmaxxing) · [poteto/verification-skill-example（验证技能范本）](https://github.com/poteto/verification-skill-example)
- 中文精选拆解：[Viking（@vikingmute）/poteto-mode 体验（225 收藏）](https://x.com/vikingmute/status/2128468839608541411) · [摸鱼巨匠（@ChatGptAstra）三大并行 Skill /swarm 拆解（163 收藏）](https://x.com/ChatGptAstra/status/2128758391304823275) · [无能的艾薇娜（@klarkxy）Gemini App 移植安装（190 收藏）](https://x.com/klarkxy/status/2129783980530807028)
- 社区双语一手全书：[poteto.fyi（收录 39 条原文 Prompt、8 篇 X 长文与全部演讲索引）](https://poteto.fyi/)

核心总结 pstack 是土豆姐把前面所有工程观直接写成代码的一整套开源 Skill 集合，包含 60 个技能与 24 条工程原则。里面覆盖傻瓜式总入口 /poteto-mode，多线程并行拆解与赛马的 /swarm（Partition 分片 / Race 赛马 / Mix 混合）和 /arena，还有强制追问的 /interrogate、去废话的 /no-prose 与 /no-comments、去垃圾代码的 /unslop，以及自动构建验收标准的 /create-verification-skill。它的设计精髓就是不让你记复杂流程，只要求给 Agent 一个明确目标和可判定的验收标准，剩下的校验与并行协作由技能链自动闭环。

推荐序 看十篇 Agent 理论文章，不如直接把 cursor/plugins/pstack 拉下来拆开读一遍。哪怕你不直接照搬安装，光是翻看她写 principle-guard-the-context-window、principle-prove-it-works 和 unslop 这些 Skill 的提示词结构，就值回票价。

### 11. 公开 Grok Bot 模板：代码库园丁 Samwise 与 Bot 设计师 Dr Eggbot v2

- 主页发布原帖：[“introducing my new @bot samwise”](https://x.com/poteto/status/2129302748898484386)（2026-12-05｜50.4 万浏览 · 6,703 赞 · 7,172 收藏）
- 官方 Bot 直达：[Samwise 代码库园丁 Bot](https://x.ai/bot/XVhPCRTLUKviN4Lr4-AlP)
- 中文精选整理：[梭哈.AI（@SUOHA_AI）公开 Bot 模板清单（207 收藏）](https://x.com/SUOHA_AI/status/2129509712144072865) · [雨哥向前冲（@xiangxiang103）Samwise 视频解读（185 收藏）](https://x.com/xiangxiang103/status/2129393548261044467)

核心总结 如果说 pstack 是开发时的“手艺工具”，Samwise 就是土豆姐放出来的“全自动代码库园丁”。它的定位很克制，底层跑 pstack，定时巡检你的 PR 与代码库坏味道，自动清理并把发现的问题沉淀成长期确定性规则，防止后续 Agent 顺着烂代码越抄越乱。另一款 Dr Eggbot v2 则是专门帮你设计“紧凑且高质量的单任务 Bot”的元设计师，先问清你的目标与边界再出手生成配置。

推荐序 把“清理代码库”本身交给一个定期运行的园丁 Agent，这才是 AI 时代真正可持续的工程正循环。代码越整洁，后续所有 Agent 干活越准，Token 消耗也越低。

## 五、管理心法与零基础成长：格鲁夫管理课与高赞访谈精华

![](../images/boss-leo-liu-poteto-ai-profile/007.jpg)

从“写代码的人”变成“管一群 Agent 的人”，以及非科班出身如何借助 AI 快速进阶，这三组资料补齐了土豆姐的另一面。

### 12. 读安迪·格鲁夫《格鲁夫给经理人的第一课》学管 AI Agent

- 主页超级爆款原帖：[“you can learn a lot about managing agents by reading High Output Management”](https://x.com/poteto/status/2127525487660683349)（2026-11-30｜37.4 万浏览 · 7,644 赞 · 8,515 收藏）
- 延伸拆解：[poteto.fyi《格鲁夫给经理人的第一课》Agent 管理课拆解](https://poteto.fyi/high-output-management)

核心总结 土豆姐一条只有 12 个英文单词的帖子拿下 8,515 次收藏，精准戳中了 2026 年底很多重度 Agent 用户的共鸣。同时指挥十几个并行 Coding Agent，活儿的性质已经变成做管理，和写代码完全两码事。 安迪·格鲁夫在《High Output Management（格鲁夫给经理人的第一课）》里讲的“按黑盒衡量输出，找到流程瓶颈，在价值最低的早期环节设立检查点，再把个人经验杠杆化为可复制培训”，放到今天几乎一字不改就能用来管理多 Agent 战队。

推荐序 同时开着 4 个终端跑并行 Agent 却越跑越累，问题多半出在“微观管理”，和工具强不强关系不大。这条点拨把整个问题拉高了一个维度，从“怎么写 Prompt”升级成“怎么设计高杠杆管理体系”。

### 13. 如果今天从零开始学，你怎么用 AI 成为工程师？

- 访谈精剪：梭哈.AI（@SUOHA_AI）｜2026-11-30
- 数据参考：14.0 万浏览 · 2,546 收藏
- 中文视频与笔记：[https://x.com/SUOHA_AI/status/2127446295715500093](https://x.com/SUOHA_AI/status/2127446295715500093)
- 英文完整访谈源：[Matt Pocock 直播专访 Lauren（pstack 与单月数千 PR）](https://www.youtube.com/watch?v=MN9dGgmLyso)

核心总结 作为从金融零基础一路自学进入顶级工程团队的过来人，土豆姐在这段 3 分钟访谈里提醒普通人，别只把 AI 当代写代码的黑盒，它更被低估的价值是当你的顶级 1 对 1 私教。 她专门推荐用类似 Jane Street 公开的「苏格拉底式导师（Socratic Tutor）」Skill，遇到编译器或内存、异步这类陌生概念，别直接要成品代码，而是让 AI 一步步反问、引导你亲手把概念拆透。

推荐序 中文区收藏高达 2,546 的宝藏切片。不管你是想转行学编程的零基础新人，还是想跨界懂点工程的创作者、产品经理，这段访谈都能帮你在 Vibe Coding 时代避免沦为“离开 AI 就什么都看不懂的复制粘贴员”。

### 14. 用 AI Agent 最大的坑是野心太小 + 从历史聊天记录挖出自己的专属 Skill

- 访谈精剪：梭哈.AI（@SUOHA_AI）｜2026-12-01
- 数据参考：3.9 万浏览 · 173 收藏 / 2.0 万浏览 · 321 收藏
- 中文视频与笔记：[别把 Agent 降维成聊天框](https://x.com/SUOHA_AI/status/2127753945862787307) · [从历史对话里挖专属 Skill](https://x.com/SUOHA_AI/status/2127839123503226927)

核心总结 两段直击日常使用盲区的访谈干货：第一，很多人花钱买着拥有独立电脑权限的顶级 Agent，却依然只拿它当聊天框问零碎小问题，真正卡住产出的往往是“野心太小、委派粒度太细”。第二，别再到处盲目照抄别人开源的 Skill 模板了，打造高命中率专属 Skill 的最快办法，是让 AI 直接翻查你过去几周的历史聊天记录，把你反复强调、反复纠正它的偏好与雷区自动提炼成技能文件。

推荐序 尤其是“翻历史聊天记录提炼 Skill”这一招，几乎零门槛，今天就能直接执行，比你熬夜硬写一份 RULES.md 实用十倍。

## 附：这篇文章是怎么做出来的？推荐 X 创意工坊（xworkmind）与 CLI / MCP

一周冒出上百条讨论和多个同题译本，加上零散的实测数据与原版爆帖，想从中精准捞出最硬核的 14 组资料，自动比对收藏量与质量分，再整合成体系化长文，靠肉眼刷时间线几乎不可能。

这篇合集的中文区检索、数据比对与去重筛选，都是直接通过 X 创意工坊（[xworkmind.com](https://xworkmind.com/)） 官方开放的 CLI 工具（xworkmind-cli / xwm） 与 远程 MCP 服务（https://xworkmind.com/api/mcp） 完成的。

X 创意工坊专注追踪 X（Twitter）上的高价值帖子和长文（X Articles），以及成长黑马账号与内容范式雷达，不仅提供实时浏览与收藏、增速等核心指标，还会给每篇长文打上综合质量分与内容类型标签。接上官方 CLI 或 MCP 后，你的 AI Agent 可以直接在终端或编辑器里查榜搜热点、看单帖详情，一键完成高质量内容策展。

### 四步复刻这篇长文的制作教程

第一步：安装 X 创意工坊 CLI（需 Node.js 18+）并登录

```bash
npm i -g xworkmind-cli

```

前往 [xworkmind.com/zh-CN/mcp](https://xworkmind.com/zh-CN/mcp) 创建你的 API 密钥（xp_live_...），在终端执行登录并免费检查状态：

```bash
xwm login
xwm whoami

```

第二步：用 CLI 拉取目标人物 / 主题的实时长文、热帖与详情

以本次制作「土豆姐 Lauren AI 编程实战全集」为例，几条命令就能拿到带浏览收藏数据、质量分和直达链接的结构化 JSON：

```bash
# 搜索近 7 天关于目标人物与核心工具的爆款讨论与实测帖
xwm search "poteto" --days 7 --scope all --sort views --limit 50 --json > search_poteto.json
xwm search "Lauren" --days 7 --scope all --sort views --limit 50 --json > search_lauren.json

# 拉取近 7 天 / 30 天全站长文收藏榜与质量分榜，锁定高分译文与深度拆解
xwm articles --window 7d  --type all --sort bookmarks --scope all --limit 50 --json > articles_7d.json
xwm articles --window 30d --type all --sort quality   --scope all --limit 50 --json > articles_30d_quality.json

# 针对重点候选帖子拉取完整正文与互动曲线（单次仅 1 点）
xwm post 2129810628533440681 --json > post_detail.json

```

第三步（可选）：一键接入 Claude Code / Cursor / Codex MCP

如果你想直接用自然语言让 AI 替你查榜找选题，写行业周报或人物合集，一条命令即可自动写入 MCP 配置：

```bash
xwm mcp install --write          # 自动配置 Claude Code / Cursor / Codex
# 或仅写入单个客户端：
xwm mcp install claude --write

```

第四步：交给 AI 聚类去重、核验一手原帖并成稿

把 xwm 导出的 JSON 交给 AI，下达清晰的编审规则：

1. 按主题聚类去重，同题译文只留数据最好且质量分最高的较新版本。
2. 顺着引用链逐一核验原帖（x.com/poteto/status/...）和演讲视频，以及开源 GitHub 仓库（如 cursor/plugins/pstack）与官方 Bot 链接，确保零死链、零错链。
3. 按从底层理念到落地工具的逻辑编排目录，补全作者署名和现场插图，写好核心总结与推荐序，再跑一遍去 AI 味精修，即可直接发布。

如果你也在做 X 运营、AI 深度内容策展或个人知识库，强烈建议把 [xworkmind.com](https://xworkmind.com/) 的 CLI 与 MCP 接进日常工作流，把繁琐的找素材与核数据、比质量交给工具，把时间留给真正有价值的判断与创作。

## 相关页面

- [[sources/poteto-software-factory-dead-7-layers]]
- [[sources/poteto-complete-guide-pstack-pt1-verification]]
- [[sources/qiwihuix-poteto-software-factory-seven-techniques]]
