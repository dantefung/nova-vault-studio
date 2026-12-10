---
title: "照抄土豆姐的「提速 100 倍」提示词，大概率只会更快生产屎山"
date: "2026-12-09"
source: "X/Twitter"
author: "Eric-日拱一卒 (@LiEvancool)"
url: "https://x.com/LiEvancool/status/2130567924712980596"
---

# 照抄土豆姐的「提速 100 倍」提示词，大概率只会更快生产屎山

> Eric 梳理 poteto 截至 12/7 的提示词原句、pstack、8 篇 X 长文与 10 场演讲：可直接抄的三招（复述对齐/精确工程词/验真输出）vs 不该盲学的（2.5 万 PR/16 并行项目）；核心是 7 层确定性工程清单把规则提示词压到最后。

<!-- more -->

照抄土豆姐 @poteto 的“提速 100 倍”提示词，裸跑大概率只会更快生产屎山。

把她截至 12 月 7 日最值的提示词原句、开源技能包 pstack、8 篇 X 长文和 10 场视频演讲全打包在下面了，方便随时翻。

全网都在追她的“霸道咒语”，把她今年全部推文和演讲连起来看，她真正在推的恰恰相反。

12 月 7 日她刚发了一张 7 层工程清单，把规则、Skill 和提示词排在了最后一层。前面 6 层全是类型、Lint、测试、形式化验证和 CI。

大家最爱转她 3.96 万赞那句“make this 100x faster”和“删掉一半代码”，但总漏掉后半句的 without breaking anything 和配套的 prove empirically。

我自己拿 Claude Code 和 Codex 跑项目时试过：聊天框里直接喊提速百倍，模型只会顺手删边界条件、交一份假基准应付你。只有放进有真实压测、有类型检查、能自己跑代码看报错的仓库里，拉高目标才逼得出它重写数据结构，跳出小修小补。

另一件事更反直觉。今年流行把规范和经验一股脑塞进几百行 AGENTS.md 和几十个 Skill，真跑多 Agent 工作流才发现，上下文里堆满没做过对照测试的文档，每次对话光读规则就吃掉一大截窗口，模型反而越选越晕。

她 12 月 3 日拿了近 6 万收藏的审计提示词，干的就是反手清债：凡是能写进类型、Lint、单测和 CI 的规矩，全部转成代码然后删掉文本；留下的极少数原则必须拿真实任务跑三组盲测消融，打不赢极简基线直接砍掉。

所以抄她作业，先分清哪一半今天就能用、哪一半千万别硬学。

今天零门槛就能见效的，是她的对齐、换词和验真三招：写代码前让 AI 复述目标；用精确工程词（像 optimistic UI、vacuously true）替代模糊口语，直接索引成熟实现；验收只认真实输出，不认 build passed。

千万别盲目跟的，是她单月合 2,500 个 PR、同时开 16 个并行项目和通宵自动合并。她在 Cursor 和 SpaceXSI 背后有一整套自动化测试和验证脚本兜底；项目连基础回归测试都没配齐就硬上多 Agent 并发，只会把低质量代码放大十倍。

【可直接复制的核心提示词与关键原帖】

1. 许愿式拉高目标上限（3.96 万赞 · 3.85 万收藏）：逼模型跳出局部修补，从架构层重做。
   - make this 100x faster
   - delete half the codebase without breaking anything
   - turn every bug we've ever fixed into a property test
   - find all implicit invariants, formally prove them or find counterexamples
   https://x.com/poteto/status/2126754224843473374

2. 清理 AGENTS.md 与 Skills 的 4 步盲测审计（2.32 万赞 · 5.88 万收藏）：清点仓库里所有非结构化文档，能转类型、Lint 和测试的立刻下沉，剩余规则做三组盲测消融，打不赢基线直接删。
   起手句：Audit all unstructured agent-facing text in this repo (AGENTS.md, skills, cursor rules, architecture/spec markdown docs) and replace as much of it as possible with executable code, types, lints, and tests. Then prove empirically what text actually earns its context window.
   https://x.com/poteto/status/2128595523787431957

3. 12 个精确工程词（1.46 万赞 · 1.54 万收藏）：你只能要求你能想象到的东西，覆盖游戏手感、交互感知到分布式系统底线。
   词表：coyote time / hitstop / impact frame / perceived latency / optimistic UI / graceful degradation / progressive disclosure / information scent / liveness / deadlock freedom / linearizability / vacuously true
   https://x.com/poteto/status/2128224903812006072

4. 动工前 10 秒复述对齐（1.36 万赞 · 1.2 万收藏）：需求嘈杂时先让模型压缩目标，抓出理解偏差再写代码。
   原句：restate in your own words what you think my goals are and what the problem i'm trying to solve is
   https://x.com/poteto/status/2104744961904394699

5. 7 层确定性工程清单与信任反金字塔（12 月 7 日最新 1.21 万赞 · 2.05 万收藏）：按代码结构、静态分析、测试、形式化验证、运行时监控、CI 反馈回路逐层兜底，把规则提示词和人工 Review 压到最后。
   https://x.com/poteto/status/2130046873268334977
   https://x.com/poteto/status/2111133080526495985

6. 强制实证防幻觉（9.3 千赞）与弃用纯对抗式 Review（1.12 万赞）：提示词里加上 be empirical 或 prove empirically，少把 Token 耗在空对空挑刺上，直接拿实测和形式化验证说话。
   https://x.com/poteto/status/2127183911050690606
   https://x.com/poteto/status/2117437607940681849

7. 删杂草注释与拒绝临时补丁：Agent 会复制仓库里任何坏模式，用 /no-comments 清理过期注释，也别总催它只做最小改动。
   https://x.com/poteto/status/2110149626133438732
   https://x.com/poteto/status/2121646643124809848

8. 并行 16 个项目的进度汇总句与先出 Demo 原则：多窗口并行时一句抓回上下文，少争论该不该做，先让 Agent 做出可运行原型再谈。
   原句：/bro catch me up on everything since my last message, and if there are any action items for me give me enough context (exec summary) to make a call
   https://x.com/poteto/status/2109024196760305861
   https://x.com/poteto/status/2121417335055831368

【官方开源技能包 pstack（Cursor 与 Claude Code 通用）】

目前更新到 v0.15.51（cursor/plugins 仓库 2.25 万星），内置 60 个工程 Skill 和 22 套 Playbook。

装完不用背命令，任务前加 /poteto-mode 会自动路由。最值得先用的是 /create-verification-skill（生成项目自证脚本）和 /correct（把重复纠偏转成代码约束）。

Cursor 安装：运行 /add-plugin pstack，再跑 /setup-pstack。

Claude Code 安装：运行 /plugin marketplace add cursor/plugins 和 /plugin install pstack@cursor-plugins，再用 /pstack:setup-pstack 初始化。

开源地址：

https://github.com/cursor/plugins/tree/main/pstack

Grok Bot 插件与代码库园丁 Bot（Samwise，12 月 5 日刚发）：

https://x.ai/bot/plugin/9717366

https://x.com/poteto/status/2129302748898484386

【8 篇 X 原创长文（按时间倒序）】

1. 用 Grok Bot 自动化任何事（2026-11-18 · 3.6 万收藏）
   https://x.com/poteto/status/2123159537016533493

2. 编程已死，编程万岁（2026-09-25）
   https://x.com/poteto/status/2103571281014861957

3. pstack 完全指南第二部：研究、计划与架构（2026-09-09 · 1.16 万收藏）
   https://x.com/poteto/status/2097732320606507506

4. pstack 完全指南第一部：验证就是一切（2026-08-31 · 1.94 万收藏）
   https://x.com/poteto/status/2094457600259842065

5. 值得信任的循环：用格鲁夫工厂思路管 Agent 队列（2026-06-24）
   https://x.com/poteto/status/2069824386283319343

6. 我如何使用 Cursor：先深后广（2026-05-25）
   https://x.com/poteto/status/2058975157503570132

7. 编程已死，工程万岁（2026-01-23）
   https://x.com/poteto/status/2014823103239749881

8. deepcoding：把上下文前置（2026-01-22）
   https://x.com/poteto/status/2014257661035094246

【全部 10 场公开演讲、播客与访谈视频】

1. X 原生演讲：单月向生产环境交付 2,500 个 PR（477 万浏览 · 3.8 万收藏）
   https://x.com/poteto/status/2102050467505430555

2. Latent Space（12 月 4 日）：Why AI Agents Are Turning Into Bots（Grok Bot 1.0 深潜）
   https://www.youtube.com/watch?v=wyM8cSv85hk

3. Matt Palmer（11 月 20 日）：Grok Bot 直播答疑
   https://www.youtube.com/watch?v=doLKqG8TefU

4. AI Engineer（11 月 14 日）：All Code Is Slop (Except Mine)（SpaceXSI 单月 1.1 万 PR 质量控制）
   https://www.youtube.com/watch?v=O_zcc6Xl12g

5. Y Combinator The Lightcone（11 月 14 日）：The Rise Of AI Coworkers
   https://www.youtube.com/watch?v=y1-9yeYLJUo

6. Matt Pocock（10 月 3 日）：pstack 作者谈 SpaceX 每月上千 PR 实操
   https://www.youtube.com/watch?v=MN9dGgmLyso

7. Peter Yang（9 月 27 日）：We Built Grok Bot，14 个最好用的 Bot 实录
   https://www.youtube.com/watch?v=xZ5TEaleUdg

8. Perfology（9 月 26 日）：SpaceX AI 工程师如何搭起一支 Agent 团队
   https://www.youtube.com/watch?v=7jeWwLvx0F0

9. xAI Grok Bot 完整演讲与现场演示（8 月 25 日）
   https://www.youtube.com/watch?v=Cmoh-yR-usA

10. MTS（8 月 13 日）：Agent 会取代软件工程吗
   https://www.youtube.com/watch?v=A63sedG-p5Q

时间紧不用全刷完，先看 AI Engineer 那场《All Code Is Slop (Except Mine)》，再拿第 2 条审计提示词扫一遍自己项目的 AGENTS.md，就已经把她最值钱的那一半用上了。

不知，哪位好心推友，能把土豆姐的所有视频和推文，都打个包？她写的提示词太霸道了，非常有用

## 相关页面

- [[sources/yupi996-poteto-prompts-simple-core]]
- [[sources/boss-leo-liu-poteto-ai-profile]]
- [[sources/qiwihuix-poteto-software-factory-seven-techniques]]
